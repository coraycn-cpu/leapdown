import type { Product } from "@/content/products";

/**
 * Lookbook styles from the Dec 2025 / Dec 2024 cover set.
 *
 * The cover photo is the only source for these styles: there is no spec sheet.
 * Describe only what the photo shows, and keep fill, shell fabric, and
 * certification as options confirmed at sampling until a tech pack exists.
 */
const moq = "From 50 pcs (colorway pilots may be higher)";
const leadTime = "Samples ~2 weeks · Bulk from ~4 weeks";
const certifications = [
  "RDS-ready down (option, confirmed at sampling)",
  "OEKO-TEX fabric (option, confirmed at sampling)",
];
const fill = "custom";
const fillPower = "Set at sampling: duck or goose down, fill power to your brief";
const shellShownIn = (color: string) =>
  `Fabric and finish set at sampling (shown in ${color})`;

export const lookbookProducts: Product[] = [
  {
    slug: "g540421122605902",
    styleCode: "G540421122605902",
    name: "Cropped Down Puffer — Charcoal, Stand Collar",
    shortName: "Cropped Stand-Collar Puffer",
    fill,
    summary:
      "Cropped charcoal down puffer with a stand collar, zip front, and side pockets. Private-label OEM from 50 pcs, with fill and shell set at sampling.",
    description:
      "A boxy cropped puffer with a stand collar, a full-length front zip, and no hood. Horizontal quilting is crossed by vertical seams, so the front reads as large blocks rather than continuous tubes. Color, lining, zipper, and fill weight are open for private label and are locked on the tech pack before sampling.",
    fillPower,
    shell: shellShownIn("charcoal"),
    moq,
    leadTime,
    certifications,
    useCases: ["City private label", "Women’s crop capsules", "Core colorway plus one accent"],
    highlights: [
      "Boxy cropped length with a stand collar",
      "Horizontal quilting broken up by vertical seams",
      "Zip front and side hand pockets",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "private-label-down-outerwear-moq-guide",
      "down-jacket-fill-weight-by-size-for-brands",
    ],
    primaryKeyword: "cropped down puffer OEM",
    image: "/images/catalog/g540421122605902.jpg",
    imageAlt:
      "Woman wearing a charcoal cropped down puffer with a stand collar, open over a navy sweatshirt",
  },
  {
    slug: "g540421130105902",
    styleCode: "G540421130105902",
    name: "Below-Knee Down Coat — Black, Snap Collar",
    shortName: "Below-Knee Hooded Down Coat",
    fill,
    summary:
      "Black below-knee down coat with a snap collar, a hood with snap tabs, and large angled pockets. Private-label OEM from 50 pcs; fill set at sampling.",
    description:
      "A straight black coat that falls below the knee. The high collar closes with snaps, and the hood folds back over the shoulders with snap tabs at the front. Wide horizontal quilting is crossed by long vertical seams, with large angled hand pockets at the waist. Tell us whether the hood should be fixed or removable so the sample is built that way.",
    fillPower,
    shell: shellShownIn("black"),
    moq,
    leadTime,
    certifications,
    useCases: ["Longline women’s coats", "City winter", "Private-label core black"],
    highlights: [
      "Below-knee length with wide horizontal quilting",
      "High snap collar and a hood with snap tabs",
      "Large angled hand pockets and banded cuffs",
    ],
    relatedArticleSlugs: [
      "pastel-longline-down-coat-for-campaign-heroes",
      "down-jacket-fill-weight-by-size-for-brands",
      "private-label-down-outerwear-moq-guide",
    ],
    primaryKeyword: "long down coat OEM",
    image: "/images/catalog/g540421130105902.jpg",
    imageAlt:
      "Woman walking in a black below-knee down coat with a snap collar, folded-back hood, and angled pocket",
  },
  {
    slug: "g540421138705825",
    styleCode: "G540421138705825",
    name: "Oversized Hooded Down Puffer — Brown",
    shortName: "Oversized Hooded Puffer",
    fill,
    summary:
      "Oversized brown hooded down puffer with wide diagonal baffles and a hem that dips at the back. Private-label OEM from 50 pcs; fill set at sampling.",
    description:
      "An oversized hooded puffer in dark brown. The baffles are very wide and slope diagonally across the body instead of running level, and the hem sits lower at the back than the front. Volume is the design here, so a fill map by zone matters: it keeps the wide chambers even from size to size.",
    fillPower,
    shell: shellShownIn("dark brown"),
    moq,
    leadTime,
    certifications,
    useCases: ["Oversized street", "Women’s volume outerwear", "DTC drops"],
    highlights: [
      "Oversized body with a padded hood",
      "Very wide baffles that slope diagonally",
      "Side pockets and a longer back hem",
    ],
    relatedArticleSlugs: [
      "how-to-write-down-jacket-baffle-map-for-oem",
      "womens-vs-unisex-down-block-grading-oem",
      "down-jacket-fill-weight-by-size-for-brands",
    ],
    primaryKeyword: "oversized hooded puffer OEM",
    image: "/images/catalog/g540421138705825.jpg",
    imageAlt:
      "Side view of a woman in an oversized dark brown hooded down puffer with wide diagonal baffles",
  },
  {
    slug: "g540421138706902",
    styleCode: "G540421138706902",
    name: "Belted Down Jacket — Black, Hooded",
    shortName: "Belted Hooded Down Jacket",
    fill,
    summary:
      "Black hooded down jacket with a buckled belt, snap placket, and snap flap pockets for a defined waist. Private-label OEM from 50 pcs.",
    description:
      "A hip-covering black jacket with a deep quilted hood, a covered front with snaps, and a flat belt that closes with a buckle. The body flares slightly below the belt, and both front pockets have snap flaps. Belt material, buckle, and loop positions are trim decisions, so specify them in the tech pack before the first sample.",
    fillPower,
    shell: shellShownIn("black"),
    moq,
    leadTime,
    certifications,
    useCases: ["Belted city jackets", "Women’s private label", "Defined-waist outerwear"],
    highlights: [
      "Flat belt with a buckle at the waist",
      "Deep quilted hood with a cord adjuster",
      "Snap placket and snap flap pockets",
    ],
    relatedArticleSlugs: [
      "down-jacket-tech-pack-checklist-for-oem",
      "womens-vs-unisex-down-block-grading-oem",
      "private-label-down-outerwear-moq-guide",
    ],
    primaryKeyword: "belted down jacket OEM",
    image: "/images/catalog/g540421138706902.jpg",
    imageAlt:
      "Woman with the hood up in a black down jacket with a buckled belt and snap flap pocket",
  },
  {
    slug: "g540421140102902",
    styleCode: "G540421140102902",
    name: "Hooded Down Coat — Black, High Zip Collar",
    shortName: "High-Collar Hooded Down Coat",
    fill,
    summary:
      "Black hooded down coat with a padded zip-up collar, wide horizontal baffles, and inner cuffs. Private-label OEM from 50 pcs; fill set at sampling.",
    description:
      "A black coat with a thick padded collar that zips to the top. The hood folds back behind it and fastens at the front with snap tabs. Wide horizontal baffles run through the body and sleeves, and a close-fitting inner cuff shows at the wrist. The hem is outside the photo, so give us your target length with the inquiry.",
    fillPower,
    shell: shellShownIn("black"),
    moq,
    leadTime,
    certifications,
    useCases: ["Women’s winter coats", "Private-label basics", "Cold-weather city"],
    highlights: [
      "Padded high collar with a zip to the top",
      "Fold-back hood with snap tabs",
      "Wide horizontal baffles and inner cuffs",
    ],
    relatedArticleSlugs: [
      "sewn-through-vs-box-baffle-down-construction",
      "cold-spots-and-uneven-loft-in-down-jackets",
      "down-jacket-fill-weight-by-size-for-brands",
    ],
    primaryKeyword: "hooded down coat OEM",
    image: "/images/catalog/g540421140102902.jpg",
    imageAlt:
      "Woman in a black hooded down coat with a padded zip collar and wide horizontal baffles",
  },
  {
    slug: "g540421140207902",
    styleCode: "G540421140207902",
    name: "Mid-Length Down Coat — Black, Narrow Quilt",
    shortName: "Narrow-Quilt Mid Down Coat",
    fill,
    summary:
      "Black mid-length hooded down coat with narrow quilting, a zip front, and snap-tab cuffs. Private-label OEM from 50 pcs; fill set at sampling.",
    description:
      "A hooded black coat that covers the thigh. The quilting is narrower than on our wide-baffle styles: level on the sleeves, then angled toward the side and back seams on the body. The front closes with a metal-look zip, the cuffs have snap tabs, and there are snaps along the lower seam. Narrow channels need their own fill weight, so send your warmth target with the inquiry.",
    fillPower,
    shell: shellShownIn("black"),
    moq,
    leadTime,
    certifications,
    useCases: ["Mid-length city", "Women’s private label", "Core winter SKU"],
    highlights: [
      "Mid-length cut that covers the thigh",
      "Narrow quilting that angles across the body",
      "Zip front, corded hood, and snap-tab cuffs",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "sewn-through-vs-box-baffle-down-construction",
      "private-label-down-outerwear-moq-guide",
    ],
    primaryKeyword: "mid length down coat OEM",
    image: "/images/catalog/g540421140207902.jpg",
    imageAlt:
      "Woman leaning forward in a black mid-length hooded down coat with narrow quilting and snap cuffs",
  },
  {
    slug: "g540421150205825",
    styleCode: "G540421150205825",
    name: "Diamond-Quilt Long Down Coat — Brown",
    shortName: "Diamond-Quilt Long Coat",
    fill,
    summary:
      "Long brown down coat with diamond-shaped quilting and an oversized draped collar with a drawcord. Private-label OEM from 50 pcs; fill set at sampling.",
    description:
      "A long brown coat with large diamond-shaped chambers and an oversized collar that drapes across the neck, edged with a long drawcord. The front opens away from the body below the waist. Diamond chambers change both the sewing and the fill split compared with straight channels, so send a baffle note with the inquiry. The closure is hidden in the photo and is agreed at sampling.",
    fillPower,
    shell: shellShownIn("dark brown"),
    moq,
    leadTime,
    certifications,
    useCases: ["Longline statement coats", "Campaign coats", "Women’s private label"],
    highlights: [
      "Large diamond-shaped quilting",
      "Oversized draped collar with a drawcord",
      "Long, open-front silhouette",
    ],
    relatedArticleSlugs: [
      "how-to-write-down-jacket-baffle-map-for-oem",
      "sewn-through-vs-box-baffle-down-construction",
      "pastel-longline-down-coat-for-campaign-heroes",
    ],
    primaryKeyword: "diamond quilt down coat OEM",
    image: "/images/catalog/g540421150205825.jpg",
    imageAlt:
      "Woman with arms folded in a long dark brown down coat with diamond quilting and a draped collar",
  },
  {
    slug: "g540421150206902",
    styleCode: "G540421150206902",
    name: "Drawstring-Waist Down Coat — Charcoal",
    shortName: "Drawstring-Waist Down Coat",
    fill,
    summary:
      "Charcoal down coat with a drawstring waist, wide fold-over collar, and snap placket over arched block quilting. Private-label OEM from 50 pcs.",
    description:
      "A charcoal coat shaped by a corded drawstring at the waist. A wide fold-over collar sits over a zip-up inner collar, and the snap placket and collar edge carry rows of close topstitching. The quilting forms arched blocks: curved horizontal lines crossed by vertical seams. Waist cord, snap finish, and coat length should be fixed before the PP sample.",
    fillPower,
    shell: shellShownIn("charcoal"),
    moq,
    leadTime,
    certifications,
    useCases: ["Waist-defined coats", "Women’s retail", "Private-label winter"],
    highlights: [
      "Corded drawstring waist",
      "Wide fold-over collar over a zip-up inner collar",
      "Topstitched snap placket and arched block quilting",
    ],
    relatedArticleSlugs: [
      "how-to-write-down-jacket-baffle-map-for-oem",
      "down-jacket-tech-pack-checklist-for-oem",
      "womens-vs-unisex-down-block-grading-oem",
    ],
    primaryKeyword: "drawstring waist down coat OEM",
    image: "/images/catalog/g540421150206902.jpg",
    imageAlt:
      "Front view of a charcoal down coat with a drawstring waist, wide collar, and snap placket",
  },
  {
    slug: "g540421152406902",
    styleCode: "G540421152406902",
    name: "Fur-Trim Hooded Down Parka — Long, Black",
    shortName: "Fur-Trim Down Parka",
    fill,
    summary:
      "Long black down parka with a light grey fur-trim hood and flap pockets. Faux or real trim is your choice at sampling. Private-label OEM from 50 pcs.",
    description:
      "A long black parka with a full light grey trim around the hood, a wide front placket, and flap pockets finished with rows of topstitching. The photo does not tell us the trim fiber: state faux or real fur in your brief, because it affects labeling and where the style can be sold. Trim fiber, hood attachment, and fill weight are confirmed on the sample.",
    fillPower,
    shell: shellShownIn("black with light grey hood trim"),
    moq,
    leadTime,
    certifications,
    useCases: ["Fur-trim parkas", "Long winter coats", "Private label"],
    highlights: [
      "Full light grey trim around the hood",
      "Topstitched flap pockets",
      "Trim fiber (faux or real) agreed before sampling",
    ],
    relatedArticleSlugs: [
      "down-jacket-tech-pack-checklist-for-oem",
      "fall-winter-down-jacket-production-calendar",
      "packing-and-shipping-down-jackets-for-export",
    ],
    primaryKeyword: "fur trim down parka OEM",
    image: "/images/catalog/g540421152406902.jpg",
    imageAlt:
      "Woman crossing a street in a long black down parka with a light grey fur-trim hood and flap pockets",
  },
  {
    slug: "olive-rib-crop-puffer",
    name: "Olive Cropped Down Puffer — Rib Collar",
    shortName: "Olive Rib Crop",
    fill,
    summary:
      "Cropped olive down puffer with a tall rib-knit collar, rib cuffs, and hem drawcords. Private-label OEM from 50 pcs, with fill and shell set at sampling.",
    description:
      "A cropped puffer in a khaki-toned olive. The tall rib-knit collar runs down into the front panels beside a metal-look zip, and rib cuffs gather full sleeves. Drawcords with toggles adjust the hem. Rib yarn, zipper, shell color, and fill weight are all open for private label.",
    fillPower,
    shell: shellShownIn("khaki-toned olive"),
    moq,
    leadTime,
    certifications,
    useCases: ["Cropped city", "Sport-leaning women’s", "Recolor programs"],
    highlights: [
      "Tall rib-knit collar extending into the front panels",
      "Rib cuffs and full sleeves",
      "Hem drawcords with toggles",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "down-bomber-jacket-oem-sport-lifestyle",
      "private-label-down-outerwear-moq-guide",
    ],
    primaryKeyword: "rib collar down jacket OEM",
    image: "/images/catalog/olive-rib-crop.jpg",
    imageAlt:
      "Woman in sunglasses wearing a cropped olive down puffer with a tall rib collar and rib cuffs",
  },
  {
    slug: "orange-snap-hood-puffer",
    name: "Orange Cropped Down Puffer — Glossy, Hooded",
    shortName: "Orange Snap Puffer",
    fill,
    summary:
      "Glossy orange down puffer with a stand collar, a hood with snap tabs, and a zip-and-snap front. Private-label OEM from 50 pcs; fill set at sampling.",
    description:
      "A short, full-volume puffer in saturated orange with a glossy face and a black lining. The front closes with a zip plus a snap placket, and the hood fastens at the shoulders with snap tabs. Made for collections that need a strong color next to core black. Shade, gloss level, and snap finish are approved on the lab dip and PP sample.",
    fillPower,
    shell: shellShownIn("glossy orange"),
    moq,
    leadTime,
    certifications,
    useCases: ["Bright color capsules", "Women’s city", "Campaign color"],
    highlights: [
      "Saturated orange with a glossy face",
      "Zip front with a snap placket",
      "Stand collar and a hood with snap tabs",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "down-jacket-cost-drivers-for-small-brands",
      "private-label-down-outerwear-moq-guide",
    ],
    primaryKeyword: "glossy down puffer OEM",
    image: "/images/catalog/orange-snap-puffer.jpg",
    imageAlt:
      "Woman in a striped beanie wearing a glossy orange cropped down puffer, open over a white top",
  },
  {
    slug: "burgundy-rib-crop-puffer",
    name: "Burgundy Cropped Down Puffer — Rib Cuffs",
    shortName: "Burgundy Rib Crop",
    fill,
    summary:
      "Burgundy cropped down puffer with a padded stand collar, rib cuffs, and a sleeve patch ready for your artwork. Private-label OEM from 50 pcs.",
    description:
      "A burgundy crop with a padded stand collar, a zip front, long rib cuffs, and a hem drawcord. The sleeve carries a flat patch with raised lettering. The wording in the photo is a placeholder: private label replaces it with your artwork or leaves the sleeve clean. Send artwork early, because sewing or pressing a patch onto a down sleeve has to be tested for leakage.",
    fillPower,
    shell: shellShownIn("burgundy"),
    moq,
    leadTime,
    certifications,
    useCases: ["Cropped fashion", "Sleeve-patch branding", "Women’s color capsules"],
    highlights: [
      "Padded stand collar and zip front",
      "Long rib cuffs and a hem drawcord",
      "Sleeve patch for brand artwork",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "down-jacket-tech-pack-checklist-for-oem",
      "anti-leak-stitching-for-downwear",
    ],
    primaryKeyword: "cropped down jacket with sleeve logo OEM",
    image: "/images/catalog/burgundy-rib-crop.jpg",
    imageAlt:
      "Woman with arms crossed in a burgundy cropped down puffer with rib cuffs and a sleeve patch",
  },
  {
    slug: "ivory-hood-shirt-jacket",
    name: "Ivory Hooded Down Jacket — Box Quilted",
    shortName: "Ivory Hood Shirt",
    fill,
    summary:
      "Ivory box-quilted down jacket with a rib-knit hood, snap front, and curved shirt hem. Private-label OEM from 50 pcs; fill set at sampling.",
    description:
      "A hip-to-thigh-length ivory jacket cut like an overshirt: snap front, curved hem, and no collar. The hood is rib knit with long drawcords, in contrast to the smooth quilted body. Quilting is a square grid, so fill weight per box decides whether it looks flat and shirt-like or puffy. Pale shells also need shade approval on every dye lot.",
    fillPower,
    shell: shellShownIn("ivory with a rib-knit hood"),
    moq,
    leadTime,
    certifications,
    useCases: ["Overshirt-style layers", "Ivory and cream capsules", "Women’s city"],
    highlights: [
      "Square box quilting on body and sleeves",
      "Rib-knit hood with long drawcords",
      "Snap front and curved shirt hem",
    ],
    relatedArticleSlugs: [
      "down-jacket-fill-weight-by-size-for-brands",
      "pastel-longline-down-coat-for-campaign-heroes",
      "washing-clumping-and-loft-recovery-for-downwear",
    ],
    primaryKeyword: "quilted down shirt jacket OEM",
    image: "/images/catalog/ivory-hood-shirt.jpg",
    imageAlt:
      "Woman in a brown cap wearing an ivory box-quilted down jacket with a rib-knit hood and snap front",
  },
  {
    slug: "camel-wrap-down-jacket",
    name: "Camel Down Jacket — V-Neck, Knotted Tie",
    shortName: "Camel Wrap Puffer",
    fill,
    summary:
      "Camel down jacket with a topstitched V-neck collar band, knotted cord tie, and hem toggles. Private-label OEM from 50 pcs; fill set at sampling.",
    description:
      "A camel jacket with an open V-neck framed by a flat collar band sewn with close rows of topstitching. A knotted cord tie fastens the front at the chest, slanted pockets sit at the sides, and a toggle cord gathers the hem. The photo does not show what closes the front below the tie, so tell us whether you want a hidden zip or snaps before sampling.",
    fillPower,
    shell: shellShownIn("camel"),
    moq,
    leadTime,
    certifications,
    useCases: ["Collarless outerwear", "Tailored women’s", "Camel color stories"],
    highlights: [
      "V-neck with a topstitched collar band",
      "Knotted cord tie at the chest",
      "Slanted pockets and a hem toggle",
    ],
    relatedArticleSlugs: [
      "womens-vs-unisex-down-block-grading-oem",
      "down-jacket-tech-pack-checklist-for-oem",
      "private-label-down-outerwear-moq-guide",
    ],
    primaryKeyword: "tie front down jacket OEM",
    image: "/images/catalog/camel-wrap-puffer.jpg",
    imageAlt:
      "Woman in a newsboy cap wearing a camel down jacket with a V-neck collar band and knotted cord tie",
  },
];
