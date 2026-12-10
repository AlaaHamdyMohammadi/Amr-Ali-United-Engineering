import type { Localized } from "./projects";

export const SECTORS = {
  industrial: { en: "Industrial & Logistics", ar: "صناعي ولوجستي" },
  commercial: {
    en: "Commercial & Administrative",
    ar: "إنشاءات تجارية وإدارية",
  },
  residential: { en: "Residential Development", ar: "إنشاءات سكنية" },
} satisfies Record<string, Localized>;

export const LOCATIONS = {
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
  suez: { en: "Suez Governorate", ar: "محافظة السويس" },
  mohandessinGiza: {
    en: "Mohandessin, Giza Governorate",
    ar: "المهندسين - محافظة الجيزة",
  },
  tenthOfRamadan: {
    en: "10th of Ramadan City - Sharqia",
    ar: "العاشر من رمضان - الشرقية",
  },
} satisfies Record<string, Localized>;

export const STATUS = {
  completed: { en: "Completed", ar: "منتهي" },
  ongoing: { en: "Ongoing", ar: "قيد التنفيذ" },
} satisfies Record<string, Localized>;

/** Same text in both languages (years, numbers...) */
export const both = (v: string): Localized => ({ en: v, ar: v });

/**
 * Builds the image paths for a project from the public folder:
 *   public/projects/<slug>/1.jpg, 2.jpg ... <count>.jpg
 */
export function galleryOf(slug: string, count: number, ext = "jpg"): string[] {
  return Array.from(
    { length: count },
    (_, i) => `/projects/${slug}/${i + 1}.${ext}`,
  );
}
