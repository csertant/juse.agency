import type {
  AboutPage,
  AttributeItem,
  CatalogItem,
  CopyrightPage,
  Feature,
  MediaItem,
  Project,
  SiteSettings,
} from "../types";

const img = (
  id: string,
  file: string,
  width: number,
  height: number,
  altEn: string,
  altFr: string,
  altHu: string
): MediaItem => ({
  id,
  kind: "image",
  src: `/seed/${file}`,
  alt: { en: altEn, fr: altFr, hu: altHu },
  width,
  height,
  aspectRatio: width / height,
});

const KEYS = {
  photographer: {
    en: "photographer",
    fr: "photographe",
    hu: "fotós",
  },
  stylist: {
    en: "stylist",
    fr: "styliste",
    hu: "stylist",
  },
  gaffer: {
    en: "gaffer",
    fr: "chef électricien",
    hu: "fővilágosító",
  },
  setDesigner: {
    en: "set designer",
    fr: "scénographe",
    hu: "díszlettervező",
  },
  brand: {
    en: "brand",
    fr: "marque",
    hu: "márka",
  },
  year: {
    en: "year",
    fr: "année",
    hu: "év",
  },
} as const;

const attr = (
  id: string,
  key: (typeof KEYS)[keyof typeof KEYS],
  value: string,
  url?: string
): AttributeItem => ({
  id,
  key: { ...key },
  value,
  ...(url ? { url } : {}),
});

const LOREM_EN = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Nam vel blandit dolor, eget porttitor magna. Suspendisse potenti. Pellentesque iaculis enim non facilisis commodo. Nam tortor felis, pharetra id accumsan consectetur, tempor facilisis ligula.",
  "Proin ultrices, neque in convallis consequat, lectus lorem luctus lectus, sit amet imperdiet lorem nulla nec massa. Suspendisse magna justo, porta ac convallis non, ornare non velit.",
];

const LOREM_FR = [
  "Texte de démonstration remplaçable pour la présentation du projet éditorial. Chaque paragraphe peut être édité directement dans le CMS Sanity pour les trois langues.",
  "Les détails techniques et les crédits de l'équipe s'affichent automatiquement sous la galerie lors du défilement.",
];

const LOREM_HU = [
  "Könnyen cserélhető helykitöltő szöveg a projekt bemutatásához. A Sanity szerkesztőfelületen minden bekezdés külön módosítható angol, francia és magyar nyelven.",
  "A technikai adatok és a közreműködők listája görgetés közben csúszik elő a galéria alól.",
];

export const PLACEHOLDER_SETTINGS: SiteSettings = {
  brandName: "juse.agency",
  email: "hello@juseagency.com",
  instagramHandle: "@ juse . agency",
  instagramUrl: "https://instagram.com/juse.agency",
  featuredProjectSlug: "wedding-preparations",
  colophonName: "tamas.csertan",
  colophonUrl: "https://tamascsertan.com",
};

