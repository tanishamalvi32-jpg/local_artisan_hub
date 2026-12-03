export type CraftCategory =
  | 'Pottery'
  | 'Textiles'
  | 'Embroidery'
  | 'Jewellery'
  | 'Paintings'
  | 'Handicrafts';

export type RegionFilter =
  | 'All'
  | 'Gujarat'
  | 'Rajasthan'
  | 'Maharashtra'
  | 'Other regions';

export interface CraftCategoryInfo {
  id: CraftCategory;
  name: CraftCategory;
  shortDescription: string;
  image: string;
  regionHighlight: string;
}

export interface Artisan {
  id: string;
  name: string;
  craft: string;
  category: CraftCategory;
  location: string;
  region: Exclude<RegionFilter, 'All'>;
  experienceYears: number;
  shortDescription: string;
  intro: string;
  biography: string;
  craftDetails: {
    whatTheyMake: string;
    techniques: string;
    materials: string;
    inspiration: string;
  };
  workshopImage: string;
  accentTone: string;
}

export interface CraftProduct {
  id: string;
  name: string;
  category: CraftCategory;
  artisanId: string;
  artisanName: string;
  location: string;
  region: Exclude<RegionFilter, 'All'>;
  image: string;
  imageFocusClass: string;
  galleryImages: {
    src: string;
    focusClass: string;
    caption: string;
  }[];
  shortDescription: string;
  description: string;
  materialsAndTechnique: string;
  dimensions: string;
}

export const CRAFT_IMAGES = {
  pottery: '/src/assets/images/craft_pottery_1796298008236.jpg',
  textiles: '/src/assets/images/craft_textiles_1796298008661.jpg',
  embroidery: '/src/assets/images/craft_embroidery_1796298009368.jpg',
  jewellery: '/src/assets/images/craft_jewellery_1796298009434.jpg',
  paintings: '/src/assets/images/craft_paintings_1796298010359.jpg',
  handicrafts: '/src/assets/images/craft_handicrafts_1796298010584.jpg',
} as const;

export const CRAFT_CATEGORIES: CraftCategoryInfo[] = [
  {
    id: 'Pottery',
    name: 'Pottery',
    shortDescription: 'Hand-shaped clay products and traditional ceramic crafts.',
    image: CRAFT_IMAGES.pottery,
    regionHighlight: 'Kutch, Gujarat',
  },
  {
    id: 'Textiles',
    name: 'Textiles',
    shortDescription: 'Handwoven fabrics, dupattas and traditional clothing.',
    image: CRAFT_IMAGES.textiles,
    regionHighlight: 'Patan, Gujarat',
  },
  {
    id: 'Embroidery',
    name: 'Embroidery',
    shortDescription: 'Detailed handmade threadwork and decorative designs.',
    image: CRAFT_IMAGES.embroidery,
    regionHighlight: 'Bhuj, Gujarat',
  },
  {
    id: 'Jewellery',
    name: 'Jewellery',
    shortDescription: 'Traditional handmade jewellery and accessories.',
    image: CRAFT_IMAGES.jewellery,
    regionHighlight: 'Udaipur, Rajasthan',
  },
  {
    id: 'Paintings',
    name: 'Paintings',
    shortDescription: 'Regional artwork and handcrafted paintings.',
    image: CRAFT_IMAGES.paintings,
    regionHighlight: 'Palghar, Maharashtra',
  },
  {
    id: 'Handicrafts',
    name: 'Handicrafts',
    shortDescription: 'Decorative and functional handmade creations.',
    image: CRAFT_IMAGES.handicrafts,
    regionHighlight: 'Bastar, Chhattisgarh',
  },
];

