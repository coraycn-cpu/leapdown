/* eslint-disable @next/next/no-img-element --
   next/image serves the untouched original on this deployment (see
   scripts/image-variants.mjs), so srcset is built from pre-generated files. */
import variants from "@/generated/image-variants.json";
import { cn } from "@/lib/utils";

type ImageVariant = {
  base: string;
  width: number;
  height: number;
  widths: number[];
  square?: number;
};

const manifest = variants as Record<string, ImageVariant | undefined>;

type SiteImageProps = {
  src: string;
  alt: string;
  /** Aspect ratio of the frame the image covers, not of the file itself. */
  width: number;
  height: number;
  /** Rendered width of that frame, as an `<img sizes>` value. */
  sizes: string;
  /** Set on the likely LCP image only: loads eagerly at high priority. */
  priority?: boolean;
  loading?: "eager" | "lazy";
  className?: string;
};

/**
 * With `object-fit: cover`, a photo wider than its frame is scaled past the
 * frame's width. Descriptors are therefore the frame width each file can fill,
 * so `sizes` stays the plain layout width whatever the photo's proportions.
 */
function coverSrcSet(variant: ImageVariant, frameRatio: number) {
  const overflow = Math.max(1, variant.width / variant.height / frameRatio);
  return variant.widths
    .map((w) => `${variant.base}-${w}.webp ${Math.round(w / overflow)}w`)
    .join(", ");
}

/**
 * Keep this a server component: importing it client-side ships the manifest.
 * No `decoding="async"`: with srcset it blanks the image for a frame on resize.
 */
export function SiteImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  loading = priority ? "eager" : "lazy",
  className,
}: SiteImageProps) {
  const variant = manifest[src];
  const image = (
    <img
      src={src}
      srcSet={variant ? coverSrcSet(variant, width / height) : undefined}
      sizes={variant ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={priority ? "high" : undefined}
      className={className}
      style={{ color: "transparent" }}
    />
  );
  if (loading === "lazy") return image;
  // React emits a preload for eager images in server components, and it fires
  // for every prefetched link too. Inside <picture> it does not.
  return <picture className="contents">{image}</picture>;
}

type BackgroundImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Fills its positioned parent. Uses the square crop on tall viewports if one exists. */
export function BackgroundImage({
  src,
  alt,
  sizes,
  priority = false,
  className,
}: BackgroundImageProps) {
  const variant = manifest[src];
  const image = (
    <img
      src={src}
      srcSet={
        variant
          ? coverSrcSet(variant, variant.width / variant.height)
          : undefined
      }
      sizes={variant ? sizes : undefined}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={cn("absolute inset-0 size-full object-cover", className)}
      style={{ color: "transparent" }}
    />
  );
  if (!variant?.square) return image;
  return (
    <picture>
      {/* The frame is at least 78vh tall, so at this aspect ratio it is never
          wider than it is tall and the square shows the same centre area. */}
      <source
        media="(max-aspect-ratio: 3/4)"
        srcSet={`${variant.base}-square.webp`}
        width={variant.square}
        height={variant.square}
      />
      {image}
    </picture>
  );
}
