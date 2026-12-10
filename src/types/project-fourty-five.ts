import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "healthy-pharmacy-heliopolis-cairo";

export const healthyPharmacyHeliopolisCairo: ProjectItem = {
  id: "project-45", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Healthy Pharmacies - Heliopolis Branch, Cairo Governorate",
    ar: "صيدليات هيلثي بمصر الجديدة بمحافظة القاهرة",
  },
  sector: SECTORS.industrial, // TODO: the source files this under industrial and logistics, same key as projects 43 and 44. Check it, see the note
  section: {
    en: "Workshops and Laboratories",
    ar: "ورش معامل",
  },
  location: LOCATIONS.heliopolisCairo, // same key as project 37
  year: both("2024"),
  status: STATUS.completed,
  client: {
    en: "Healthy Pharmacies chain (HEALTHY INTERNATIONAL PHARMACY - HIP)",
    ar: "سلسلة صيدليات هيلثي (HEALTHY INTERNATIONAL PHARMACY - HIP)",
  },
  area: 180, // TODO: the source says this is an estimate that can be adjusted to the actual plan, confirm it
  duration: { en: "2 months", ar: "شهران" }, // TODO: the source says this is an estimate that can be adjusted to the actual duration

  description: {
    en: "A complete project to fit out and upgrade the facade, entrance and spaces of the Healthy Pharmacies branch in Heliopolis, Cairo Governorate, in 2024, from fabricating and preparing the cladding panels, boards and signage and erecting scaffolding through to installing the interior fittings and illuminated facades and preparing the entrance. The work covered cladding the extended, projecting facade and the columns in cladding panels in the brand's signature purple while staying in harmony with the neighboring shops, fixing the illuminated raised letters and logos, installing recessed lighting units and exterior spotlights, and fitting out the purple cashier counter, shelves and interior boards, along with protecting the entrance, steps and metal railing.",
    ar: "مشروع متكامل لتجهيز وتطوير واجهة ومدخل ومساحات فرع صيدليات هيلثي بمصر الجديدة بمحافظة القاهرة عام 2024، بدءاً من تصنيع وتجهيز ألواح الكلادينج واللوحات واللافتات ونصب السقالات وحتى تركيب التجهيزات الداخلية والواجهات المضيئة وتهيئة المدخل. اعتمد التنفيذ على تجليد الواجهة الممتدة والبارزة والأعمدة بألواح الكلادينج باللون البنفسجي المميز للعلامة التجارية مع الحفاظ على التناغم مع المحلات المجاورة، وتثبيت الحروف والشعارات البارزة المضيئة، وتركيب وحدات إضاءة غاطسة وكشافات خارجية، بالإضافة إلى تجهيز كاونتر الكاشير البنفسجي والأرفف واللوحات الداخلية وحماية المدخل والدرج والدرابزين المعدني.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: exterior cladding panels in purple to clad the main facade, the columns and the axes around the glazed openings, plus panels cut and shaped for the fittings, signs and guidance boards",
      "Illuminated raised letters and identity boards: highly legible illuminated raised letters and logos, with identification boards carrying the brand logo and the number 17270",
      "Recessed lighting units, spotlights and electrical runs: spotlights built into the projecting canopy, overhead exterior spotlights on the facade, and electrical runs to bring out the signage at night",
      "Interior fittings, reception counter and display cabinets: a purple service and cashier counter carrying the brand logo and the number 17270, with display shelves, cabinets and interior information posters",
      "Flooring, steps and metal railing: light flooring inside the branch, plus a multi-level exterior staircase and a metal railing around the entry area",
      "Metal scaffolding, ladders and execution tools: metal scaffolding for working at the height of the facade, plus ladders, fixing equipment, toolboxes and protective wrapping for the entrance and products during the work",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللون البنفسجي لتجليد الواجهة الرئيسية والأعمدة والمحاور المحيطة بالفتحات الزجاجية، وألواح مقطعة ومشكلة للتجهيزات واللافتات واللوحات الإرشادية",
      "حروف بارزة مضيئة ولوحات هوية: حروف وشعارات بارزة مضيئة بوضوح عالٍ مع لوحات تعريفية تحمل شعار العلامة التجارية ورقم (17270)",
      "وحدات إضاءة غاطسة وكشافات وتمديدات كهربائية: إضاءات سبوتات مدمجة في سقف البروز وكشافات خارجية علوية على الواجهة وتمديدات كهربائية لإبراز اللافتات ليلاً",
      "تجهيزات وكاونتر استقبال وخزائن عرض داخلية: كاونتر خدمة وكاشير باللون البنفسجي يحمل شعار العلامة ورقم (17270)، مع أرفف عرض وخزائن وبوسترات تعريفية داخلية",
      "أرضيات ودرج ودرابزين معدني: أرضيات فاتحة داخل الفرع، ودرج خارجي متعدد المستويات ودرابزين معدني محيط بمنطقة الدخول",
      "سقالات معدنية وسلالم وأدوات تنفيذ: سقالات معدنية للعمل على ارتفاع الواجهة، وسلالم ومعدات تثبيت وصناديق عدد وتغليف حماية للمدخل والمنتجات خلال مراحل العمل",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Building a tall, extended facade on an active street in Heliopolis with scaffolding and traffic",
        challenge:
          "Working on a wide facade rising above the ground floor, with a raised entrance level reached by steps and a railing, amid vehicle and pedestrian movement and neighboring shops, demanded careful control of straightness and protection of workers and the public.",
        solution:
          "Erecting tight metal scaffolding and organizing the work in phases, while setting the dimensions and straightness of the cladding and raised letters and securing the entrance, steps and surrounding pavement.",
      },
      {
        title:
          "Coordinating night and day lighting and the letter and board connections",
        challenge:
          "The letters, logos, spotlights and recessed lights had to read clearly in both night and day lighting, with runs and wires passed safely and without clashing with the glazed frontage and the entrance.",
        solution:
          "Fixing the electrical runs and connections accurately and testing the lighting, spotlights and illuminated letters by night and day to ensure stable performance and visual clarity.",
      },
      {
        title:
          "Preparing and assembling materials and boards, and coordinating interior installation",
        challenge:
          "Cladding panels and boards were fabricated and cut in the workshop, transported and assembled, then the counter, boards and fittings were installed inside the pharmacy while preparations and stored materials were still going on.",
        solution:
          "Preparing and cutting the panels and boards accurately in advance, organizing their transport, and arranging the positions of the counter, boards and shelves so movement and work inside the branch stay easy.",
      },
    ],
    ar: [
      {
        title:
          "تنفيذ واجهة مرتفعة وممتدة في شارع نشط بمصر الجديدة مع وجود سقالات وحركة مرور",
        challenge:
          "العمل على واجهة واسعة ذات ارتفاع فوق الدور الأرضي ومستوى مدخل مرتفع بدرج ودرابزين، وسط حركة سيارات ومارة ومحال تجارية مجاورة، يتطلب ضبطاً دقيقاً للاستقامة وتأمين العاملين والجمهور.",
        solution:
          "نصب سقالات معدنية محكمة وتنظيم العمل على مراحل، مع ضبط أبعاد واستقامة الكلادينج والحروف البارزة وتأمين المدخل والدرج والرصيف المحيط.",
      },
      {
        title: "تنسيق الإضاءة الليلية والنهارية وتوصيلات الحروف واللوحات",
        challenge:
          "ضمان وضوح الحروف والشعارات والكشافات والسبوتات في الإضاءة الليلية والنهارية وتمرير التمديدات والأسلاك بأمان دون تعارض مع الواجهة الزجاجية والمدخل.",
        solution:
          "تثبيت التمديدات والوصلات الكهربائية بدقة واختبار الإضاءة والكشافات والسبوتات والحروف المضيئة ليلاً ونهاراً لضمان ثبات الأداء والوضوح البصري.",
      },
      {
        title: "تجهيز وتجميع الخامات واللوحات وتنسيق التركيب الداخلي",
        challenge:
          "تصنيع وتقطيع ألواح الكلادينج واللوحات في الورشة ونقلها وتجميعها ثم تركيب الكاونتر واللوحات والتجهيزات داخل مساحة الصيدلية أثناء استمرار التجهيزات والتشوينات.",
        solution:
          "تجهيز وتقطيع الألواح واللوحات مسبقاً بدقة وتنظيم نقلها وترتيب مواقع الكاونتر واللوحات والأرفف بما يخدم سهولة الحركة والعمل داخل الفرع.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Preparation, fabrication and erecting scaffolding",
        points: [
          "Measuring and reviewing the facade, entrance and steps, and cutting and preparing the cladding panels, boards, letters and framing.",
          "Erecting the metal scaffolding, securing the work perimeter and preparing the electrical runs and fixing points.",
        ],
      },
      {
        title:
          "Phase 2: Cladding, installing signage and lighting, and interior fit-out",
        points: [
          "Fixing the purple cladding panels to the facade and columns, and installing the illuminated letters and logos, the spotlights and the recessed lights.",
          "Installing the cashier counter, display shelves and interior boards, and covering the doors and entrances to protect them during the work.",
        ],
      },
      {
        title: "Phase 3: Dismantling scaffolding, testing and final handover",
        points: [
          "Dismantling the scaffolding, removing equipment and stored materials, and cleaning the floors, facades, entrance and steps.",
          "Testing the lighting and illuminated letters by night and day and reviewing final readiness to hand the branch over for operation.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: التجهيز والتصنيع ونصب السقالات",
        points: [
          "قياس ومراجعة الواجهة والمدخل والدرج، وتقطيع وتجهيز ألواح الكلادينج واللوحات والحروف والشاسيهات.",
          "نصب السقالات المعدنية وتأمين محيط العمل وتجهيز التمديدات الكهربائية ونقاط التثبيت.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تجليد الكلادينج وتركيب اللافتات والإضاءة والتجهيز الداخلي",
        points: [
          "تثبيت ألواح الكلادينج البنفسجية على الواجهة والأعمدة وتركيب الحروف والشعارات المضيئة والكشافات والسبوتات.",
          "تركيب كاونتر الكاشير وأرفف العرض واللوحات الداخلية وتغطية الأبواب والمداخل لحمايتها أثناء العمل.",
        ],
      },
      {
        title: "المرحلة الثالثة: فك السقالات والاختبار والتسليم النهائي",
        points: [
          "فك السقالات ورفع المعدات والتشوينات وتنظيف الأرضيات والواجهات والمدخل والدرج.",
          "اختبار الإضاءة والحروف المضيئة ليلاً ونهاراً ومراجعة الجاهزية النهائية لتسليم الفرع للتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/healthy-pharmacy-heliopolis-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 5), // TODO: image count was not given, set the real number
};
