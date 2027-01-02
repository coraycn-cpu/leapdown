import { lookbookProducts } from "@/content/catalog-lookbook";

/** "custom" marks styles whose down species is chosen at sampling. */
export type FillType = "duck" | "goose" | "hybrid" | "custom";

export type Product = {
  slug: string;
  /** Factory style number, shown for inquiry reference. */
  styleCode?: string;
  name: string;
  shortName: string;
  fill: FillType;
  summary: string;
  description: string;
  fillPower: string;
  shell: string;
  moq: string;
  leadTime: string;
  certifications: string[];
  useCases: string[];
  highlights: string[];
  relatedArticleSlugs: string[];
  primaryKeyword: string;
  image: string;
  /** Describes what the photo shows, not the product name. */
  imageAlt: string;
};

export const products: Product[] = [
  {
    slug: "hooded-grid-quilt-puffer-6-color",
    name: "Hooded Grid-Quilt Down Puffer — 6 Colorways",
    shortName: "Hooded Grid-Quilt Puffer",
    fill: "custom",
    summary:
      "Boxy hooded down puffer with large grid quilting, covered storm placket, and hem drawcord—shown in 6 studio colorways for low-MOQ private label.",
    description:
      "A slightly cropped boxy silhouette built around wide grid baffles and a tall insulated hood. Features a covered front placket over the closure, matching welt side pockets, and a shock-cord hem. Shown across black, slate grey, olive lime, neon volt, mustard yellow, and warm ivory so brands can pick core neutrals plus a hero accent color. Fill species, fill power, shell finish, and trims are confirmed at sampling.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (shown in 6 colors)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["Multi-color DTC capsules", "Women’s & unisex winter drops", "Core + accent color runs"],
    highlights: [
      "Large grid-baffle quilting with full insulated hood",
      "Covered front storm placket and side welt pockets",
      "6 studio colorways ready for pilot colorway planning",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "private-label-down-outerwear-moq-guide",
      "down-jacket-fill-weight-by-size-for-brands",
    ],
    primaryKeyword: "multi color hooded down puffer OEM",
    image: "/images/catalog/hooded-grid-puffer-6color.jpg",
    imageAlt:
      "Six hooded grid-quilted down puffer jackets laid flat in black, slate grey, olive lime, neon volt, mustard yellow, and warm ivory",
  },
  {
    slug: "funnel-neck-cinched-down-puffer",
    name: "Funnel-Neck Cinched-Waist Down Puffer — 5 Colorways",
    shortName: "Funnel-Neck Cinched Puffer",
    fill: "custom",
    summary:
      "Structured funnel-neck down puffer with a single statement collar button, grid quilting, and subtle waist cinch—shown in 5 colorways.",
    description:
      "A hoodless fashion puffer engineered around a tall sculpted funnel collar that frames the neck and fastens with a single top button over a concealed placket. Square grid baffles combine with gentle elastic waist shaping for a clean feminine line. Shown in black, cream ivory, chartreuse lime, terracotta rust, and sky blue. Final down fill, shell fabric, and branding trims are locked on the tech pack before sampling.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (shown in 5 colors)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["Contemporary womenswear", "Funnel-neck winter hero SKUs", "Boutique & DTC drops"],
    highlights: [
      "Tall sculpted funnel collar with single statement button",
      "Subtle elastic waist cinch that keeps volume refined",
      "Shown in 5 contemporary shades from ivory to rust",
    ],
    relatedArticleSlugs: [
      "funnel-neck-puffer-jacket-trend-oem-guide",
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "private-label-down-outerwear-moq-guide",
    ],
    primaryKeyword: "funnel neck cinched down puffer OEM",
    image: "/images/catalog/funnel-neck-cinched-puffer.jpg",
    imageAlt:
      "Five funnel-neck grid-quilted down puffer jackets with subtle waist shaping laid flat in black, cream ivory, chartreuse lime, terracotta rust, and sky blue",
  },
  {
    slug: "earth-tone-curved-quilt-hooded-puffer",
    name: "Earth-Tone Curved-Quilt Hooded Down Jacket — 4 Colorways",
    shortName: "Earth-Tone Hooded Puffer",
    fill: "custom",
    summary:
      "Matte earth-tone hooded down jacket with curved narrow baffles, high zip-up funnel hood, and drawcord hem—shown in 4 muted shades.",
    description:
      "Built for minimalist urban and commute collections: curved horizontal quilting wraps across the chest for a softer shoulder line, paired with a high zip-up funnel hood, fabric zipper puller, and adjustable hem drawcord. Shown in espresso brown, charcoal, olive green, and warm camel. Shell weight, C0 DWR finish, and duck or goose fill are specified at sampling.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (shown in 4 earth tones)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["Minimalist city outerwear", "Earth-tone FW27 capsules", "Private-label everyday puffers"],
    highlights: [
      "Curved narrow horizontal baffles with clean seam lines",
      "High zip-up funnel hood with tonal fabric zipper pull",
      "4 matte earth-tone shades: espresso, charcoal, olive, camel",
    ],
    relatedArticleSlugs: [
      "funnel-neck-puffer-jacket-trend-oem-guide",
      "pfas-free-c0-dwr-down-jacket-oem",
      "duck-vs-goose-down-grades-for-apparel-brands",
    ],
    primaryKeyword: "earth tone hooded down jacket OEM",
    image: "/images/catalog/earth-tone-hooded-puffer.jpg",
    imageAlt:
      "Four matte earth-tone hooded down jackets with curved narrow quilting in espresso brown, charcoal, olive green, and warm camel",
  },
  {
    slug: "round-neck-quilted-down-vest-4-color",
    name: "Round-Neck Quilted Down Vest — 4 Colorways",
    shortName: "Round-Neck Quilted Down Vest",
    fill: "custom",
    summary:
      "Lightweight collarless crew-neck quilted down vest with full front zip, bound armholes, and hem drawcord—shown in 4 versatile shades.",
    description:
      "A clean layering down vest built for under-coat warmth and transitional drops. Features vertical-and-horizontal grid quilting, a round collarless neckline with contrast or tonal binding, bound armholes, full-length front zipper, side welt pockets, and a subtle hem drawcord. Shown in navy, white, cool grey (each with black binding), and cream with tonal binding. Down fill weight and shell fabric are locked at sampling.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (shown in 4 colors)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["Under-coat layering vests", "Transitional spring/autumn drops", "Uniform & travel essentials"],
    highlights: [
      "Crew-neck grid-quilted vest with full front zipper",
      "Contrast black or tonal binding on neckline and armholes",
      "4 core colorways: navy, white, cool grey, and cream",
    ],
    relatedArticleSlugs: [
      "oversized-puffer-vest-oem-specs-for-brands",
      "private-label-down-outerwear-moq-guide",
      "down-jacket-fill-weight-by-size-for-brands",
    ],
    primaryKeyword: "round neck quilted down vest OEM",
    image: "/images/catalog/round-neck-quilted-down-vest.jpg",
    imageAlt:
      "Four round-neck grid-quilted down vests with full front zip and bound edges laid flat in navy, white, cool grey, and cream",
  },
  {
    slug: "glossy-bubble-snap-hooded-puffer",
    name: "Glossy Bubble Hooded Snap Puffer — 2 Colorways",
    shortName: "Glossy Bubble Snap Puffer",
    fill: "custom",
    summary:
      "Chunky cropped bubble puffer with wide snap-button placket, cinched drawstring hood, and subtle sheen—shown in ice silver-blue and chartreuse.",
    description:
      "High-volume cropped bubble silhouette featuring deep wide baffles, a wide center snap-button placket, drawstring-cinched hood opening, side welt pockets, and hem drawcord. Shown in luminous ice blue-silver and chartreuse lime. Ideal for social-first DTC launches that need bold loft and fast colorway testing. Fill grade and shell sheen are confirmed at sampling.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (shown in ice blue & chartreuse)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["Social-commerce hero drops", "Cropped winter puffers", "Trend-led youth capsules"],
    highlights: [
      "Chunky wide-baffle cropped bubble shape",
      "Drawstring-cinched hood and wide snap front placket",
      "Shown in ice silver-blue and chartreuse lime",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "anti-leak-stitching-for-downwear",
      "down-jacket-sampling-timeline-for-startups",
    ],
    primaryKeyword: "glossy bubble snap puffer OEM",
    image: "/images/catalog/glossy-bubble-snap-puffer.jpg",
    imageAlt:
      "Two chunky cropped hooded bubble down puffers with snap plackets and drawstring hoods laid flat in ice silver-blue and chartreuse lime",
  },
  {
    slug: "chevron-packable-hooded-down-jacket",
    name: "Chevron-Quilt Lightweight Hooded Down Jacket — 6 Colorways",
    shortName: "Chevron Packable Down Jacket",
    fill: "custom",
    summary:
      "Slimming V-chevron lightweight hooded down jacket with narrow baffles and full front zip—shown in 6 travel-friendly colorways.",
    description:
      "Designed for everyday commuting and packable travel capsules: angled V-chevron quilting across the torso creates a streamlined silhouette with low bulk. Includes a fitted insulated hood, full front zip, and neatly integrated side welt pockets. Shown in black, deep plum, charcoal, ice grey, blush pink, and off-white. Target weight, packing pouch option, and fill grade are finalized at sampling.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (shown in 6 colors)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["Packable travel outerwear", "Lightweight women’s winter line", "Marketplace core SKUs"],
    highlights: [
      "Streamlined V-chevron narrow baffle quilting",
      "Lightweight hooded silhouette with side welt pockets",
      "6 colorways spanning dark neutrals and soft pastels",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "duck-vs-goose-down-grades-for-apparel-brands",
      "packing-and-shipping-down-jackets-for-export",
    ],
    primaryKeyword: "chevron lightweight hooded down jacket OEM",
    image: "/images/catalog/chevron-packable-hooded-6color.jpg",
    imageAlt:
      "Six lightweight chevron-quilted hooded down jackets laid flat in black, deep plum, charcoal, ice grey, blush pink, and off-white",
  },
  {
    slug: "tech-chest-zip-hooded-down-puffer",
    name: "Technical Chest-Zip Hooded Down Puffer — 3 Colorways",
    shortName: "Tech Chest-Zip Puffer",
    fill: "custom",
    summary:
      "Hooded down puffer featuring an angled vertical zip chest pocket, two-way main zipper, and waist seam detail—shown with sample QC tags.",
    description:
      "A sport-tech hooded puffer constructed with horizontal body baffles, an angled chest zip pocket for phone or pass access, two-way center-front zipper, side hand pockets, and an adjustable drawcord hood. Shown in slate grey, mustard yellow, and neon lime with studio production spec tags attached. Exact shell denier, waterproof zippers, and down grade are confirmed at sampling.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (shown in grey, mustard & lime)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["Urban outdoor / gorpcore lines", "Active winter drops", "Function-led private label"],
    highlights: [
      "Signature angled chest zip pocket + two-way main zip",
      "Horizontal baffle layout with fitted drawstring hood",
      "Studio sample pieces documented with factory spec tags",
    ],
    relatedArticleSlugs: [
      "techwear-down-puffer-oem-for-street-brands",
      "qc-checklist-before-accepting-bulk-downwear",
      "down-jacket-tech-pack-checklist-for-oem",
    ],
    primaryKeyword: "technical hooded down puffer OEM",
    image: "/images/catalog/tech-chest-zip-hooded-puffer.jpg",
    imageAlt:
      "Three hooded down puffer jackets with diagonal chest zip pockets laid flat in slate grey, mustard yellow, and neon lime with factory spec tags",
  },
  {
    slug: "contrast-lined-crop-hooded-puffer",
    name: "Contrast-Lined Cropped Hooded Puffer — 2 Colorways",
    shortName: "Contrast-Lined Crop Puffer",
    fill: "custom",
    summary:
      "Two-tone cropped hooded down puffer with contrast hood lining and exposed zipper tape—shown in volt lime/brown and black/silver-grey.",
    description:
      "A clean cropped puffer elevated by interior color contrast: lime shell paired with chocolate brown hood lining and trim, or matte black paired with silver-grey hood lining and crisp white front zipper tape. Features horizontal baffles, full-zip front, and adjustable hem drawcords. Custom shell/lining color pairings are locked before sampling.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (contrast shell/lining pairings)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["Contrast-lining DTC capsules", "Streetwear cropped puffers", "Two-tone brand identity SKUs"],
    highlights: [
      "High-impact contrast hood lining and zipper tape",
      "Clean cropped cut with hem shock-cord adjusters",
      "Easy shell + lining color remix for seasonal drops",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "reversible-down-jacket-manufacturing-checklist",
      "down-jacket-sample-fee-refund-policy-for-brands",
    ],
    primaryKeyword: "contrast lined cropped down puffer OEM",
    image: "/images/catalog/contrast-lined-crop-puffer.jpg",
    imageAlt:
      "Two cropped hooded down puffers with contrast hood linings laid flat: volt lime with chocolate brown lining and black with silver-grey lining and white zipper tape",
  },
  {
    slug: "contrast-piping-crop-puffer-lookbook",
    name: "Contrast-Piping Hooded Crop Puffer — Lookbook Set",
    shortName: "Contrast-Piping Crop Lookbook",
    fill: "custom",
    summary:
      "On-model streetwear lookbook for the contrast-lined cropped hooded puffer program featuring piped seams, snap-and-zip closure, and color-blocked hoods.",
    description:
      "Real on-model campaign reference showing how the contrast-lined cropped puffer silhouette styles across ice white, sky blue, black, mustard yellow, lilac-grey, and chartreuse lime. Highlights include contrast sleeve/side piping, thick padded contrast hoods, rib cuffs, and combined snap-button and zipper fronts. Ideal starting point for brands briefing a coordinated multi-colorway winter drop.",
    fillPower: "Set at sampling: duck or goose down, fill power to your brief",
    shell: "Fabric and finish set at sampling (multi-color lookbook options)",
    moq: "From 50 pcs (colorway pilots may be higher)",
    leadTime: "Samples ~2 weeks · Bulk from ~4 weeks",
    certifications: [
      "RDS-ready down (option, confirmed at sampling)",
      "OEKO-TEX fabric (option, confirmed at sampling)",
    ],
    useCases: ["On-model DTC drop inspiration", "Multi-SKU streetwear capsules", "Private-label youth outerwear"],
    highlights: [
      "Real on-model streetwear reference across 6 colorways",
      "Contrast hood, rib cuff, and piped seam construction",
      "Paired flat-lay production reference available on catalog",
    ],
    relatedArticleSlugs: [
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
      "funnel-neck-puffer-jacket-trend-oem-guide",
      "how-to-brief-a-china-down-oem-with-whatsapp",
    ],
    primaryKeyword: "streetwear cropped puffer lookbook OEM",
    image: "/images/catalog/contrast-lined-crop-lookbook.jpg",
    imageAlt:
      "Multi-panel streetwear lookbook showing models wearing contrast-lined cropped hooded down puffers in ice white, sky blue, black, mustard yellow, lilac-grey, and chartreuse",
  },
  {
    slug: "neon-crop-bubble",
    name: "Neon Crop Bubble — Colorblock Down Jacket",
    shortName: "Neon Crop Bubble",
    fill: "duck",
    summary:
      "Cropped Y2K bubble puffer with coral–mint colorblock energy for DTC drops that need scroll-stopping shape, not another black parka.",
    description:
      "Built for labels chasing micro-trend velocity: short cropped length, exaggerated loft, and high-chroma panels that photograph hard on mobile. We engineer baffle maps so the bubble silhouette stays round after packing and washing, with optional matte/shine shell mixes per colorway. Ideal for women’s and unisex Gen-Z capsules where silhouette is the hero SKU.",
    fillPower: "650–700 FP duck down",
    shell: "High-chroma nylon with optional gloss face",
    moq: "200 pcs / colorway (pilot from 120)",
    leadTime: "Samples 10–16 days · Bulk 40–55 days",
    certifications: ["RDS-ready fill sourcing", "OEKO-TEX fabric options"],
    useCases: ["Y2K / street capsules", "Influencer drops", "Festival winter merch"],
    highlights: [
      "Cropped bubble block with stable loft",
      "Colorblock panel kits ready for brand palettes",
      "Mobile-first proportions for social commerce",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "private-label-down-outerwear-moq-guide",
      "womens-vs-unisex-down-block-grading-oem",
      "top-sample-vs-sealed-sample-down-jacket-oem",
      "cropped-bubble-down-jacket-trend-for-dtc-brands",
    ],
    primaryKeyword: "cropped bubble down jacket OEM",
    image: "/images/product-neon-crop-bubble.jpg",
    imageAlt:
      "Woman wearing a glossy coral and mint colorblock cropped down jacket with a stand collar",
  },
  {
    slug: "reversible-mirror-shell",
    name: "Reversible Mirror Shell — Goose Down Jacket",
    shortName: "Reversible Mirror Shell",
    fill: "goose",
    summary:
      "Two jackets in one: metallic mirror face + matte stealth face with goose loft for nightlife and city brands that sell versatility.",
    description:
      "Reversible construction with bonded edges, hidden zippers, and balanced fill so neither face looks like a cheap liner. The mirror face uses metallic film nylon; the matte face stays clean for daytime. Strong for brands that want fewer SKUs with higher perceived value and Instagram transformation moments.",
    fillPower: "700–780 FP goose down",
    shell: "Metallic film nylon + matte softshell nylon",
    moq: "180 pcs / colorway",
    leadTime: "Samples 14–20 days · Bulk 50–65 days",
    certifications: ["RDS / Downpass pathways", "OEKO-TEX fabric options"],
    useCases: ["Nightlife fashion", "City evening wear", "Dual-look capsules"],
    highlights: [
      "True reversible patterning with clean finish",
      "Mirror vs matte storytelling for campaigns",
      "Goose loft without outdoor-extreme bulk",
    ],
    relatedArticleSlugs: [
      "anti-leak-stitching-for-downwear",
      "rds-vs-downpass-for-apparel-brands",
      "how-to-write-down-jacket-baffle-map-for-oem",
      "top-sample-vs-sealed-sample-down-jacket-oem",
      "recycled-nylon-grs-down-jacket-oem",
      "reversible-down-jacket-manufacturing-checklist",
    ],
    primaryKeyword: "reversible down jacket manufacturer",
    image: "/images/product-reversible-mirror-shell.jpg",
    imageAlt:
      "Reversible down jacket shown half in mirror silver and half in matte black",
  },
  {
    slug: "oversized-tech-utility",
    name: "Oversized Tech Utility — Techwear Down Puffer",
    shortName: "Oversized Tech Utility",
    fill: "duck",
    summary:
      "Oversized techwear puffer with strap hardware, cargo logic, and acid accents for brands between street and softshell outdoor.",
    description:
      "An oversized block with modular webbing, D-rings, and reinforced stress points that still sews like fashion outerwear—not hard mountaineering gear. Duck down keeps cost workable while the silhouette sells the ‘utility fashion’ story. Good bridge SKU for street labels expanding into technical aesthetics.",
    fillPower: "620–680 FP duck down",
    shell: "Matte ripstop nylon with reinforced panels",
    moq: "220 pcs / colorway",
    leadTime: "Samples 12–18 days · Bulk 45–60 days",
    certifications: ["RDS-ready fill", "Optional bluesign fabrics"],
    useCases: ["Techwear street", "Festival utility", "Urban commuting lines"],
    highlights: [
      "Hardware-ready patterning without bulk chaos",
      "Oversized drop-shoulder young fit blocks",
      "Accent color kits for limited drops",
    ],
    relatedArticleSlugs: [
      "down-jacket-sampling-timeline-for-startups",
      "anti-leak-stitching-for-downwear",
      "how-to-write-down-jacket-baffle-map-for-oem",
      "recycled-nylon-grs-down-jacket-oem",
      "pfas-free-c0-dwr-down-jacket-oem",
      "techwear-down-puffer-oem-for-street-brands",
    ],
    primaryKeyword: "techwear down jacket OEM China",
    image: "/images/product-oversized-tech-utility.jpg",
    imageAlt:
      "Black oversized down puffer with webbing straps and neon green drawcords, laid flat",
  },
  {
    slug: "denim-hybrid-trucker",
    name: "Denim Hybrid Trucker — Quilted Down Jacket",
    shortName: "Denim Hybrid Trucker",
    fill: "hybrid",
    summary:
      "Indigo denim trucker attitude with quilted down torso—western-street fusion that stands out from all-nylon catalogs.",
    description:
      "Denim yoke and sleeves meet a quilted down body so brands can sell a familiar trucker shape with real winter warmth. Hybrid fill softens wash-care messaging while the denim face carries heritage storytelling. Complex for factories that only do pure nylon puffers—our program is tuned for denim + down junctions, needle choice, and shrink control.",
    fillPower: "600 FP duck + synthetic assist zones",
    shell: "Indigo denim + nylon quilt panels",
    moq: "250 pcs / colorway",
    leadTime: "Samples 14–22 days · Bulk 50–70 days",
    certifications: ["RDS-ready duck zones", "OEKO-TEX denim options"],
    useCases: ["Western-street hybrids", "Fall transitional drops", "Music / tour merch"],
    highlights: [
      "Denim–down junction engineering",
      "Trucker block familiar to fashion buyers",
      "Hybrid fill for easier care claims",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "private-label-down-outerwear-moq-guide",
      "denim-down-hybrid-jacket-production-guide",
    ],
    primaryKeyword: "denim down jacket manufacturer",
    image: "/images/product-denim-hybrid-trucker.jpg",
    imageAlt:
      "Denim trucker jacket with a brown quilted body and indigo yoke and sleeves, laid flat",
  },
  {
    slug: "pastel-cloud-coat",
    name: "Pastel Cloud Coat — Longline Duck Down",
    shortName: "Pastel Cloud Coat",
    fill: "duck",
    summary:
      "Marshmallow longline cloud coat in soft pastels—maximum loft, soft-girl / quiet-luxe youth energy for campaign heroes.",
    description:
      "A longer marshmallow silhouette with controlled channel depth so pastel shells don’t show cold spots. Soft handfeel nylons and cream/lilac palettes make this a campaign hero rather than a basic black coat. We tune hem weight and hood volume so the ‘cloud’ look stays intentional on hangers and on body.",
    fillPower: "680–720 FP duck down",
    shell: "Soft-touch pastel nylon / recycled options",
    moq: "180 pcs / colorway",
    leadTime: "Samples 12–18 days · Bulk 45–60 days",
    certifications: ["RDS-ready fill", "OEKO-TEX fabric options"],
    useCases: ["Soft-girl / pastel capsules", "Campaign hero coats", "Gift-season DTC"],
    highlights: [
      "Longline cloud proportions with stable loft",
      "Pastel shell QC for shade consistency",
      "Campaign-ready hanger presence",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "down-jacket-sampling-timeline-for-startups",
      "womens-vs-unisex-down-block-grading-oem",
      "down-jacket-fill-weight-by-size-for-brands",
      "rds-hangtag-requirements-private-label-down",
      "down-jacket-export-hs-code-declaration-elements",
      "pastel-longline-down-coat-for-campaign-heroes",
    ],
    primaryKeyword: "pastel long down coat OEM",
    image: "/images/product-pastel-cloud-coat.jpg",
    imageAlt:
      "Woman in an oversized lilac and cream longline down coat with a hood",
  },
  {
    slug: "racing-stripe-bomber",
    name: "Racing Stripe Bomber — Sport Duck Down",
    shortName: "Racing Stripe Bomber",
    fill: "duck",
    summary:
      "Short racing-stripe down bomber with neon contrast panels—sport-lifestyle energy without full track-jacket cliché.",
    description:
      "Bomber length with diagonal or vertical racing panels, ribbed cuffs/hem options, and duck down warmth for fall–winter sport-lifestyle collections. Patterned for clean stripe alignment across sizes—the usual pain point when fashion brands try racing graphics on puffers. Strong for tennis-adjacent, motorsport-inspired, and campus athletic fashion lines.",
    fillPower: "620–680 FP duck down",
    shell: "Matte nylon with high-contrast stripe kits",
    moq: "240 pcs / colorway",
    leadTime: "Samples 10–15 days · Bulk 40–55 days",
    certifications: ["RDS-ready fill", "GRS recycled options"],
    useCases: ["Sport-lifestyle", "Campus athletic fashion", "Limited racing capsules"],
    highlights: [
      "Stripe alignment engineered across sizes",
      "Bomber block with down warmth",
      "Fast sample loop for seasonal graphics",
    ],
    relatedArticleSlugs: [
      "down-jacket-sampling-timeline-for-startups",
      "anti-leak-stitching-for-downwear",
      "down-bomber-jacket-oem-sport-lifestyle",
    ],
    primaryKeyword: "down bomber jacket OEM",
    image: "/images/product-racing-stripe-bomber.jpg",
    imageAlt:
      "Black and neon yellow down bomber jacket with racing stripes on the chest and sleeves",
  },
  {
    slug: "alpine-city-puffer",
    name: "Alpine City Puffer — Duck Down OEM",
    shortName: "Alpine City Puffer",
    fill: "duck",
    summary:
      "Street-ready duck down puffer with clean silhouettes, everyday warmth, and private-label friendly MOQs for young labels.",
    description:
      "Designed for lifestyle and city brands that need dependable mid-weight warmth without outdoor-extreme bulk. The Alpine City Puffer uses RDS-ready duck down, tightly woven shell fabric, and factory-standard baffle construction to reduce cold spots. Ideal for first collections and seasonal capsules.",
    fillPower: "650–700 FP duck down",
    shell: "20D–40D nylon / recycled options",
    moq: "300 pcs / colorway (pilot runs from 150)",
    leadTime: "Samples 12–18 days · Bulk 45–60 days",
    certifications: ["RDS-ready fill sourcing", "OEKO-TEX fabric options"],
    useCases: ["City lifestyle", "Fashion capsules", "Private label basics"],
    highlights: [
      "Balanced warmth-to-weight for daily wear",
      "Anti-leak stitching package available",
      "Fits women’s, men’s, and unisex blocks",
    ],
    relatedArticleSlugs: [
      "how-to-choose-fill-power-for-brand-jackets",
      "down-jacket-fill-weight-by-size-for-brands",
      "down-jacket-sampling-timeline-for-startups",
      "salesman-sample-vs-pp-sample-down-jacket",
      "oem-down-jacket-payment-terms-deposit-balance",
      "womens-vs-unisex-down-block-grading-oem",
      "down-jacket-sample-fee-refund-policy-for-brands",
      "rds-scope-certificate-vs-transaction-certificate",
      "fall-winter-down-jacket-production-calendar",
      "down-jacket-tech-pack-checklist-for-oem",
      "aql-inspection-private-label-down-jackets",
      "pfas-free-c0-dwr-down-jacket-oem",
      "down-jacket-export-hs-code-declaration-elements",
    ],
    primaryKeyword: "duck down jacket OEM",
    image: "/images/product-alpine-city-puffer.jpg",
    imageAlt:
      "Woman wearing a glossy navy down puffer with a stand collar and zip front",
  },
  {
    slug: "nordic-expedition-parka",
    name: "Nordic Expedition Parka — Goose Down ODM",
    shortName: "Nordic Expedition Parka",
    fill: "goose",
    summary:
      "High-fill goose down parka with bold winter energy for outdoor-leaning fashion labels.",
    description:
      "A longer silhouette with high-loft goose down for brands selling cold-climate collections. We support custom hood systems, storm flaps, and reinforced stress points. Built for labels that need technical credibility without owning a full outdoor factory.",
    fillPower: "750–850 FP goose down",
    shell: "Ripstop nylon with DWR options",
    moq: "200 pcs / colorway",
    leadTime: "Samples 15–22 days · Bulk 50–70 days",
    certifications: ["RDS / Downpass pathways", "Bluesign fabric options"],
    useCases: ["Outdoor lifestyle", "Nordic retail", "Premium winter lines"],
    highlights: [
      "High loft with controlled baffle mapping",
      "Optional recycled shell packages",
      "Export packing & carton labeling support",
    ],
    relatedArticleSlugs: [
      "rds-vs-downpass-for-apparel-brands",
      "rds-scope-certificate-vs-transaction-certificate",
      "how-to-choose-fill-power-for-brand-jackets",
      "down-jacket-fill-weight-by-size-for-brands",
      "how-to-write-down-jacket-baffle-map-for-oem",
      "fall-winter-down-jacket-production-calendar",
      "aql-inspection-private-label-down-jackets",
      "rds-hangtag-requirements-private-label-down",
      "pfas-free-c0-dwr-down-jacket-oem",
      "down-jacket-export-hs-code-declaration-elements",
    ],
    primaryKeyword: "goose down parka ODM",
    image: "/images/product-nordic-expedition-parka.jpg",
    imageAlt:
      "Woman walking through snow in a long black hooded down parka",
  },
  {
    slug: "featherlight-packable-jacket",
    name: "Featherlight Packable Jacket — Hybrid Fill",
    shortName: "Featherlight Packable",
    fill: "hybrid",
    summary:
      "Packable hybrid-fill jacket for travel drops and shoulder-season capsules with low shipping weight.",
    description:
      "A compressible silhouette combining duck down clusters with synthetic assist zones at shoulders and cuffs. Built for brands that want packable SKUs with easier care messaging and competitive freight costs.",
    fillPower: "600 FP duck + synthetic assist",
    shell: "Ultralight 10D–20D nylon",
    moq: "400 pcs / colorway",
    leadTime: "Samples 10–16 days · Bulk 40–55 days",
    certifications: ["RDS-ready duck zones", "GRS recycled options"],
    useCases: ["Travel collections", "Gift / DTC bundles", "Shoulder seasons"],
    highlights: [
      "Stuff-sack compatible patterning",
      "Lower return risk with hybrid care story",
      "Fast sample loop for DTC brands",
    ],
    relatedArticleSlugs: [
      "anti-leak-stitching-for-downwear",
      "down-jacket-sampling-timeline-for-startups",
      "salesman-sample-vs-pp-sample-down-jacket",
      "oem-down-jacket-payment-terms-deposit-balance",
      "down-jacket-sample-fee-refund-policy-for-brands",
      "top-sample-vs-sealed-sample-down-jacket-oem",
      "recycled-nylon-grs-down-jacket-oem",
    ],
    primaryKeyword: "packable down jacket manufacturer",
    image: "/images/product-featherlight-packable.jpg",
    imageAlt:
      "Traveler packing a light blue down jacket into its stuff sack at an airport window",
  },
  {
    slug: "atelier-quilted-liner",
    name: "Atelier Quilted Liner — Duck Down Layering",
    shortName: "Atelier Quilted Liner",
    fill: "duck",
    summary:
      "Slim quilted liner for layering looks, street hybrids, and fashion outer shells.",
    description:
      "A low-profile duck down liner that brands can sell alone or pair with shell programs. Narrow channel quilting keeps a tailored look while maintaining loft. Strong fit for European fashion buyers seeking under-layer SKUs.",
    fillPower: "620–680 FP duck down",
    shell: "Soft-touch nylon or recycled polyester",
    moq: "350 pcs / colorway",
    leadTime: "Samples 10–14 days · Bulk 40–50 days",
    certifications: ["RDS-ready fill", "OEKO-TEX fabric options"],
    useCases: ["Layering systems", "Fashion retail", "Corporate uniforms"],
    highlights: [
      "Clean channel quilting for brand logos",
      "Compatible with shell + liner programs",
      "Stable sizing blocks across seasons",
    ],
    relatedArticleSlugs: [
      "private-label-down-outerwear-moq-guide",
      "anti-leak-stitching-for-downwear",
      "salesman-sample-vs-pp-sample-down-jacket",
      "oem-down-jacket-payment-terms-deposit-balance",
      "down-jacket-sample-fee-refund-policy-for-brands",
      "aql-inspection-private-label-down-jackets",
    ],
    primaryKeyword: "private label down liner factory",
    image: "/images/product-atelier-quilted-liner.jpg",
    imageAlt:
      "Man wearing a slim navy quilted down liner under a grey wool coat",
  },
  ...lookbookProducts,
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** Product label carried through the inquiry form, so the desk sees the style number. */
export function inquiryLabel(product: Product) {
  return product.styleCode
    ? `${product.shortName} (${product.styleCode})`
    : product.shortName;
}

/** Maps a `?product=` value to a form option, including links that predate a rename. */
export function resolveInquiryLabel(value?: string) {
  if (!value) return undefined;
  const match = products.find(
    (product) =>
      inquiryLabel(product) === value ||
      product.shortName === value ||
      (product.styleCode && value.includes(product.styleCode)),
  );
  return match && inquiryLabel(match);
}

export function getProductsByFill(fill?: FillType) {
  if (!fill) return products;
  return products.filter((p) => p.fill === fill);
}