export const ARTISANS: Artisan[] = [
  {
    id: 'meena-devi',
    name: 'Meena Devi',
    craft: 'Traditional Pottery',
    category: 'Pottery',
    location: 'Kutch, Gujarat',
    region: 'Gujarat',
    experienceYears: 24,
    shortDescription:
      'A traditional potter creating handmade clay vessels inspired by local designs.',
    intro:
      'Meena Devi is a rural artisan from Kutch who creates handmade pottery using traditional techniques passed through generations.',
    biography:
      'Growing up in a family of potters near Bhujodi in Kutch, Meena Devi learned to read the texture of river clay before she learned to write. Every morning she prepares locally gathered clay with fine desert sand, shapes vessels on a hand-spun wooden wheel, and paints delicate white and black mineral motifs using bamboo twigs.',
    craftDetails: {
      whatTheyMake:
        'Lidded water matkas, hand-painted earthen serving bowls, oil lamps (diyas), and decorative terracotta pitchers.',
      techniques:
        'Wheel-throwing combined with paddle-and-anvil shaping, burnishing with smooth river stones, and open-kiln firing using dry agricultural husk.',
      materials:
        'Local Kutch river clay, white kaolin slip (khadi), black geru earth pigment, and natural red ochre.',
      inspiration:
        'Desert flora, traditional mud-wall lippan motifs, and everyday vessels used in Kutchi courtyards.',
    },
    workshopImage: CRAFT_IMAGES.pottery,
    accentTone: '#B85C38',
  },
  {
    id: 'rameshbhai-patel',
    name: 'Rameshbhai Patel',
    craft: 'Handwoven Textiles',
    category: 'Textiles',
    location: 'Patan, Gujarat',
    region: 'Gujarat',
    experienceYears: 31,
    shortDescription:
      'A textile artisan preserving traditional weaving techniques through handmade fabrics.',
    intro:
      'Rameshbhai Patel weaves double-ikat and handspun cotton textiles on a wooden pit loom in Patan, keeping centuries-old rhythm alive.',
    biography:
      'Working alongside his family in Patan, Rameshbhai spends weeks tying and dyeing individual warp and weft threads before a single shuttle passes across the loom. His work balances crisp geometric symmetry with breathable handspun cotton suitable for daily wear and ceremonial textiles.',
    craftDetails: {
      whatTheyMake:
        'Double-ikat silk stoles, natural-dyed khadi dupattas, handloom yardage, and heirloom woven borders.',
      techniques:
        'Resist tie-dyeing of warp and weft yarns prior to weaving, manual shuttle throw on rosewood frame looms, and natural vat dyeing.',
      materials:
        'Unbleached desi cotton, mulberry silk yarn, indigo leaves, madder root, pomegranate rind, and jaggery-iron mordants.',
      inspiration:
        'Stepwell architecture of Rani ki Vav, traditional Patola lattice geometry, and seasonal botanical dye tones.',
    },
    workshopImage: CRAFT_IMAGES.textiles,
    accentTone: '#7D8B68',
  },
  {
    id: 'asha-ben',
    name: 'Asha Ben',
    craft: 'Embroidery',
    category: 'Embroidery',
    location: 'Bhuj, Gujarat',
    region: 'Gujarat',
    experienceYears: 18,
    shortDescription:
      'An embroidery artisan creating detailed handmade patterns inspired by regional traditions.',
    intro:
      'Asha Ben leads a small circle of women embroiderers outside Bhuj, stitching intricate shisha mirror-work and geometric thread patterns by hand.',
    biography:
      'Asha Ben learned Ahir and Suf embroidery from her grandmother during summer afternoons in rural Bhuj. Without printed stencils, she counts individual cotton threads by eye to build dense interlocking borders accented with tiny hand-cut mirrors.',
    craftDetails: {
      whatTheyMake:
        'Mirror-work cushion covers, hand-embroidered wall panels, ceremonial torans, and stitched cotton bags.',
      techniques:
        'Freehand chain stitch, herringbone, buttonhole mirror framing (abhla bharat), and counted-thread geometric filling.',
      materials:
        'Handspun unbleached cotton canvas, natural-dyed cotton embroidery skeins, and hand-blown reflective shisha mirrors.',
      inspiration:
        'Rann desert horizon lines, peacock motifs, and bridal textiles preserved across Kutch villages.',
    },
    workshopImage: CRAFT_IMAGES.embroidery,
    accentTone: '#D4A24C',
  },
  {
    id: 'kailash-verma',
    name: 'Kailash Verma',
    craft: 'Handcrafted Jewellery',
    category: 'Jewellery',
    location: 'Udaipur, Rajasthan',
    region: 'Rajasthan',
    experienceYears: 22,
    shortDescription:
      'A jewellery maker crafting oxidized silver filigree and hand-painted terracotta ornaments.',
    intro:
      'Kailash Verma works from a sunlit workshop near Udaipur, uniting fine silver wirework with hand-fired clay beads.',
    biography:
      'Trained by village silversmiths in southern Rajasthan, Kailash creates lightweight heirloom jewellery designed for both festive occasions and everyday wear. Every bead is rolled by hand, fired, and painted with earth pigments before being strung on braided cotton cord.',
    craftDetails: {
      whatTheyMake:
        'Oxidized silver filigree jhumka earrings, pendant necklaces, and hand-painted terracotta bead chokers.',
      techniques:
        'Fine silver granulation, hand-twisted wire filigree, gentle acid-free oxidation, and kiln-baked clay bead painting.',
      materials:
        'Recycled sterling silver, antique brass spacers, river clay, mineral pigments, and braided raw cotton cord.',
      inspiration:
        'Mewar architectural jali screens, desert wildflowers, and traditional tribal silver ornaments.',
    },
    workshopImage: CRAFT_IMAGES.jewellery,
    accentTone: '#B85C38',
  },
  {
    id: 'sunita-vayeda',
    name: 'Sunita Vayeda',
    craft: 'Traditional Folk Paintings',
    category: 'Paintings',
    location: 'Palghar, Maharashtra',
    region: 'Maharashtra',
    experienceYears: 16,
    shortDescription:
      'A folk painter preserving Warli and Mithila visual storytelling with natural earth pigments.',
    intro:
      'Sunita Vayeda paints quiet narratives of rural harvest, rivers, and community life on handmade cotton paper using rice paste and mineral earths.',
    biography:
      'Raised in the forested hills of Palghar district, Sunita transitioned traditional mud-wall ritual painting onto archival cotton-rag paper so rural stories can travel beyond village walls without losing their tactile warmth.',
    craftDetails: {
      whatTheyMake:
        'Framed Warli harvest narratives, Mithila tree-of-life artworks, and painted botanical greeting panels.',
      techniques:
        'Fine bamboo-stick line drawing, crushed rice-flour white paste application, and layered natural mineral washes.',
      materials:
        'Handmade cotton-rag deckle-edge paper, geru terracotta clay, charcoal soot, turmeric ochre, and acacia gum binder.',
      inspiration:
        'Monsoon sowing cycles, village folk songs, sacred groves, and geometric rhythm of community dances.',
    },
    workshopImage: CRAFT_IMAGES.paintings,
    accentTone: '#7D8B68',
  },
  {
    id: 'harishankar-mahato',
    name: 'Harishankar Mahato',
    craft: 'Wood & Bamboo Handicrafts',
    category: 'Handicrafts',
    location: 'Bastar, Chhattisgarh',
    region: 'Other regions',
    experienceYears: 27,
    shortDescription:
      'A master woodcarver and reed weaver creating carved keepsake boxes and Dhokra accent crafts.',
    intro:
      'Harishankar Mahato collaborates with forest-edge craftspeople in Bastar to hand-carve seasoned sheesham wood and pair woven bamboo with lost-wax brass pieces.',
    biography:
      'For nearly three decades, Harishankar has worked solely with fallen timber and sustainably harvested river bamboo. His pieces require no electric lathes—every floral relief and woven rim is shaped using hand chisels and natural beeswax polish.',
    craftDetails: {
      whatTheyMake:
        'Floral carved wooden keepsake boxes, handwoven bamboo utility baskets, and traditional Dhokra brass figurines.',
      techniques:
        'Deep relief wood carving with hand gouges, split-bamboo twill plaiting, and lost-wax bell-metal casting.',
      materials:
        'Seasoned sheesham hardwood, sun-dried forest bamboo, beeswax wood finish, and reclaimed brass.',
      inspiration:
        'Forest canopy patterns, tribal folklore motifs, and functional storage vessels built to last generations.',
    },
    workshopImage: CRAFT_IMAGES.handicrafts,
    accentTone: '#3B2A20',
  },
];

