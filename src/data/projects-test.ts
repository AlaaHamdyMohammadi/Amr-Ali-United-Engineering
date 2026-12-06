export type Locale = "en" | "ar";
export type Localized = Record<Locale, string>;
import type { SectionKey, SectorId } from "@/lib/sectors";
import { SECTOR_IDS } from "@/lib/sectors";

/** Which of the existing images/categories a project card uses */
export type ProjectTypeKey =
  | "buildings"
  | "interiors"
  | "apartments"
  | "villas";

export interface ProjectItem {
  id: string;
  /** used in the URL: /projects/[slug] */
  slug: string;
  /** only used to pick the card image */
  typeKey: ProjectTypeKey;
  sectionKey?: SectionKey;
  title: Localized;
  sector: Localized;
  section: Localized;
  location: Localized;
  year: Localized;
  status: Localized;
  // extra main info (handy for the details page)
  client: Localized;
  area: number; // m²
  duration: Localized;
  /** Gallery images. images[0] is the cover (card, hero, main gallery image). */
  images: string[];
}

const both = (v: string): Localized => ({ en: v, ar: v });

/**
 * Builds image paths from the public folder:
 *   public/projects/<slug>/1.jpg, 2.jpg … <count>.jpg
 */
function galleryOf(slug: string, count: number, ext = "jpg"): string[] {
  return Array.from(
    { length: count },
    (_, i) => `/projects/${slug}/${i + 1}.${ext}`,
  );
}

export const SECTORS = {
  residential: { en: "Residential Development", ar: "إنشاءات سكنية" },
  commercial: {
    en: "Commercial & Administrative",
    ar: "إنشاءات تجارية وإدارية",
  },
  industrial: { en: "Industrial & Logistics", ar: "صناعي ولوجستي" },
} satisfies Record<string, Localized>;

// "industrial" -> "Industrial & Logistics" (the value the filters compare against)
export function sectorValueFromId(id: string): string | undefined {
  return (SECTORS as Record<string, Localized>)[id]?.en;
}

const LOCATIONS = {
  portSaid: { en: "Port Said", ar: "بورسعيد" },
  alexandria: { en: "Alexandria", ar: "الإسكندرية" },
  cairo: { en: "Cairo", ar: "القاهرة" },
  northSinai: { en: "North Sinai", ar: "شمال سيناء" },
  newCairo: { en: "New Cairo", ar: "القاهرة الجديدة" },
  alAshgar: { en: "Al Ashgar - 6th of October", ar: "حي الأشجار - 6 أكتوبر" },
  fifthSettlement: {
    en: "5th Settlement - New Cairo",
    ar: "التجمع الخامس - القاهرة الجديدة",
  },
  maadi: { en: "Maadi", ar: "المعادي" },
  sheikhZayed: { en: "Sheikh Zayed", ar: "الشيخ زايد" },
  heliopolis: { en: "Heliopolis, Cairo", ar: "مصر الجديدة، القاهرة" },
  nasrCity: { en: "Nasr City - Cairo", ar: "مدينة نصر - القاهرة" },
  shorouk: { en: "Al Shorouk - Cairo", ar: "حي الشروق - القاهرة" },
  obour: { en: "5th District, Obour City", ar: "الحي الخامس - مدينة العبور" },
  obour6: { en: "6th District, Obour City", ar: "الحي السادس - مدينة العبور" },
  obour3: { en: "3rd District, Obour City", ar: "الحي الثالث - مدينة العبور" },
  newNozha: { en: "New Nozha, Cairo", ar: "النزهة الجديدة - القاهرة" },
  maamoura: {
    en: "Maamoura Compound, Alexandria",
    ar: "كمباوند المعمورة - الإسكندرية",
  },
  lagoonSuez: { en: "Lagoon Village, Suez", ar: "قرية لاجون - محافظة السويس" },
  laVista: { en: "La Vista Compound, Cairo", ar: "كمباوند لافيستا - القاهرة" },
  mokattam: { en: "Mokattam, Cairo", ar: "المقطم - محافظة القاهرة" },
  narges: {
    en: "Narges District, New Cairo",
    ar: "حي النرجس - القاهرة الجديدة",
  },
} satisfies Record<string, Localized>;

const STATUS = {
  completed: { en: "Completed", ar: "منتهي" },
  ongoing: { en: "Ongoing", ar: "قيد التنفيذ" },
} satisfies Record<string, Localized>;