export const PLACEHOLDER_PROJECTS: Project[] = [
  {
    id: "proj-wedding-preparations",
    slug: "wedding-preparations",
    title: {
      en: "wedding preparations",
      fr: "préparatifs de mariage",
      hu: "esküvői előkészületek",
    },
    date: "2026-11-15",
    gallery: [
      img(
        "m-wp-1",
        "work-wedding-1.svg",
        900,
        1200,
        "Wedding preparations still 1",
        "Préparatifs de mariage image 1",
        "Esküvői előkészületek 1. kép"
      ),
      img(
        "m-wp-2",
        "work-wedding-2.svg",
        1200,
        900,
        "Wedding preparations still 2",
        "Préparatifs de mariage image 2",
        "Esküvői előkészületek 2. kép"
      ),
      img(
        "m-wp-3",
        "work-wedding-3.svg",
        1000,
        1000,
        "Wedding preparations still 3",
        "Préparatifs de mariage image 3",
        "Esküvői előkészületek 3. kép"
      ),
      img(
        "m-wp-4",
        "work-wedding-4.svg",
        900,
        1200,
        "Wedding preparations still 4",
        "Préparatifs de mariage image 4",
        "Esküvői előkészületek 4. kép"
      ),
    ],
    description: {
      en: LOREM_EN,
      fr: LOREM_FR,
      hu: LOREM_HU,
    },
    attributes: [
      attr("a-wp-1", KEYS.photographer, "semuel.breuer"),
      attr("a-wp-2", KEYS.stylist, "julius.delfs"),
      attr("a-wp-3", KEYS.gaffer, "fothi.levente"),
      attr("a-wp-4", KEYS.setDesigner, "boti.bencze"),
      attr("a-wp-5", KEYS.year, "2026"),
    ],
  },
  {
    id: "proj-c0lee-cover",
    slug: "c0lee-cover",
    title: {
      en: "c0lee cover",
      fr: "pochette c0lee",
      hu: "c0lee borító",
    },
    date: "2026-09-10",
    gallery: [
      img(
        "m-c0-1",
        "work-c0lee-1.svg",
        1000,
        1000,
        "c0lee cover artwork",
        "Pochette c0lee",
        "c0lee borítókép"
      ),
      img(
        "m-c0-2",
        "work-c0lee-2.svg",
        1200,
        900,
        "c0lee cover behind the scenes",
        "Coulisses pochette c0lee",
        "c0lee borító werk"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 2), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [
      attr("a-c0-1", KEYS.photographer, "semuel.breuer"),
      attr("a-c0-2", KEYS.stylist, "julius.delfs"),
      attr("a-c0-3", KEYS.year, "2026"),
    ],
  },
  {
    id: "proj-beton-hofi-a38",
    slug: "beton-hofi-a38",
    title: {
      en: "beton.hofi - a38",
      fr: "beton.hofi - a38",
      hu: "beton.hofi - a38",
    },
    date: "2026-07-02",
    gallery: [
      img(
        "m-bh-1",
        "work-beton-1.svg",
        1200,
        800,
        "beton.hofi live at A38",
        "beton.hofi en concert à A38",
        "beton.hofi koncert az A38-on"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [
      attr("a-bh-1", KEYS.photographer, "semuel.breuer"),
      attr("a-bh-2", KEYS.gaffer, "fothi.levente"),
      attr("a-bh-3", KEYS.year, "2026"),
    ],
  },
  {
    id: "proj-ladybugs",
    slug: "ladybugs",
    title: { en: "ladybugs", fr: "coccinelles", hu: "katicabogarak" },
    date: "2026-05-19",
    gallery: [
      img(
        "m-lb-1",
        "work-ladybugs-1.svg",
        900,
        1200,
        "Ladybugs editorial",
        "Éditorial coccinelles",
        "Katicabogarak sorozat"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 2), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [
      attr("a-lb-1", KEYS.stylist, "julius.delfs"),
      attr("a-lb-2", KEYS.year, "2026"),
    ],
  },
  {
    id: "proj-abloh-hommage",
    slug: "abloh-hommage",
    title: {
      en: "abloh hommage",
      fr: "hommage à abloh",
      hu: "abloh tisztelgés",
    },
    date: "2026-03-11",
    gallery: [
      img(
        "m-ab-1",
        "work-abloh-1.svg",
        1000,
        1000,
        "Abloh hommage visual",
        "Visuel hommage à Abloh",
        "Abloh tisztelgés kép"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [
      attr("a-ab-1", KEYS.setDesigner, "boti.bencze"),
      attr("a-ab-2", KEYS.year, "2026"),
    ],
  },
  {
    id: "proj-experiments-w-light",
    slug: "experiments-w-light",
    title: {
      en: "experiments w/ light",
      fr: "expériences de lumière",
      hu: "fénykísérletek",
    },
    date: "2025-12-04",
    gallery: [
      img(
        "m-el-1",
        "work-light-1.svg",
        1200,
        900,
        "Experiments with light",
        "Expériences de lumière",
        "Fénykísérletek"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [
      attr("a-el-1", KEYS.gaffer, "fothi.levente"),
      attr("a-el-2", KEYS.year, "2025"),
    ],
  },
  {
    id: "proj-experiments-ii",
    slug: "experiments-ii",
    title: {
      en: "experiments II",
      fr: "expériences II",
      hu: "kísérletek II",
    },
    date: "2025-10-08",
    gallery: [
      img(
        "m-e2-1",
        "work-exp2-1.svg",
        900,
        1200,
        "Experiments II",
        "Expériences II",
        "Kísérletek II"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [attr("a-e2-1", KEYS.year, "2025")],
  },
  {
    id: "proj-without-title",
    slug: "without-title",
    title: { en: "without title", fr: "sans titre", hu: "cím nélkül" },
    date: "2025-08-21",
    gallery: [
      img(
        "m-wt-1",
        "work-untitled-1.svg",
        1000,
        1000,
        "Without title",
        "Sans titre",
        "Cím nélkül"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [attr("a-wt-1", KEYS.year, "2025")],
  },
  {
    id: "proj-squares-in-white",
    slug: "squares-in-white",
    title: {
      en: "squares in white",
      fr: "carrés en blanc",
      hu: "négyzetek fehérben",
    },
    date: "2025-06-14",
    gallery: [
      img(
        "m-sw-1",
        "work-squares-1.svg",
        1000,
        1000,
        "Squares in white",
        "Carrés en blanc",
        "Négyzetek fehérben"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [attr("a-sw-1", KEYS.year, "2025")],
  },
  {
    id: "proj-beginning",
    slug: "beginning",
    title: { en: "beginning", fr: "début", hu: "kezdet" },
    date: "2025-03-01",
    gallery: [
      img(
        "m-bg-1",
        "work-beginning-1.svg",
        1200,
        900,
        "Beginning",
        "Début",
        "Kezdet"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [attr("a-bg-1", KEYS.year, "2025")],
  },
  {
    id: "proj-thesis",
    slug: "thesis",
    title: { en: "thesis", fr: "thèse", hu: "szakdolgozat" },
    date: "2024-11-30",
    gallery: [
      img("m-th-1", "work-thesis-1.svg", 900, 1200, "Thesis", "Thèse", "Szakdolgozat"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR, hu: LOREM_HU },
    attributes: [attr("a-th-1", KEYS.year, "2024")],
  },
];

export const PLACEHOLDER_FEATURES: Feature[] = [
  { id: "f-posh", slug: "posh", label: { en: "posh", fr: "chic", hu: "elegáns" }, order: 1 },
  { id: "f-cool", slug: "cool", label: { en: "cool", fr: "cool", hu: "menő" }, order: 2 },
  { id: "f-superb", slug: "superb", label: { en: "superb", fr: "superbe", hu: "kiváló" }, order: 3 },
  { id: "f-blue", slug: "blue", label: { en: "blue", fr: "bleu", hu: "kék" }, order: 4 },
  { id: "f-bw", slug: "bw", label: { en: "b/w", fr: "n/b", hu: "ff" }, order: 5 },
  {
    id: "f-appliances",
    slug: "appliances",
    label: { en: "appliances", fr: "appareils", hu: "kellékek" },
    order: 6,
  },
  {
    id: "f-lighting",
    slug: "lighting",
    label: { en: "lighting", fr: "éclairage", hu: "világítás" },
    order: 7,
  },
  { id: "f-gear", slug: "gear", label: { en: "gear", fr: "équipement", hu: "felszerelés" }, order: 8 },
];

export const PLACEHOLDER_CATALOG: CatalogItem[] = [
  {
    id: "cat-ai",
    code: "AI",
    slug: "wedding-shoes",
    title: { en: "wedding shoes", fr: "chaussures de mariage", hu: "esküvői cipő" },
    gallery: [
      img(
        "c-ai-1",
        "catalog-ai-1.svg",
        900,
        1100,
        "AI wedding shoes",
        "AI chaussures de mariage",
        "AI esküvői cipő"
      ),
      img(
        "c-ai-2",
        "catalog-ai-2.svg",
        1100,
        900,
        "AI wedding shoes detail",
        "AI chaussures détail",
        "AI cipő részlet"
      ),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-ai-1", KEYS.photographer, "semuel.breuer"),
      attr("ca-ai-2", KEYS.brand, "giorgio armani"),
      attr("ca-ai-3", KEYS.year, "2025"),
    ],
    features: ["cool", "posh"],
    pricing: { unit: "h", huf: 2000, eur: 5 },
    available: true,
  },
  {
    id: "cat-aii",
    code: "AII",
    slug: "superb-item",
    title: { en: "superb item", fr: "pièce superbe", hu: "kiváló darab" },
    gallery: [
      img("c-aii-1", "catalog-aii-1.svg", 900, 900, "AII superb item", "AII pièce superbe", "AII kiváló darab"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-aii-1", KEYS.photographer, "semuel.breuer"),
      attr("ca-aii-2", KEYS.year, "2025"),
    ],
    features: ["superb", "lighting", "gear"],
    pricing: { unit: "h", huf: 800, eur: 2 },
    available: true,
  },
  {
    id: "cat-aiii",
    code: "AIII",
    slug: "posh-item",
    title: { en: "posh item", fr: "pièce chic", hu: "elegáns darab" },
    gallery: [
      img("c-aiii-1", "catalog-aiii-1.svg", 900, 900, "AIII posh item", "AIII pièce chic", "AIII elegáns darab"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-aiii-1", KEYS.brand, "vintage"),
      attr("ca-aiii-2", KEYS.year, "2024"),
    ],
    features: ["posh", "appliances"],
    pricing: { unit: "h", huf: 2800, eur: 7 },
    available: true,
  },
  {
    id: "cat-bi",
    code: "BI",
    slug: "dull-item",
    title: { en: "dull item", fr: "pièce sobre", hu: "egyszerű darab" },
    gallery: [
      img("c-bi-1", "catalog-bi-1.svg", 900, 900, "BI dull item", "BI pièce sobre", "BI egyszerű darab"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-bi-1", KEYS.year, "2025"),
    ],
    features: ["bw", "gear"],
    pricing: { unit: "pcs", huf: 1200, eur: 3 },
    available: true,
  },
  {
    id: "cat-bii",
    code: "BII",
    slug: "blue-item",
    title: { en: "blue item", fr: "pièce bleue", hu: "kék darab" },
    gallery: [
      img("c-bii-1", "catalog-bii-1.svg", 900, 900, "BII blue item", "BII pièce bleue", "BII kék darab"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-bii-1", KEYS.year, "2026"),
    ],
    features: ["blue", "cool"],
    pricing: { unit: "pcs", huf: 800, eur: 2 },
    available: true,
  },
  {
    id: "cat-biii",
    code: "BIII",
    slug: "chalk-item",
    title: { en: "chalk item", fr: "pièce craie", hu: "kréta darab" },
    gallery: [
      img("c-biii-1", "catalog-biii-1.svg", 900, 900, "BIII chalk item", "BIII pièce craie", "BIII kréta darab"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-biii-1", KEYS.year, "2025"),
    ],
    features: ["bw", "appliances"],
    pricing: { unit: "pcs", huf: 400, eur: 1 },
    available: true,
  },
  {
    id: "cat-ci",
    code: "CI",
    slug: "studio-stand",
    title: { en: "studio stand", fr: "pied studio", hu: "stúdióállvány" },
    gallery: [
      img("c-ci-1", "catalog-ci-1.svg", 900, 900, "CI studio stand", "CI pied studio", "CI stúdióállvány"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-ci-1", KEYS.year, "2026"),
    ],
    features: ["gear", "lighting"],
    pricing: { unit: "day", huf: 3200, eur: 8 },
    available: true,
  },
  {
    id: "cat-cii",
    code: "CII",
    slug: "flash-kit",
    title: { en: "flash kit", fr: "kit flash", hu: "vaku szett" },
    gallery: [
      img("c-cii-1", "catalog-cii-1.svg", 900, 900, "CII flash kit", "CII kit flash", "CII vaku szett"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-cii-1", KEYS.year, "2026"),
    ],
    features: ["lighting", "gear"],
    pricing: { unit: "day", huf: 6000, eur: 15 },
    available: true,
  },
  {
    id: "cat-ciii",
    code: "CIII",
    slug: "silk-coat",
    title: { en: "silk coat", fr: "manteau de soie", hu: "selyemkabát" },
    gallery: [
      img("c-ciii-1", "catalog-ciii-1.svg", 900, 900, "CIII silk coat", "CIII manteau de soie", "CIII selyemkabát"),
    ],
    description: { en: LOREM_EN.slice(0, 1), fr: LOREM_FR.slice(0, 1), hu: LOREM_HU.slice(0, 1) },
    attributes: [
      attr("ca-ciii-1", KEYS.year, "2025"),
    ],
    features: ["posh", "cool"],
    pricing: { unit: "day", huf: 4800, eur: 12 },
    available: true,
  },
];

export const PLACEHOLDER_ABOUT: AboutPage = {
  media: img(
    "about-hero",
    "about-hero.svg",
    1200,
    820,
    "juse.agency studio",
    "atelier juse.agency",
    "juse.agency stúdió"
  ),
  title: "juse. agency",
  body: {
    en: [
      "juse agency was born from an encounter and from the desire to bring honesty back to a fashion industry that can often feel artificial. clothing and makeup become foreign the moment they distort rather than express who someone truly is – when they cover instead of highlight, when they weaken instead of empower. we do not want to hide the personality of the people we work with; we want to bring it forward. by bringing the worlds of music and fashion together, we want to tell a unique story with everyone who is open to collaborating with us.",
    ],
    fr: [
      "juse agency est née d'une rencontre et du désir de ramener de l'honnêteté dans une industrie de la mode qui peut souvent sembler artificielle. les vêtements et le maquillage deviennent étrangers dès qu'ils déforment au lieu d'exprimer qui est vraiment quelqu'un. en réunissant les mondes de la musique et de la mode, nous voulons raconter une histoire unique avec chaque personne ouverte à collaborer avec nous.",
    ],
    hu: [
      "a juse agency egy találkozásból és abból a vágyból született, hogy őszinteséget vigyünk vissza a sokszor mesterkéltnek tűnő divatiparba. a ruhák és a smink idegenné válnak abban a pillanatban, amikor eltorzítják a valódi személyiséget ahelyett, hogy kifejeznék. a zene és a divat világát összekapcsolva egyedi történetet szeretnénk elmesélni mindenkivel, aki nyitott a közös munkára.",
    ],
  },
  memberGroups: [
    {
      id: "mg-founders",
      label: {
        en: "founding members",
        fr: "membres fondateurs",
        hu: "alapító tagok",
      },
      names: ["semuel.breuer", "julius.delfs"],
    },
    {
      id: "mg-members",
      label: {
        en: "members",
        fr: "membres",
        hu: "tagok",
      },
      names: ["random.dude"],
    },
  ],
};

export const PLACEHOLDER_COPYRIGHT: CopyrightPage = {
  title: {
    en: "copyright",
    fr: "copyright",
    hu: "copyright",
  },
  body: {
    en: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In hendrerit urna non mattis porta. Cras vestibulum eros at bibendum sagittis. Aliquam pulvinar et ipsum eu tristique. Morbi vel tristique lacus, vel tincidunt massa. Curabitur dapibus nisl sed imperdiet cursus. Morbi mauris nisi, tincidunt et lorem eget, lacinia mollis odio. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sed neque gravida, aliquet magna ac, ultricies massa. Etiam lobortis fermentum elit euismod tempor. Nam in euismod neque. Nulla lectus augue, facilisis vitae libero quis, bibendum sollicitudin elit. Fusce eleifend leo sem, a cursus tellus commodo in.",
      "Morbi lobortis, nisl ac molestie ultricies, nunc magna accumsan felis, ac vulputate orci lacus lacinia velit. Vestibulum leo nibh, eleifend non enim vel, imperdiet imperdiet risus. Praesent dignissim venenatis tellus ut volutpat. Nullam ut sapien sed massa sollicitudin dignissim. Sed malesuada elit a viverra malesuada. Donec non nulla at sem accumsan finibus eu non odio. Suspendisse dictum neque vitae interdum pretium. Nullam eu mollis felis, quis mattis arcu.",
    ],
    fr: [
      "Tout le contenu visuel et textuel présenté sur ce site appartient à juse.agency ou à ses collaborateurs crédités, sauf mention contraire. Ce texte de remplacement peut être modifié dans le CMS Sanity.",
      "Aucune photographie, vidéo ou fiche de catalogue ne peut être reproduite ou réutilisée sans autorisation écrite préalable.",
    ],
    hu: [
      "Az oldalon látható valamennyi vizuális és szöveges tartalom a juse.agency vagy a feltüntetett alkotók tulajdonát képezi, eltérő megjelölés hiányában. Ez a helykitöltő szöveg a Sanity felületén módosítható.",
      "A fotók, videók és katalóguselemek előzetes írásbeli engedély nélkül nem másolhatók és nem használhatók fel.",
    ],
  },
};