export const PRODUCTS: CraftProduct[] = [
  {
    id: 'hand-painted-clay-pot',
    name: 'Hand-painted Clay Pot',
    category: 'Pottery',
    artisanId: 'meena-devi',
    artisanName: 'Meena Devi',
    location: 'Kutch, Gujarat',
    region: 'Gujarat',
    image: CRAFT_IMAGES.pottery,
    imageFocusClass: 'object-[16%_55%] scale-[1.28] origin-[18%_55%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.pottery,
        focusClass: 'object-[16%_55%] scale-[1.28] origin-[18%_55%]',
        caption: 'Hand-painted Kutch lidded clay pot showing kaolin geometric bands',
      },
      {
        src: CRAFT_IMAGES.pottery,
        focusClass: 'object-center scale-100',
        caption: 'Displayed alongside matching terracotta vessels in the courtyard studio',
      },
    ],
    shortDescription:
      'Traditional handmade clay pot featuring locally inspired patterns.',
    description:
      'A handmade clay pot created using traditional pottery techniques and decorated with locally inspired patterns. Each piece is individually crafted, making every product slightly unique. Naturally porous terracotta keeps stored water cool while bringing earthy warmth to dining and living spaces.',
    materialsAndTechnique:
      'Wheel-thrown Kutch river clay, stone-burnished, hand-painted with natural white kaolin and black geru pigments.',
    dimensions: 'Height 26 cm · Diameter 22 cm',
  },
  {
    id: 'terracotta-serving-bowls',
    name: 'Earthen Terracotta Serving Bowls',
    category: 'Pottery',
    artisanId: 'meena-devi',
    artisanName: 'Meena Devi',
    location: 'Kutch, Gujarat',
    region: 'Gujarat',
    image: CRAFT_IMAGES.pottery,
    imageFocusClass: 'object-[68%_58%] scale-[1.32] origin-[68%_58%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.pottery,
        focusClass: 'object-[68%_58%] scale-[1.32] origin-[68%_58%]',
        caption: 'Nested earthen bowls and oil diyas shaped on a wooden potter wheel',
      },
      {
        src: CRAFT_IMAGES.pottery,
        focusClass: 'object-center scale-100',
        caption: 'Full courtyard pottery set fired in a traditional husk kiln',
      },
    ],
    shortDescription:
      'Set of hand-thrown clay bowls finished with subtle folk rim brushwork.',
    description:
      'Shaped on a slow hand-spun wheel and cured in open sunlight before firing, these earthen bowls celebrate raw clay warmth. Minimal linear brushwork along the rim echoes traditional Kutchi courtyard artistry.',
    materialsAndTechnique:
      'Hand-thrown unglazed terracotta, natural slip rim detailing, low-smoke open kiln fired.',
    dimensions: 'Set of 3 bowls · Diameter 14–18 cm',
  },
  {
    id: 'patan-ikat-silk-panel',
    name: 'Patan Double-Ikat Silk Stole',
    category: 'Textiles',
    artisanId: 'rameshbhai-patel',
    artisanName: 'Rameshbhai Patel',
    location: 'Patan, Gujarat',
    region: 'Gujarat',
    image: CRAFT_IMAGES.textiles,
    imageFocusClass: 'object-[18%_52%] scale-[1.30] origin-[18%_52%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.textiles,
        focusClass: 'object-[18%_52%] scale-[1.30] origin-[18%_52%]',
        caption: 'Indigo, madder rust, and ochre Patola ikat motifs woven on a pit loom',
      },
      {
        src: CRAFT_IMAGES.textiles,
        focusClass: 'object-center scale-100',
        caption: 'Draped beside the wooden handloom in Rameshbhai Patel’s Patan workshop',
      },
    ],
    shortDescription:
      'Handwoven ikat textile dyed with indigo, madder root, and ochre.',
    description:
      'Woven painstakingly over several weeks, this Patan ikat stole aligns individually tie-dyed warp and weft threads to form crisp geometric and avian motifs on both sides of the fabric.',
    materialsAndTechnique:
      '100% handloom mulberry silk, resist-dyed using natural botanical extracts before weaving.',
    dimensions: '210 cm × 58 cm',
  },
  {
    id: 'handspun-cotton-dupatta',
    name: 'Natural-Dyed Handspun Dupatta',
    category: 'Textiles',
    artisanId: 'rameshbhai-patel',
    artisanName: 'Rameshbhai Patel',
    location: 'Patan, Gujarat',
    region: 'Gujarat',
    image: CRAFT_IMAGES.textiles,
    imageFocusClass: 'object-[84%_72%] scale-[1.35] origin-[86%_74%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.textiles,
        focusClass: 'object-[84%_72%] scale-[1.35] origin-[86%_74%]',
        caption: 'Folded terracotta and indigo handspun cotton dupattas with woven borders',
      },
      {
        src: CRAFT_IMAGES.textiles,
        focusClass: 'object-center scale-100',
        caption: 'Woven on traditional timber handlooms in Patan, Gujarat',
      },
    ],
    shortDescription:
      'Breathable khadi cotton dupatta finished with contrasting woven borders.',
    description:
      'Spun from unbleached regional cotton and dyed in small batches with madder terracotta and deep indigo, this lightweight dupatta carries the organic slub texture unique to hand-thrown shuttle weaving.',
    materialsAndTechnique:
      'Handspun khadi cotton, botanical vat dyes, extra-weft border patterning.',
    dimensions: '240 cm × 90 cm',
  },
  {
    id: 'kutchi-mirror-cushion',
    name: 'Kutchi Mirror-Work Cushion Cover',
    category: 'Embroidery',
    artisanId: 'asha-ben',
    artisanName: 'Asha Ben',
    location: 'Bhuj, Gujarat',
    region: 'Gujarat',
    image: CRAFT_IMAGES.embroidery,
    imageFocusClass: 'object-[56%_56%] scale-[1.25] origin-[58%_58%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.embroidery,
        focusClass: 'object-[56%_56%] scale-[1.25] origin-[58%_58%]',
        caption: 'Detailed shisha mirror-work surrounded by terracotta and sage chain stitches',
      },
      {
        src: CRAFT_IMAGES.embroidery,
        focusClass: 'object-center scale-100',
        caption: 'Hand-stitched in Bhuj using natural-dyed desi cotton threads',
      },
    ],
    shortDescription:
      'Hand-stitched cotton cushion cover accented with traditional shisha mirrors.',
    description:
      'Crafted over ten days of patient needlework, this handspun cotton cushion cover combines dense terracotta, sage, and mustard geometric stitches with hand-framed reflective mirrors.',
    materialsAndTechnique:
      'Unbleached handloom cotton, desi cotton embroidery thread, hand-cut glass shisha.',
    dimensions: '40 cm × 40 cm',
  },
  {
    id: 'embroidered-heritage-panel',
    name: 'Hand-Stitched Geometric Textile Panel',
    category: 'Embroidery',
    artisanId: 'asha-ben',
    artisanName: 'Asha Ben',
    location: 'Bhuj, Gujarat',
    region: 'Gujarat',
    image: CRAFT_IMAGES.embroidery,
    imageFocusClass: 'object-[26%_45%] scale-[1.30] origin-[24%_44%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.embroidery,
        focusClass: 'object-[26%_45%] scale-[1.30] origin-[24%_44%]',
        caption: 'Natural-dyed Kutchi cotton thread skeins paired with fine border embroidery',
      },
      {
        src: CRAFT_IMAGES.embroidery,
        focusClass: 'object-center scale-100',
        caption: 'Artisan stitching delicate border patterns on woven mat',
      },
    ],
    shortDescription:
      'Decorative hand-embroidered runner featuring counted-thread desert motifs.',
    description:
      'Designed as a table runner or framed textile wall piece, this embroidery panel highlights crisp herringbone borders and earthy thread palettes drawn from rural Bhuj textiles.',
    materialsAndTechnique:
      'Counted-thread Suf and chain embroidery on textured unbleached cotton.',
    dimensions: '95 cm × 35 cm',
  },
  {
    id: 'silver-filigree-jhumkas',
    name: 'Oxidized Silver Filigree Jhumkas',
    category: 'Jewellery',
    artisanId: 'kailash-verma',
    artisanName: 'Kailash Verma',
    location: 'Udaipur, Rajasthan',
    region: 'Rajasthan',
    image: CRAFT_IMAGES.jewellery,
    imageFocusClass: 'object-[20%_54%] scale-[1.32] origin-[20%_54%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.jewellery,
        focusClass: 'object-[20%_54%] scale-[1.32] origin-[20%_54%]',
        caption: 'Hand-twisted oxidized silver filigree jhumka earrings and matching pendant',
      },
      {
        src: CRAFT_IMAGES.jewellery,
        focusClass: 'object-center scale-100',
        caption: 'Photographed on raw natural linen in Udaipur studio daylight',
      },
    ],
    shortDescription:
      'Handcrafted silver bell earrings with delicate wirework and stone accents.',
    description:
      'Lightweight yet rich in detail, these traditional jhumka earrings are shaped from fine silver wire soldered by hand and gently oxidized to highlight every floral leaf motif.',
    materialsAndTechnique:
      'Hand-twisted oxidized silver filigree with turquoise and carnelian stone inlays.',
    dimensions: 'Drop length 5.5 cm · Pair weight 18 g',
  },
  {
    id: 'terracotta-bead-necklace',
    name: 'Hand-Painted Terracotta Bead Necklace',
    category: 'Jewellery',
    artisanId: 'kailash-verma',
    artisanName: 'Kailash Verma',
    location: 'Udaipur, Rajasthan',
    region: 'Rajasthan',
    image: CRAFT_IMAGES.jewellery,
    imageFocusClass: 'object-[80%_52%] scale-[1.32] origin-[82%_52%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.jewellery,
        focusClass: 'object-[80%_52%] scale-[1.32] origin-[82%_52%]',
        caption: 'Kiln-baked clay beads painted in ochre and indigo with brass spacers',
      },
      {
        src: CRAFT_IMAGES.jewellery,
        focusClass: 'object-center scale-100',
        caption: 'Paired with braided raw cotton adjustable cord',
      },
    ],
    shortDescription:
      'Hand-rolled clay beads painted with folk patterns and antique brass accents.',
    description:
      'Every terracotta bead is rolled by palm, kiln-fired, and hand-painted with delicate wave and geometric motifs before being strung alongside antique-finish brass beads on a soft braided cotton cord.',
    materialsAndTechnique:
      'Hand-rolled terracotta clay, mineral pigment brushwork, reclaimed brass spacers, braided cotton.',
    dimensions: 'Adjustable length 44–56 cm',
  },
  {
    id: 'mithila-folklore-painting',
    name: 'Mithila Tree-of-Life Folk Painting',
    category: 'Paintings',
    artisanId: 'sunita-vayeda',
    artisanName: 'Sunita Vayeda',
    location: 'Palghar, Maharashtra',
    region: 'Maharashtra',
    image: CRAFT_IMAGES.paintings,
    imageFocusClass: 'object-[22%_52%] scale-[1.34] origin-[22%_52%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.paintings,
        focusClass: 'object-[22%_52%] scale-[1.34] origin-[22%_52%]',
        caption: 'Detailed double-line botanical and folklore artwork on deckle-edge paper',
      },
      {
        src: CRAFT_IMAGES.paintings,
        focusClass: 'object-center scale-100',
        caption: 'Created with natural ochre, charcoal, and mineral bowls in the studio',
      },
    ],
    shortDescription:
      'Hand-painted narrative artwork on cotton paper using natural earth pigments.',
    description:
      'Painted with fine bamboo nibs and natural mineral colors on handmade deckle-edge paper, this piece celebrates harmony between birds, river fish, and flowering trees.',
    materialsAndTechnique:
      'Natural earth pigments, indigo, and turmeric bound in acacia gum on handmade cotton paper.',
    dimensions: '38 cm × 28 cm (unframed)',
  },
  {
    id: 'warli-harvest-artwork',
    name: 'Warli Harvest Earth-Pigment Artwork',
    category: 'Paintings',
    artisanId: 'sunita-vayeda',
    artisanName: 'Sunita Vayeda',
    location: 'Palghar, Maharashtra',
    region: 'Maharashtra',
    image: CRAFT_IMAGES.paintings,
    imageFocusClass: 'object-[54%_55%] scale-[1.34] origin-[54%_56%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.paintings,
        focusClass: 'object-[54%_55%] scale-[1.34] origin-[54%_56%]',
        caption: 'White rice-paste community dance motif painted over burnt terracotta clay wash',
      },
      {
        src: CRAFT_IMAGES.paintings,
        focusClass: 'object-center scale-100',
        caption: 'Painted using traditional bamboo twigs and earth pigments',
      },
    ],
    shortDescription:
      'Traditional white rice-paste figures over a warm terracotta geru paper wash.',
    description:
      'Rooted in the indigenous Warli painting tradition of Maharashtra, rhythmic geometric figures depict village harvest celebrations against a warm hand-rubbed terracotta base.',
    materialsAndTechnique:
      'Crushed rice paste and red geru clay wash on thick handmade cotton-rag paper.',
    dimensions: '34 cm × 30 cm (unframed)',
  },
  {
    id: 'carved-sheesham-box',
    name: 'Hand-Carved Sheesham Keepsake Box',
    category: 'Handicrafts',
    artisanId: 'harishankar-mahato',
    artisanName: 'Harishankar Mahato',
    location: 'Bastar, Chhattisgarh',
    region: 'Other regions',
    image: CRAFT_IMAGES.handicrafts,
    imageFocusClass: 'object-[26%_62%] scale-[1.30] origin-[26%_64%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.handicrafts,
        focusClass: 'object-[26%_62%] scale-[1.30] origin-[26%_64%]',
        caption: 'Deep floral relief carving on seasoned sheesham wood rubbed with beeswax',
      },
      {
        src: CRAFT_IMAGES.handicrafts,
        focusClass: 'object-center scale-100',
        caption: 'Hand-carved in Bastar without powered lathes',
      },
    ],
    shortDescription:
      'Seasoned rosewood storage box featuring intricate chisel-carved floral motifs.',
    description:
      'Carved entirely with hand gouges from seasoned sheesham wood, this keepsake box preserves natural timber grain beneath a soft, chemical-free beeswax rub.',
    materialsAndTechnique:
      'Hand-carved seasoned sheesham wood, brass pin hinges, natural beeswax finish.',
    dimensions: '24 cm × 16 cm × 11 cm',
  },
  {
    id: 'bamboo-basket-dhokra-piece',
    name: 'Woven Reed Basket & Dhokra Piece',
    category: 'Handicrafts',
    artisanId: 'harishankar-mahato',
    artisanName: 'Harishankar Mahato',
    location: 'Bastar, Chhattisgarh',
    region: 'Other regions',
    image: CRAFT_IMAGES.handicrafts,
    imageFocusClass: 'object-[76%_52%] scale-[1.32] origin-[78%_52%]',
    galleryImages: [
      {
        src: CRAFT_IMAGES.handicrafts,
        focusClass: 'object-[76%_52%] scale-[1.32] origin-[78%_52%]',
        caption: 'Split-bamboo twill woven basket paired with lost-wax brass Dhokra sculpture',
      },
      {
        src: CRAFT_IMAGES.handicrafts,
        focusClass: 'object-center scale-100',
        caption: 'Crafted by Bastar rural artisans using natural forest reed and brass',
      },
    ],
    shortDescription:
      'Handwoven forest bamboo basket paired with a traditional lost-wax brass sculpture.',
    description:
      'Combining two iconic Bastar crafts, this set pairs a sturdy sun-cured bamboo basket with an heirloom Dhokra brass figurine cast in clay molds using ancient lost-wax metallurgy.',
    materialsAndTechnique:
      'Hand-split river bamboo twill weaving and non-ferrous Dhokra lost-wax brass casting.',
    dimensions: 'Basket Ø 25 cm · Dhokra height 16 cm',
  },
];