export const projects: ProjectItem[] = [
  {
    id: "project-1",
    slug: "fish-farm-foundations-port-said",
    typeKey: "buildings",
    sectionKey: "lines",
    title: {
      en: "Fish Farm Foundations",
      ar: "أساسات مزارع سمكية",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Production Lines / Fish Farming",
      ar: "خطوط إنتاج / استزراع سمكي",
    },
    location: LOCATIONS.portSaid,
    year: both("2024"),
    status: STATUS.completed,
    client: { en: "Ministry of Agriculture", ar: "وزارة الزراعة" },
    area: 2000,
    duration: { en: "8 months", ar: "8 أشهر" },
    images: galleryOf("fish-farm-foundations-port-said", 13),
  },
  {
    id: "project-2",
    slug: "shrimp-fishing-building-port-said",
    typeKey: "buildings",
    sectionKey: "workspaces",
    title: {
      en: "Shrimp Fishing Building Finishing",
      ar: "تشطيب مبنى لصيد جمبري / صيد البحر",
    },
    sector: SECTORS.commercial,
    section: {
      en: "Shared Workspaces / Service & Admin Buildings",
      ar: "مساحات وبيئات عمل مشتركة / مبانٍ خدمية وإدارية",
    },
    location: LOCATIONS.portSaid,
    year: both("2020"),
    status: STATUS.completed,
    client: { en: "Sayad El Bahr", ar: "صياد البحر" },
    area: 630,
    duration: { en: "4 months", ar: "4 أشهر" },
    images: galleryOf("shrimp-fishing-building-port-said", 19),
  },
  {
    id: "project-3",
    slug: "dice-clothing-stores-alexandria",
    typeKey: "interiors",
    sectionKey: "commercial",
    title: {
      en: "Dice Ready-to-Wear Stores",
      ar: "متاجر شركة دايس للملابس الجاهزة",
    },
    sector: SECTORS.commercial,
    section: {
      en: "Retail Fit-Out",
      ar: "تجهيزات تجارية متكاملة / محلات تجارية",
    },
    location: LOCATIONS.alexandria,
    year: both("2020"),
    status: STATUS.completed,
    client: { en: "Dice Ready-to-Wear", ar: "شركة دايس للملابس الجاهزة" },
    area: 470,
    duration: { en: "60 days", ar: "60 يوم" },
    images: galleryOf("dice-clothing-stores-alexandria", 7),
  },
  {
    id: "project-4",
    slug: "healthy-pharmacies-cairo",
    typeKey: "interiors",
    sectionKey: "premium",
    title: {
      en: "Healthy Pharmacies",
      ar: "إنشاء صيدليات هيلثي",
    },
    sector: SECTORS.commercial,
    section: {
      en: "Premium Commercial Finishing / Healthcare",
      ar: "تشطيبات إدارية وتجارية مميزة / قطاع الرعاية الصحية والطبية",
    },
    location: LOCATIONS.cairo,
    year: both("2022"),
    status: STATUS.completed,
    client: { en: "Healthy Pharmacies", ar: "صيدليات هيلثي" },
    area: 250,
    duration: { en: "30 days", ar: "30 يوم" },
    images: galleryOf("healthy-pharmacies-cairo", 7),
  },
  {
    id: "project-5",
    slug: "concrete-fish-farms-north-sinai",
    typeKey: "buildings",
    sectionKey: "lines",
    title: {
      en: "Concrete Fish Farms",
      ar: "إنشاء مزارع سمكية (أحواض خرسانية)",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Production Lines / Intensive Fish Farming",
      ar: "خطوط إنتاج / استزراع سمكي مكثف",
    },
    location: LOCATIONS.northSinai,
    year: both("2025"),
    status: STATUS.ongoing,
    client: { en: "Italian Company", ar: "الشركة الإيطالية" },
    area: 2150,
    duration: { en: "24 months", ar: "سنتان (24 شهراً)" },
    images: galleryOf("concrete-fish-farms-north-sinai", 11),
  },
  {
    id: "project-6",
    slug: "central-labs-new-cairo",
    typeKey: "interiors",
    sectionKey: "laboratories",
    title: {
      en: "Central Labs Finishing",
      ar: "تشطيبات المعامل المركزية لجهاز حماية وتنمية البحيرات والثروة السمكية",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Workshops, Labs & Specialized Laboratories",
      ar: "ورش ومعامل ومختبرات تخصصية",
    },
    location: LOCATIONS.newCairo,
    year: both("2020"),
    status: STATUS.completed,
    client: {
      en: "Fish Wealth Authority (Cabinet)",
      ar: "جهاز الثروة السمكية التابع لمجلس الوزراء",
    },
    area: 400,
    duration: { en: "2 months", ar: "شهرين" },
    images: galleryOf("central-labs-new-cairo", 4),
  },
  {
    id: "project-7",
    slug: "border-guard-buildings-port-said",
    typeKey: "apartments",
    sectionKey: "residentialFinishing",
    title: {
      en: "Border Guard Buildings",
      ar: "إنشاءات وتجهيزات مباني حرس الحدود",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Residential Finishing / Service Buildings",
      ar: "تشطيبات وتجهيزات سكنية متكاملة / مبانٍ خدمية",
    },
    location: LOCATIONS.portSaid,
    year: both("2020"),
    status: STATUS.completed,
    client: { en: "Border Guard", ar: "حرس الحدود" },
    area: 720,
    duration: { en: "14 months", ar: "14 شهراً" },
    images: galleryOf("border-guard-buildings-port-said", 13),
  },
  {
    id: "project-8",
    slug: "apartment-renovation-alashgar-6th-october",
    typeKey: "apartments",
    title: {
      en: "Apartment Renovation & Finishing - Al Ashgar District",
      ar: "ترميم وتشطيب شقة سكنية بحي الأشجار",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Renovation & Fit-Out",
      ar: "تشطيبات وتجديدات معمارية متكاملة",
    },
    location: LOCATIONS.alAshgar,
    year: both("2025"), // PLACEHOLDER: the year was not in your data, replace with the real one
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 220,
    duration: { en: "3 months", ar: "3 أشهر" },
    images: galleryOf("apartment-renovation-alashgar-6th-october", 5),
  },
  {
    id: "project-9",
    slug: "duplex-fit-out-5th-settlement",
    typeKey: "apartments",
    title: {
      en: "Duplex Apartment Finishing - 5th Settlement",
      ar: "تشطيب وتجهيز شقة دوبلكس بالتجمع الخامس",
    },
    sector: SECTORS.residential,
    section: {
      en: "Luxury Duplex Fit-Out & Concealed A/C",
      ar: "تشطيبات فاخرة وتكييف مخفي",
    },
    location: LOCATIONS.fifthSettlement,
    year: both("2022"), // PLACEHOLDER: replace with the real year
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 350,
    duration: { en: "4 months", ar: "4 أشهر" },
    images: galleryOf("duplex-fit-out-5th-settlement", 6),
  },
  {
    id: "project-10",
    slug: "apartment-renovation-maadi-tower",
    typeKey: "apartments",
    title: {
      en: "Apartment Renovation - Residential Tower, Maadi",
      ar: "تجديد وتعديل معماري لشقة ببرج سكني بالمعادي",
    },
    sector: SECTORS.residential,
    section: {
      en: "Interior Renovation & Architectural Leveling",
      ar: "تجديدات داخلية وضبط مناسيب معمارية",
    },
    location: LOCATIONS.maadi,
    year: both("2023"), // PLACEHOLDER: replace with the real year
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 180,
    duration: { en: "2.5 months", ar: "شهران ونصف" },
    images: galleryOf("apartment-renovation-maadi-tower", 6),
  },
  {
    id: "project-11",
    slug: "apartment-upgrade-sheikh-zayed",
    typeKey: "apartments",
    title: {
      en: "Apartment Upgrade & Fit-Out - Sheikh Zayed",
      ar: "ترقية وتجهيز شقة سكنية بالشيخ زايد",
    },
    sector: SECTORS.residential,
    section: {
      en: "Electromechanical Network Development & Wall Moisture Treatment",
      ar: "تطوير شبكات كهروميكانيكية ومعالجة رطوبة الجدران",
    },
    location: LOCATIONS.sheikhZayed,
    year: both("2024"), // PLACEHOLDER: replace with the real year
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 150,
    duration: { en: "2 months", ar: "شهران" },
    images: galleryOf("apartment-upgrade-sheikh-zayed", 6), // PLACEHOLDER: adjust the image count
  },
  {
    id: "project-12",
    slug: "porcelain-flooring-fit-out-heliopolis",
    typeKey: "apartments",
    title: {
      en: "Porcelain Flooring & Decor Fit-Out - Heliopolis",
      ar: "تشطيب أرضيات بورسلين وديكور شقة بمصر الجديدة",
    },
    sector: SECTORS.residential,
    section: {
      en: "Specialty Finishing for Large-Format Porcelain Slabs",
      ar: "تشطيبات تخصصية لألواح البورسلين الضخمة",
    },
    location: LOCATIONS.heliopolis,
    year: both("2024"), // PLACEHOLDER: replace with the real year
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 280,
    duration: { en: "3.5 months", ar: "3 أشهر ونصف" },
    images: galleryOf("porcelain-flooring-fit-out-heliopolis", 8),
  },
  {
    id: "project-13",
    slug: "apartment-structural-repair-nasr-city",
    typeKey: "apartments",
    title: {
      en: "Structural Repair & Apartment Finishing - Nasr City",
      ar: "معالجة إنشائية وتشطيب شقة سكنية بمدينة نصر",
    },
    sector: SECTORS.residential,
    section: {
      en: "Crack Reinforcement & Advanced Architectural Finishes",
      ar: "تدعيم شروخ وتشطيبات معمارية متطورة",
    },
    location: LOCATIONS.nasrCity,
    year: both("2025"), // PLACEHOLDER: replace with the real year
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 160,
    duration: { en: "2 months", ar: "شهران" },
    images: galleryOf("apartment-structural-repair-nasr-city", 5), // TODO: set the real image count
  },
  {
    id: "project-14",
    slug: "apartment-ceiling-window-sealing-shorouk",
    typeKey: "apartments",
    sectionKey: "lines",
    title: {
      en: "Ceiling Leveling & Window Sealing - Al Shorouk",
      ar: "ضبط المناسيب وعزل النوافذ لشقة بالشروق",
    },
    sector: SECTORS.residential,
    section: {
      en: "Suspended Ceilings & Facade Window Sealing",
      ar: "تشطيبات أسقف معلقة وعزل الواجهات الخارجية",
    },
    location: LOCATIONS.shorouk,
    year: both("2025"), // PLACEHOLDER: replace with the real year
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 200,
    duration: { en: "2.5 months", ar: "شهران ونصف" },
    images: galleryOf("apartment-ceiling-window-sealing-shorouk", 6), // TODO: set the real image count
  },
  {
    id: "project-15",
    slug: "prefab-sandwich-panel-house-port-said",
    typeKey: "apartments",
    sectionKey: "residentialFinishing",
    title: {
      en: "Prefabricated Sandwich Panel House - Port Said",
      ar: "إنشاء مبنى سكني سابق التجهيز (ساندوتش بانل) ببورسعيد",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Residential Finishing",
      ar: "تشطيبات سكنية متكاملة",
    },
    location: LOCATIONS.portSaid,
    year: both("2022"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 120,
    duration: { en: "30 days", ar: "30 يوم" },
    images: galleryOf("prefab-sandwich-panel-house-port-said", 11), // TODO: set the real image count
  },
  {
    id: "project-16",
    slug: "super-lux-apartment-fifth-district-obour",
    typeKey: "apartments",
    sectionKey: "residentialFinishing",
    title: {
      en: "Super Lux Apartment Finishing - 5th District, Obour City",
      ar: "تشطيب شقة سكنية سوبر لوكس بالحي الخامس - مدينة العبور",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Residential Finishing",
      ar: "تشطيبات سكنية متكاملة",
    },
    location: LOCATIONS.obour,
    year: both("2025"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 180,
    duration: { en: "3 months", ar: "3 أشهر" },
    images: galleryOf("super-lux-apartment-fifth-district-obour", 13), // TODO: set the real image count
  },
  {
    id: "project-17",
    slug: "ultra-super-lux-apartment-sixth-district-obour",
    typeKey: "apartments",
    sectionKey: "residentialFinishing",
    title: {
      en: "Ultra Super Lux Apartment Finishing - 6th District, Obour City",
      ar: "تشطيب شقة سكنية ألترا سوبر لوكس بالحي السادس - مدينة العبور",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Residential Finishing",
      ar: "تشطيبات سكنية متكاملة",
    },
    location: LOCATIONS.obour6,
    year: both("2024"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 200,
    duration: { en: "3 months", ar: "3 أشهر" },
    images: galleryOf("ultra-super-lux-apartment-sixth-district-obour", 14), // TODO: set the real image count
  },
  {
    id: "project-18",
    slug: "super-lux-garden-apartment-third-district-obour",
    typeKey: "apartments",
    sectionKey: "residentialFinishing",
    title: {
      en: "Super Lux Ground Floor Apartment Finishing with Garden - 3rd District, Obour City",
      ar: "تشطيب شقة سكنية سوبر لوكس أرضي بحديقة بالحي الثالث - مدينة العبور",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Residential Finishing",
      ar: "تشطيبات سكنية متكاملة",
    },
    location: LOCATIONS.obour3,
    year: both("2023"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 220,
    duration: { en: "3.5 months", ar: "3 أشهر ونصف" },
    images: galleryOf("super-lux-garden-apartment-third-district-obour", 8), // TODO: set the real image count
  },
  {
    id: "project-19",
    slug: "super-lux-apartment-new-nozha-cairo",
    typeKey: "apartments",
    sectionKey: "residentialFinishing",
    title: {
      en: "Super Lux Apartment Finishing - New Nozha, Cairo",
      ar: "تشطيب شقة سكنية سوبر لوكس بالنزهة الجديدة - القاهرة",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Residential Finishing",
      ar: "تشطيبات سكنية متكاملة",
    },
    location: LOCATIONS.newNozha,
    year: both("2025"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 190,
    duration: { en: "3 months", ar: "3 أشهر" },
    images: galleryOf("super-lux-apartment-new-nozha-cairo", 12), // TODO: set the real image count
  },
  {
    id: "project-20",
    slug: "residential-building-facades-maamoura-compound-alexandria",
    typeKey: "apartments", // TODO: this is a building facade project, pick the matching type
    sectionKey: "residentialFinishing",
    title: {
      en: "Residential Building Facade Finishing - Maamoura Compound, Alexandria",
      ar: "تشطيب واجهات عمارة سكنية بكمباوند المعمورة - الإسكندرية",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Residential Finishing",
      ar: "تشطيبات سكنية متكاملة",
    },
    location: LOCATIONS.maamoura,
    year: both("2023"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 450,
    duration: { en: "3 months", ar: "3 أشهر" },
    images: galleryOf(
      "residential-building-facades-maamoura-compound-alexandria",
      6,
    ), // TODO: set the real image count
  },
  {
    id: "project-21",
    slug: "landscape-site-works-lagoon-village-suez",
    typeKey: "apartments", // TODO: this is a landscape project, pick the matching type
    sectionKey: "luxuryComplexes", // TODO: use your key for luxury compound design
    title: {
      en: "Landscape and General Site Development - Lagoon Village, Suez",
      ar: "لاندسكيب وتنسيق الموقع العام بقرية لاجون - محافظة السويس",
    },
    sector: SECTORS.residential,
    section: {
      en: "Luxury Compound Design",
      ar: "تصميم مجمعات فاخرة",
    },
    location: LOCATIONS.lagoonSuez,
    year: both("2023"),
    status: STATUS.completed,
    client: {
      en: "Lagoon Village Management / Real Estate Development Division",
      ar: "إدارة قرية لاجون / قطاع التطوير العقاري",
    },
    area: 4500, // TODO: confirm the exact figure
    duration: { en: "4 months", ar: "4 أشهر" },
    images: galleryOf("landscape-site-works-lagoon-village-suez", 6), // TODO: set the real image count
  },
  {
    id: "project-22",
    slug: "landscape-pools-la-vista-compound-cairo",
    typeKey: "apartments", // TODO: this is a landscape and pools project, pick the matching type
    sectionKey: "luxuryComplexes", // TODO: use your key for luxury compound design
    title: {
      en: "Landscape, Site Development and Swimming Pools - La Vista Compound, Cairo",
      ar: "لاندسكيب وتنسيق الموقع العام وحمامات السباحة بكمباوند لافيستا - القاهرة",
    },
    sector: SECTORS.residential,
    section: {
      en: "Luxury Compound Design",
      ar: "تصميم مجمعات فاخرة",
    },
    location: LOCATIONS.laVista,
    year: both("2022"),
    status: STATUS.completed,
    client: {
      en: "La Vista Compound Management / Real Estate Development Division",
      ar: "إدارة كمباوند لافيستا / قطاع التطوير العقاري",
    },
    area: 5000,
    duration: { en: "5 months", ar: "5 أشهر" },
    images: galleryOf("landscape-pools-la-vista-compound-cairo", 11), // TODO: set the real image count
  },
  {
    id: "project-23",
    slug: "smart-lighting-control-apartment-mokattam-cairo",
    typeKey: "apartments",
    sectionKey: "homeSystems", // TODO: use your key for smart home systems integration
    title: {
      en: "Smart Lighting Control System for a Residential Apartment - Mokattam, Cairo",
      ar: "إنشاء وتكامل نظام تحكم ذكي في الإضاءة لشقة سكنية بالمقطم",
    },
    sector: SECTORS.residential,
    section: {
      en: "Smart Home Systems Integration",
      ar: "تكامل أنظمة المنزل الذكي",
    },
    location: LOCATIONS.mokattam,
    year: both("2025"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 185, // TODO: confirm the exact figure
    duration: { en: "2 months", ar: "شهران" },
    images: galleryOf("smart-lighting-control-apartment-mokattam-cairo", 10), // TODO: set the real image count
  },
  {
    id: "project-24",
    slug: "smart-home-villa-narges-new-cairo",
    typeKey: "villas", // TODO: this is a villa, pick the matching type from your list
    sectionKey: "homeSystems", // TODO: use your key for smart home systems integration
    title: {
      en: "Construction, Finishing and Smart Home Integration - Narges Villa, Cairo",
      ar: "إنشاء وتشطيب وتكامل أنظمة المنزل الذكي لفيلا النرجس - القاهرة",
    },
    sector: SECTORS.residential,
    section: {
      en: "Smart Home Systems Integration",
      ar: "تكامل أنظمة المنزل الذكي",
    },
    location: LOCATIONS.narges,
    year: both("2025"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 550,
    duration: { en: "6 months", ar: "6 أشهر" },
    images: galleryOf("smart-home-villa-narges-new-cairo", 15), // TODO: set the real image count
  },
  {
    id: "project-25",
    slug: "villa-construction-finishing-sixth-district-obour",
    typeKey: "villas", // TODO: pick the matching type from your list
    sectionKey: "residentialUnits", // TODO: use your key for custom villas and residential units
    title: {
      en: "Villa Construction and Finishing - 6th District, Obour City",
      ar: "إنشاء وتشطيب فيلا سكنية بالحي السادس - مدينة العبور",
    },
    sector: SECTORS.residential,
    section: {
      en: "Custom Villas and Residential Units",
      ar: "فلل ووحدات سكنية مخصصة",
    },
    location: LOCATIONS.obour6,
    year: both("2023"),
    status: STATUS.completed,
    client: { en: "Private client", ar: "عميل خاص" },
    area: 450, // TODO: confirm the exact figure
    duration: { en: "6 months", ar: "6 أشهر" },
    images: galleryOf("villa-construction-finishing-sixth-district-obour", 10), // TODO: set the real image count
  },
];

export type FilterKey = "sector" | "section" | "location" | "year" | "status";
// export type FilterKey = "sector" | "location" | "year" | "status";

export function sectorIdFromValue(value: string): SectorId | undefined {
  return SECTOR_IDS.find((id) => SECTORS[id].en === value);
}

/**
 * Unique filter options for a field. `value` is always the English string
 * (stable across languages), `label` is shown in the current locale.
 */
// Order the sector dropdown follows the order SECTORS is defined in
const SECTOR_ORDER = Object.values(SECTORS).map((s) => s.en);

export function getFilterOptions(key: FilterKey, locale: Locale) {
  const seen = new Map<string, string>();
  for (const p of projects) {
    const v = p[key];
    if (!seen.has(v.en)) seen.set(v.en, v[locale]);
  }

  const options = Array.from(seen, ([value, label]) => ({ value, label }));

  if (key === "sector") {
    return options.sort(
      (a, b) => SECTOR_ORDER.indexOf(a.value) - SECTOR_ORDER.indexOf(b.value),
    );
  }

  if (key === "year") {
    // newest first (it's currently 2024, 2020, 2022, 2025, which is scrambled too)
    return options.sort((a, b) => Number(b.value) - Number(a.value));
  }

  return options;
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const PROJECT_SLUGS = projects.map((p) => p.slug);

export function isProjectSlug(value: string) {
  return PROJECT_SLUGS.includes(value);
}
