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
  giza: { en: "Giza Governorate", ar: "محافظة الجيزة" },
  october6: {
    en: "6th of October City, Cairo Governorate",
    ar: "مدينة السادس من أكتوبر - محافظة القاهرة",
  },
  firstSettlement: {
    en: "First Settlement, New Cairo",
    ar: "التجمع الأول - القاهرة الجديدة - محافظة القاهرة",
  },
  nozhaStreet: {
    en: "Nozha Street, Cairo Governorate",
    ar: "شارع النزهة - محافظة القاهرة",
  },
  abuQirAlexandria: {
    en: "Abu Qir Street, Alexandria",
    ar: "شارع أبو قير - محافظة الإسكندرية",
  },
  saadZaghloulAlexandria: {
    en: "Saad Zaghloul Street, Alexandria",
    ar: "شارع سعد زغلول - محافظة الإسكندرية",
  },
  heliopolisCairo: {
    en: "Heliopolis, Cairo Governorate",
    ar: "مصر الجديدة - محافظة القاهرة",
  },
  lagittaAlexandria: {
    en: "Al Lagitta Street, Alexandria",
    ar: "شارع اللاجتيه - محافظة الإسكندرية",
  },
  wahatRoadOctober6: {
    en: "Wahat Road, 6th of October City, Giza Governorate",
    ar: "طريق الواحات - مدينة السادس من أكتوبر - محافظة الجيزة",
  },
  oldKatameya: {
    en: "Old Katameya, Cairo Governorate",
    ar: "القطامية القديمة - محافظة القاهرة",
  },
  mohandessinGiza: {
    en: "Mohandessin, Giza Governorate",
    ar: "المهندسين - محافظة الجيزة",
  },
  suez: { en: "Suez Governorate", ar: "محافظة السويس" },
  tenthOfRamadan: {
    en: "10th of Ramadan City - Sharqia",
    ar: "العاشر من رمضان - الشرقية",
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
    sectionKey: "infrastructure",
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
    sectionKey: "offices",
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
    sectionKey: "workspaces",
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
    sectionKey: "commercial",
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
    sectionKey: "workspaces",
    title: {
      en: "Border Guard Buildings",
      ar: "إنشاءات وتجهيزات مباني حرس الحدود",
    },
    sector: SECTORS.commercial,
    section: {
      en: "Integrated Residential Finishing / Service Buildings",
      ar: "تشطيبات سكنية متكاملة",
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
    typeKey: "interiors",
    sectionKey: "residentialFinishing",
    title: {
      en: "Apartment Renovation & Finishing - Al Ashgar District",
      ar: "ترميم وتشطيب شقة سكنية بحي الأشجار",
    },
    sector: SECTORS.residential,
    section: {
      en: "Integrated Renovation & Fit-Out",
      ar: "تشطيبات سكنية متكاملة",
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
    sectionKey: "residentialUnits",
    title: {
      en: "Duplex Apartment Finishing - 5th Settlement",
      ar: "تشطيب وتجهيز شقة دوبلكس بالتجمع الخامس",
    },
    sector: SECTORS.residential,
    section: {
      en: "Luxury Duplex Fit-Out & Concealed A/C",
      ar: "فلل ووحدات سكنية مخصصة",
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
    sectionKey: "residentialFinishing",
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
    sectionKey: "homeSystems",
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
    sectionKey: "residentialFinishing",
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
    sectionKey: "residentialUnits",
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
    sectionKey: "luxuryComplexes",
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
  {
    id: "project-26",
    slug: "health-units-complex-structure-giza",
    typeKey: "interiors", // TODO: pick the matching type from your list
    sectionKey: "offices", // TODO: use your key for offices and administrative headquarters
    title: {
      en: "Building Construction for a Health Units Complex - Giza Governorate",
      ar: "إنشاءات مباني لمجمع وحدات صحية بمحافظة الجيزة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Offices and Administrative Headquarters",
      ar: "مكاتب ومقرات ادارية",
    },
    location: LOCATIONS.giza,
    year: both("2019"),
    status: STATUS.completed,
    client: {
      en: "Property owner / Private sector",
      ar: "جهة مالكة / قطاع خاص",
    },
    area: 1200, // TODO: confirm the exact figure
    duration: { en: "8 months", ar: "8 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf("health-units-complex-structure-giza", 17), // TODO: set the real image count
  },
  {
    id: "project-27",
    slug: "medical-research-complex-nozha-city-center-new-cairo",
    typeKey: "interiors", // TODO: pick the matching type from your list
    sectionKey: "offices", // TODO: use the same key as project 26
    title: {
      en: "Construction and Finishing of the Medical Research Complex (Nozha City Center) - New Cairo",
      ar: "إنشاء وتشطيب مجمع البحوث الطبية (Nozha City Center) بالقاهرة الجديدة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Offices and Administrative Headquarters",
      ar: "مكاتب ومقرات ادارية",
    },
    location: LOCATIONS.newCairo,
    year: both("2019"),
    status: STATUS.completed,
    client: {
      en: "Private sector / Investment entity",
      ar: "قطاع خاص / جهة استثمارية",
    },
    area: 2400, // TODO: confirm the exact figure
    duration: { en: "12 months", ar: "12 شهر" }, // TODO: confirm the actual duration
    images: galleryOf(
      "medical-research-complex-nozha-city-center-new-cairo",
      14,
    ), // TODO: set the real image count
  },
  {
    id: "project-28",
    slug: "admin-rooms-farouk-mall-cairo",
    typeKey: "interiors", // TODO: pick the matching type from your list
    sectionKey: "offices", // TODO: use the same key as projects 26 and 27
    title: {
      en: "Building Works for Administrative Rooms in the Farouk Commercial Mall Hall - Cairo Governorate",
      ar: "إنشاءات مباني لغرف إدارية بصالة مول الفاروق التجاري بمحافظة القاهرة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Offices and Administrative Headquarters",
      ar: "مكاتب ومقرات ادارية",
    },
    location: LOCATIONS.cairo,
    year: both("2023"),
    status: STATUS.completed,
    client: {
      en: "Farouk Commercial Mall Management / Commercial sector",
      ar: "إدارة مول الفاروق التجاري / قطاع تجاري",
    },
    area: 450, // TODO: confirm the exact figure
    duration: { en: "4 months", ar: "4 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf("admin-rooms-farouk-mall-cairo", 7), // TODO: set the real image count
  },
  {
    id: "project-29",
    slug: "facades-al-tawheed-building-port-said",
    typeKey: "interiors", // TODO: pick the matching type from your list
    sectionKey: "offices", // TODO: use the same key as projects 26 to 28
    title: {
      en: "Facades of the Al Tawheed General Trading Building - Port Said Governorate",
      ar: "واجهات مبنى التوحيد للتجارة العامة بمحافظة بورسعيد",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Offices and Administrative Headquarters",
      ar: "مكاتب ومقرات ادارية",
    },
    location: LOCATIONS.portSaid,
    year: both("2020"),
    status: STATUS.completed,
    client: {
      en: "Al Tawheed General Trading Company / Commercial sector",
      ar: "شركة التوحيد للتجارة العامة / قطاع تجاري",
    },
    area: 1100, // TODO: confirm the exact figure
    duration: { en: "5 months", ar: "5 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf("facades-al-tawheed-building-port-said", 4), // TODO: set the real image count
  },
  {
    id: "project-30",
    slug: "gplaza-food-hub-6th-of-october",
    typeKey: "interiors", // TODO: pick the matching type from your list
    sectionKey: "offices", // TODO: use the same key as projects 26 to 29
    title: {
      en: "Construction of the GPlaza Food Hub Commercial and Restaurant Complex - 6th of October City",
      ar: "إنشاء مجمع تجاري ومطاعم جي بلازا (GPlaza Food Hub) بمدينة السادس من أكتوبر",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Offices and Administrative Headquarters",
      ar: "مكاتب ومقرات ادارية",
    },
    location: LOCATIONS.october6,
    year: both("2022"),
    status: STATUS.completed,
    client: {
      en: "Real Estate Development Division / GPlaza Management",
      ar: "قطاع التطوير العقاري / إدارة جي بلازا (GPlaza)",
    },
    area: 4200, // TODO: confirm the exact figure
    duration: { en: "14 months", ar: "14 شهر" }, // TODO: confirm the actual duration
    images: galleryOf("gplaza-food-hub-6th-of-october", 7), // TODO: set the real image count
  },
  {
    id: "project-31",
    slug: "facades-egypt-real-estate-admin-buildings-cairo",
    typeKey: "interiors", // TODO: use the same type key as projects 26 to 30
    sectionKey: "premium", // TODO: new section, use your key for premium administrative finishing
    title: {
      en: "Facade Finishing for Administrative Buildings of Egypt Real Estate Company - Cairo Governorate",
      ar: "تشطيب واجهات مباني إدارية لشركة عقارات مصر بمحافظة القاهرة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Premium Administrative Finishing",
      ar: "تشطيبات ادارية مميزة",
    },
    location: LOCATIONS.cairo,
    year: both("2022"),
    status: STATUS.completed,
    client: {
      en: "Egypt Real Estate Company / Real estate development sector",
      ar: "شركة عقارات مصر / قطاع التطوير العقاري",
    },
    area: 1800, // TODO: confirm the exact figure
    duration: { en: "6 months", ar: "6 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf("facades-egypt-real-estate-admin-buildings-cairo", 4), // TODO: set the real image count
  },
  {
    id: "project-32",
    slug: "facades-interiors-general-admin-complex-nasr-city",
    typeKey: "interiors", // TODO: use the same type key as projects 26 to 30
    sectionKey: "premium", // TODO: same key as project 31
    title: {
      en: "Facades and Interior Finishing for the General Administrative Complex - Nasr City",
      ar: "واجهات وتشطيبات داخلية للمجمع الإداري العام بمدينة نصر",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Premium Administrative Finishing",
      ar: "تشطيبات ادارية مميزة",
    },
    location: LOCATIONS.nasrCity,
    year: both("2019"),
    status: STATUS.completed,
    client: {
      en: "Administrative sector / Property owner",
      ar: "قطاع إداري / جهة مالكة",
    },
    area: 6500, // TODO: confirm the exact figure
    duration: { en: "14 months", ar: "14 شهر" }, // TODO: confirm the actual duration
    images: galleryOf("facades-interiors-general-admin-complex-nasr-city", 6), // TODO: set the real image count
  },
  {
    id: "project-33",
    slug: "facades-finishing-german-university-first-settlement",
    typeKey: "interiors", // TODO: use the same type key as projects 26 to 30
    sectionKey: "premium", // TODO: same key as projects 31 and 32
    title: {
      en: "Facades and Finishing for the German University - First Settlement",
      ar: "واجهات وتشطيبات الجامعة الألمانية بالتجمع الأول",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Premium Administrative Finishing",
      ar: "تشطيبات ادارية مميزة",
    },
    location: LOCATIONS.firstSettlement,
    year: both("2023"),
    status: STATUS.completed,
    client: {
      en: "German University / Education sector",
      ar: "الجامعة الألمانية / قطاع تعليمي",
    },
    area: 5500, // TODO: confirm the exact figure
    duration: { en: "12 months", ar: "12 شهر" }, // TODO: confirm the actual duration
    images: galleryOf(
      "facades-finishing-german-university-first-settlement",
      23,
    ), // TODO: set the real image count
  },
  {
    id: "project-34",
    slug: "healthy-pharmacy-facade-renovation-nozha-street-cairo",
    typeKey: "interiors", // TODO: this is a pharmacy storefront, pick the matching type
    sectionKey: "commercial", // TODO: new section, use your key for integrated commercial fit-out
    title: {
      en: "Renovation and Fit-out of Healthy Pharmacies (Nozha Street Branch) - Cairo Governorate",
      ar: "تجديد وتجهيز صيدليات هيلثي (فرع شارع النزهة) بمحافظة القاهرة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Integrated Commercial Fit-out",
      ar: "تجهيزات تجارية متكاملة",
    },
    location: LOCATIONS.nozhaStreet,
    year: both("2024"),
    status: STATUS.completed,
    client: {
      en: "Healthy Pharmacies chain / Commercial and medical sector",
      ar: "سلسلة صيدليات هيلثي / قطاع تجاري وطبي",
    },
    area: 180, // TODO: confirm the exact figure
    duration: { en: "2 months", ar: "شهران" }, // TODO: confirm the actual duration
    images: galleryOf(
      "healthy-pharmacy-facade-renovation-nozha-street-cairo",
      29,
    ), // TODO: set the real image count
  },
  {
    id: "project-35",
    slug: "dice-underwear-facade-abu-qir-alexandria",
    typeKey: "interiors", // TODO: this is a pharmacy storefront, pick the matching type
    sectionKey: "commercial", // TODO: same key as project 34
    title: {
      en: "Facade Renovation and Fit-out for DICE Underwear Ready-Made Clothing Company - Abu Qir Branch, Alexandria",
      ar: "تجديد وتجهيز واجهة شركة دايس للملابس الجاهزة (DICE Underwear) فرع أبو قير بمحافظة الإسكندرية",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Integrated Commercial Fit-out",
      ar: "تجهيزات تجارية متكاملة",
    },
    location: LOCATIONS.abuQirAlexandria,
    year: both("2023"),
    status: STATUS.completed,
    client: {
      en: "DICE Ready-Made Clothing Company / Retail commercial sector",
      ar: "شركة دايس للملابس الجاهزة / قطاع التجزئة التجاري",
    },
    area: 120, // TODO: confirm the exact figure
    duration: { en: "1 month", ar: "شهر واحد" }, // TODO: confirm the actual duration
    images: galleryOf("dice-underwear-facade-abu-qir-alexandria", 3), // TODO: set the real image count
  },
  {
    id: "project-36",
    slug: "dice-underwear-facade-interiors-saad-zaghloul-alexandria",
    typeKey: "interiors", // TODO: this is a pharmacy storefront, pick the matching type
    sectionKey: "commercial", // TODO: same key as projects 34 and 35
    title: {
      en: "Facade Renovation and Interior Finishing for DICE Underwear Ready-Made Clothing Company - Saad Zaghloul Street Branch, Alexandria",
      ar: "تجديد وتجهيز واجهة وتشطيبات شركة دايس للملابس الجاهزة (DICE Underwear) فرع شارع سعد زغلول بمحافظة الإسكندرية",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Integrated Commercial Fit-out",
      ar: "تجهيزات تجارية متكاملة",
    },
    location: LOCATIONS.saadZaghloulAlexandria,
    year: both("2025"),
    status: STATUS.completed,
    client: {
      en: "DICE Ready-Made Clothing Company / Retail commercial sector",
      ar: "شركة دايس للملابس الجاهزة / قطاع التجزئة التجاري",
    },
    area: 160, // TODO: confirm the exact figure
    duration: { en: "2 months", ar: "شهران" }, // TODO: confirm the actual duration
    images: galleryOf(
      "dice-underwear-facade-interiors-saad-zaghloul-alexandria",
      8,
    ), // TODO: set the real image count
  },
  {
    id: "project-37",
    slug: "dice-underwear-facade-interiors-heliopolis-cairo",
    typeKey: "interiors", // TODO: this is a pharmacy storefront, pick the matching type
    sectionKey: "commercial", // TODO: same key as projects 34 to 36
    title: {
      en: "Facade Renovation and Interior Finishing for DICE Underwear Ready-Made Clothing Company - Heliopolis Branch, Cairo",
      ar: "تجديد وتجهيز واجهة وتشطيبات شركة دايس للملابس الجاهزة (DICE Underwear) فرع مصر الجديدة بمحافظة القاهرة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Integrated Commercial Fit-out",
      ar: "تجهيزات تجارية متكاملة",
    },
    location: LOCATIONS.heliopolisCairo,
    year: both("2024"),
    status: STATUS.completed,
    client: {
      en: "DICE Ready-Made Clothing Company / Retail commercial sector",
      ar: "شركة دايس للملابس الجاهزة / قطاع التجزئة التجاري",
    },
    area: 140, // TODO: confirm the exact figure
    duration: { en: "1.5 months", ar: "شهر ونصف" }, // TODO: confirm the actual duration
    images: galleryOf("dice-underwear-facade-interiors-heliopolis-cairo", 5), // TODO: set the real image count
  },
  {
    id: "project-38",
    slug: "dice-underwear-facade-interiors-lagitta-street-alexandria",
    typeKey: "interiors", // TODO: this is a pharmacy storefront, pick the matching type
    sectionKey: "commercial", // TODO: same key as projects 34 to 37
    title: {
      en: "Facade Renovation and Interior Finishing for DICE Underwear Ready-Made Clothing Company - Al Lagitta Street Branch, Alexandria",
      ar: "تجديد وتجهيز واجهة وتشطيبات شركة دايس للملابس الجاهزة (DICE Underwear) فرع شارع اللاجتيه بمحافظة الإسكندرية",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Integrated Commercial Fit-out",
      ar: "تجهيزات تجارية متكاملة",
    },
    location: LOCATIONS.lagittaAlexandria,
    year: both("2022"),
    status: STATUS.completed,
    client: {
      en: "DICE Ready-Made Clothing Company / Retail commercial sector",
      ar: "شركة دايس للملابس الجاهزة / قطاع التجزئة التجاري",
    },
    area: 150, // TODO: confirm the exact figure
    duration: { en: "1.5 months", ar: "شهر ونصف" }, // TODO: confirm the actual duration
    images: galleryOf(
      "dice-underwear-facade-interiors-lagitta-street-alexandria",
      10,
    ), // TODO: set the real image count
  },
  {
    id: "project-39",
    slug: "healthy-pharmacy-matar-branch-cairo",
    typeKey: "interiors", // TODO: this is a pharmacy storefront, pick the matching type
    sectionKey: "commercial", // TODO: same key as projects 34 to 38
    title: {
      en: "Healthy Pharmacies - Matar Branch, Cairo Governorate",
      ar: "صيدليات هيلثي فرع مطر بمحافظة القاهرة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Integrated Commercial Fit-out",
      ar: "تجهيزات تجارية متكاملة",
    },
    location: LOCATIONS.cairo,
    year: both("2024"),
    status: STATUS.completed,
    client: {
      en: "Healthy Pharmacies chain (HEALTHY INTERNATIONAL PHARMACY - HIP) / Matar Pharmacy",
      ar: "سلسلة صيدليات هيلثي (HEALTHY INTERNATIONAL PHARMACY - HIP) / صيدلية مطر",
    },
    area: 220, // TODO: confirm the exact figure
    duration: { en: "2.5 months", ar: "شهران ونصف" }, // TODO: confirm the actual duration
    images: galleryOf("healthy-pharmacy-matar-branch-cairo", 9), // TODO: set the real image count
  },
  {
    id: "project-40",
    slug: "shared-workspace-building-wahat-road-6th-of-october",
    typeKey: "interiors", // TODO: same type key as the other commercial projects
    sectionKey: "workspaces", // TODO: new section, use your key for shared workspaces
    title: {
      en: "Administrative and Commercial Building (Shared Workspaces) - Wahat Road, 6th of October City",
      ar: "مبنى إداري وتجاري (بيئات عمل مشتركة) بطريق الواحات - مدينة السادس من أكتوبر",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Shared Workspaces",
      ar: "بيئات عمل مشتركة",
    },
    location: LOCATIONS.wahatRoadOctober6,
    year: both("2010"),
    status: STATUS.completed,
    client: {
      en: "Administrative and commercial sector / Shared workspaces",
      ar: "قطاع إداري وتجاري / بيئات عمل مشتركة",
    },
    area: 1200, // TODO: confirm the exact figure
    duration: { en: "10 months", ar: "10 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf(
      "shared-workspace-building-wahat-road-6th-of-october",
      12,
    ), // TODO: set the real image count
  },
  {
    id: "project-41",
    slug: "electronic-components-manufacturing-building-helwan-equipment-giza",
    typeKey: "interiors", // TODO: same type key as the other commercial projects
    sectionKey: "workspaces", // TODO: same key as project 40
    title: {
      en: "Electronic Components Manufacturing Building for Helwan Equipment Company - Giza Governorate",
      ar: "مبنى تصنيع المكونات الإلكترونية بشركة حلوان للمعدات بمحافظة الجيزة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Shared Workspaces",
      ar: "بيئات عمل مشتركة",
    },
    location: LOCATIONS.giza,
    year: both("2014"),
    status: STATUS.completed,
    client: {
      en: "Helwan Equipment Company / Electronic components manufacturing sector",
      ar: "شركة حلوان للمعدات / قطاع تصنيع المكونات الإلكترونية",
    },
    area: 1800, // TODO: confirm the exact figure
    duration: { en: "8 months", ar: "8 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf(
      "electronic-components-manufacturing-building-helwan-equipment-giza",
      12,
    ), // TODO: set the real image count
  },
  {
    id: "project-42",
    slug: "facades-old-katameya-mall-cairo",
    typeKey: "interiors", // TODO: same type key as the other commercial projects
    sectionKey: "workspaces", // TODO: same key as projects 40 and 41
    title: {
      en: "Facades of the Old Katameya Mall - Cairo Governorate",
      ar: "واجهات مول القطامية القديمة بمحافظة القاهرة",
    },
    sector: SECTORS.commercial, // TODO: check the key in shared.ts
    section: {
      en: "Shared Workspaces",
      ar: "بيئات عمل مشتركة",
    },
    location: LOCATIONS.oldKatameya,
    year: both("2015"),
    status: STATUS.completed,
    client: {
      en: "Commercial and administrative mall project / Commercial development sector",
      ar: "مشروع مول تجاري وإداري / قطاع التطوير التجاري",
    },
    area: 4500, // TODO: confirm the exact figure
    duration: { en: "12 months", ar: "12 شهراً" }, // TODO: confirm the actual duration
    images: galleryOf("facades-old-katameya-mall-cairo", 10), // TODO: set the real image count
  },
  {
    id: "project-43",
    slug: "facades-marine-fishing-workshops-suez",
    typeKey: "interiors", // TODO: new type, pick the matching type from your list
    sectionKey: "laboratories", // TODO: new section, use your key for workshops and laboratories
    title: {
      en: "Facade Finishing for the Marine Fishing Workshops - Suez Governorate",
      ar: "تشطيب واجهات معامل الصيد البحري بمحافظة السويس",
    },
    sector: SECTORS.industrial, // TODO: new sector, check the key in shared.ts
    section: {
      en: "Workshops and Laboratories",
      ar: "ورش معامل",
    },
    location: LOCATIONS.suez,
    year: both("2019"),
    status: STATUS.completed,
    client: {
      en: "Marine fishing sector / Marine fishing workshops and laboratories",
      ar: "قطاع الصيد البحري / معامل وورش الصيد البحري",
    },
    area: 850, // TODO: confirm the exact figure
    duration: { en: "5 months", ar: "5 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf("facades-marine-fishing-workshops-suez", 14), // TODO: set the real image count
  },
  {
    id: "project-44",
    slug: "pharmacy-faculty-building-german-university-new-cairo",
    typeKey: "interiors", // TODO: new type, pick the matching type from your list
    sectionKey: "laboratories", // TODO: same key as project 43
    title: {
      en: "Faculty of Pharmacy Building at the German University - New Cairo, Cairo Governorate",
      ar: "مبنى كلية الصيدلة بالجامعة الألمانية - القاهرة الجديدة بمحافظة القاهرة",
    },
    sector: SECTORS.industrial, // TODO: same key as project 43
    section: {
      en: "Workshops and Laboratories",
      ar: "ورش معامل",
    },
    location: LOCATIONS.newCairo,
    year: both("2023"),
    status: STATUS.completed,
    client: {
      en: "German University in Cairo (GUC) / Faculty of Pharmacy",
      ar: "الجامعة الألمانية بالقاهرة (GUC) / كلية الصيدلة",
    },
    area: 2400, // TODO: confirm the exact figure
    duration: { en: "9 months", ar: "9 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf(
      "pharmacy-faculty-building-german-university-new-cairo",
      17,
    ), // TODO: set the real image count
  },
  {
    id: "project-45",
    slug: "healthy-pharmacy-heliopolis-cairo",
    typeKey: "interiors", // TODO: new type, pick the matching type from your list
    sectionKey: "laboratories", // TODO: same key as projects 43 and 44
    title: {
      en: "Healthy Pharmacies - Heliopolis Branch, Cairo Governorate",
      ar: "صيدليات هيلثي بمصر الجديدة بمحافظة القاهرة",
    },
    sector: SECTORS.industrial, // TODO: same key as projects 43 and 44, see the note below
    section: {
      en: "Workshops and Laboratories",
      ar: "ورش معامل",
    },
    location: LOCATIONS.heliopolisCairo,
    year: both("2024"),
    status: STATUS.completed,
    client: {
      en: "Healthy Pharmacies chain (HEALTHY INTERNATIONAL PHARMACY - HIP)",
      ar: "سلسلة صيدليات هيلثي (HEALTHY INTERNATIONAL PHARMACY - HIP)",
    },
    area: 180, // TODO: confirm the exact figure
    duration: { en: "2 months", ar: "شهران" }, // TODO: confirm the actual duration
    images: galleryOf("healthy-pharmacy-heliopolis-cairo", 5), // TODO: set the real image count
  },
  {
    id: "project-46",
    slug: "healthy-pharmacy-mohandessin-giza",
    typeKey: "interiors", // TODO: new type, pick the matching type from your list
    sectionKey: "laboratories", // TODO: same key as projects 43 to 45
    title: {
      en: "Healthy Pharmacies - Mohandessin Branch, Giza Governorate",
      ar: "صيدليات هيلثي بالمهندسين بمحافظة الجيزة",
    },
    sector: SECTORS.industrial, // TODO: same key as projects 43 to 45, see the note below
    section: {
      en: "Workshops and Laboratories",
      ar: "ورش معامل",
    },
    location: LOCATIONS.mohandessinGiza,
    year: both("2020"),
    status: STATUS.completed,
    client: {
      en: "Healthy Pharmacies chain (HEALTHY INTERNATIONAL PHARMACY - HIP)",
      ar: "سلسلة صيدليات هيلثي (HEALTHY INTERNATIONAL PHARMACY - HIP)",
    },
    area: 200, // TODO: confirm the exact figure
    duration: { en: "2 months", ar: "شهران" }, // TODO: confirm the actual duration
    images: galleryOf("healthy-pharmacy-mohandessin-giza", 5), // TODO: set the real image count
  },
  {
    id: "project-47",
    slug: "aquaculture-farm-foundations-groundworks-port-said-2024",
    typeKey: "interiors", // TODO: new type, pick the matching type from your list
    sectionKey: "factories", // TODO: new section, use your key for factories
    title: {
      en: "Fish Farm Foundations - Port Said Governorate",
      ar: "أساسات مزرعة سمكية بمحافظة بورسعيد",
    },
    sector: SECTORS.industrial, // TODO: same key as projects 43 to 46
    section: {
      en: "Factories",
      ar: "مصانع",
    },
    location: LOCATIONS.portSaid,
    year: both("2024"),
    status: STATUS.ongoing, // TODO: check that STATUS has this value
    client: {
      en: "Fish farm project / Fish production and processing sector",
      ar: "مشروع مزرعة سمكية / قطاع الإنتاج والتصنيع السمكي",
    },
    area: 1200, // TODO: confirm the exact figure
    duration: { en: "6 months", ar: "6 أشهر" }, // TODO: confirm the actual duration
    images: galleryOf(
      "aquaculture-farm-foundations-groundworks-port-said-2024",
      5,
    ), // TODO: set the real image count
  },
  {
    id: "project-48",
    slug: "alfarouqia-factory-warehouse-hangar-tenth-of-ramadan",
    typeKey: "buildings",
    sectionKey: "factories",
    title: {
      en: "Al Farouqia Factory & Warehouse Hangar - 10th of Ramadan",
      ar: "هنجر مصنع ومستودع الفاروقية بالعاشر من رمضان",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Factories",
      ar: "مصانع",
    },
    location: LOCATIONS.tenthOfRamadan,
    year: both("2024"),
    status: STATUS.ongoing,
    client: {
      en: "Al Farouqia Factory & Warehouse (Industrial Production & Storage)",
      ar: "مصنع ومستودع الفاروقية / قطاع الإنتاج والتخزين الصناعي",
    },
    area: 3500,
    duration: { en: "10 months", ar: "10 أشهر" },
    images: galleryOf(
      "alfarouqia-factory-warehouse-hangar-tenth-of-ramadan",
      9,
    ), // TODO: set the real image count
  },
  {
    id: "project-49",
    slug: "marine-industries-metal-building-port-said",
    typeKey: "buildings",
    sectionKey: "factories",
    title: {
      en: "Marine Industries Metal Building - Port Said",
      ar: "إنشاء مبنى إنشاءات معدنية للصناعات البحرية ببورسعيد",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Factories",
      ar: "مصانع",
    },
    location: LOCATIONS.portSaid,
    year: both("2022"),
    status: STATUS.completed,
    client: {
      en: "Marine Industries Sector / Marine Facilities, Port Said",
      ar: "قطاع الصناعات البحرية / المنشآت البحرية ببورسعيد",
    },
    area: 650,
    duration: { en: "5 months", ar: "5 أشهر" },
    images: galleryOf("marine-industries-metal-building-port-said", 32), // TODO: set the real image count
  },
  {
    id: "project-50",
    slug: "electronics-factory-facades-first-settlement-cairo",
    typeKey: "buildings",
    sectionKey: "lines",
    title: {
      en: "Electronics Factory Facades - First Settlement, Cairo",
      ar: "تنفيذ وتطوير واجهات مصنع الإلكترونيات بالمنطقة الصناعية بالتجمع الأول",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Production Lines",
      ar: "خطوط إنتاج",
    },
    location: LOCATIONS.newCairo,
    year: both("2023"),
    status: STATUS.completed,
    client: {
      en: "Electronics Factory / Electronic Industries and Production Lines Sector",
      ar: "مصنع الإلكترونيات / قطاع الصناعات الإلكترونية وخطوط الإنتاج",
    },
    area: 2800,
    duration: { en: "7 months", ar: "7 أشهر" },
    images: galleryOf("electronics-factory-facades-first-settlement-cairo", 5), // TODO: set the real image count
  },
  {
    id: "project-51",
    slug: "marine-fishing-building-port-said",
    typeKey: "buildings",
    sectionKey: "lines",
    title: {
      en: "Marine Fishing Building - Port Said",
      ar: "إنشاء مبنى الصيد البحري بمحافظة بورسعيد",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Production Lines",
      ar: "خطوط إنتاج",
    },
    location: LOCATIONS.portSaid,
    year: both("2023"),
    status: STATUS.completed,
    client: {
      en: "Marine Fishing Sector / Marine Facilities and Ports, Port Said",
      ar: "قطاع الصيد البحري / المنشآت والمرافئ البحرية ببورسعيد",
    },
    area: 450,
    duration: { en: "4 months", ar: "4 أشهر" },
    images: galleryOf("marine-fishing-building-port-said", 21), // TODO: set the real image count
  },
  {
    id: "project-52",
    slug: "future-building-metal-facade-foundations-new-cairo",
    typeKey: "buildings",
    sectionKey: "infrastructure",
    title: {
      en: "Future Building Metal Facade Foundations - New Cairo",
      ar: "تنفيذ الأساسات المعدنية لواجهات مبنى المستقبل بالقاهرة الجديدة",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Logistics Infrastructure",
      ar: "بنية تحتية لوجستية",
    },
    location: LOCATIONS.newCairo,
    year: both("2020"),
    status: STATUS.completed,
    client: {
      en: "Future Building / Logistics Facilities and Infrastructure Sector, New Cairo",
      ar: "مبنى المستقبل / قطاع المنشآت والبنية التحتية اللوجستية بالقاهرة الجديدة",
    },
    area: 4200,
    duration: { en: "9 months", ar: "9 أشهر" },
    images: galleryOf("future-building-metal-facade-foundations-new-cairo", 5), // TODO: set the real image count
  },
  {
    id: "project-53",
    slug: "fish-wealth-building-facades-fifth-settlement-cairo",
    typeKey: "buildings",
    sectionKey: "infrastructure",
    title: {
      en: "Fish Wealth Building Facade Development – Fifth Settlement",
      ar: "تطوير واجهات مبنى الثروة السمكية – التجمع الخامس",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Logistics Infrastructure",
      ar: "بنية تحتية لوجستية",
    },
    location: LOCATIONS.newCairo,
    year: both("2022"),
    status: STATUS.completed,
    client: {
      en: "Lake Protection and Development Authority – Government and Logistics Facilities Sector",
      ar: "جهاز حماية وتنمية البحيرات والثروة السمكية – قطاع المنشآت الحكومية واللوجستية",
    },
    area: 3200,
    duration: {
      en: "6 months",
      ar: "6 أشهر",
    },
    images: galleryOf("fish-wealth-building-facades-fifth-settlement-cairo", 4),
  },
  {
    id: "project-54",
    slug: "german-school-fence-concrete-foundations-cairo",
    typeKey: "buildings",
    sectionKey: "infrastructure",
    title: {
      en: "German School Fence Foundations and Concrete Works – Cairo",
      ar: "أساسات وخرسانات سور المدرسة الألمانية – القاهرة",
    },
    sector: SECTORS.industrial,
    section: {
      en: "Logistics Infrastructure",
      ar: "بنية تحتية لوجستية",
    },
    location: LOCATIONS.cairo,
    year: both("2023"),
    status: STATUS.completed,
    client: {
      en: "German School – Educational Facilities and Infrastructure Sector, Cairo",
      ar: "المدرسة الألمانية – قطاع المنشآت التعليمية والبنية التحتية بالقاهرة",
    },
    area: 2400,
    duration: {
      en: "7 months",
      ar: "7 أشهر",
    },
    images: galleryOf("german-school-fence-concrete-foundations-cairo", 10),
  },
];

export type FilterKey = "sector" | "section" | "location" | "year" | "status";
// export type FilterKey = "sector" | "location" | "year" | "status";

export type FilterScope = { sector?: string; section?: string };

export function sectorIdFromValue(value: string): SectorId | undefined {
  return SECTOR_IDS.find((id) => SECTORS[id].en === value);
}

// Order the sector dropdown follows the order SECTORS is defined in
const SECTOR_ORDER = Object.values(SECTORS).map((s) => s.en);

/**
 * Unique filter options for a field. `value` is always the English string
 * (stable across languages), `label` is shown in the current locale.
 * `scope` narrows the projects the options come from, so e.g. only the
 * locations/years that exist inside the chosen sector/section are listed.
 */
export function getFilterOptions(
  key: FilterKey,
  locale: Locale,
  scope: FilterScope = {},
) {
  const seen = new Map<string, string>();
  for (const p of projects) {
    if (scope.sector && p.sector.en !== scope.sector) continue;
    if (scope.section && p.sectionKey !== scope.section) continue;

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
    // newest first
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
