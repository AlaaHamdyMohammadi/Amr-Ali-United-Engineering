import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "healthy-pharmacy-mohandessin-giza";

export const healthyPharmacyMohandessinGiza: ProjectItem = {
  id: "project-46", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Healthy Pharmacies - Mohandessin Branch, Giza Governorate",
    ar: "صيدليات هيلثي بالمهندسين بمحافظة الجيزة",
  },
  sector: SECTORS.industrial, // TODO: the source files this under industrial and logistics, same key as projects 43 to 45. Check it, see the note
  section: {
    en: "Workshops and Laboratories",
    ar: "ورش معامل",
  },
  location: LOCATIONS.mohandessinGiza, // add to shared.ts if it does not exist
  year: both("2020"),
  status: STATUS.completed,
  client: {
    en: "Healthy Pharmacies chain (HEALTHY INTERNATIONAL PHARMACY - HIP)",
    ar: "سلسلة صيدليات هيلثي (HEALTHY INTERNATIONAL PHARMACY - HIP)",
  },
  area: 200, // TODO: the source says this is an estimate that can be adjusted to the actual plan, confirm it
  duration: { en: "2 months", ar: "شهران" }, // TODO: the source says this is an estimate that can be adjusted to the actual duration

  description: {
    en: "A complete project to fit out and upgrade the facade, entrance and spaces of the Healthy Pharmacies branch in Mohandessin, Giza Governorate, in 2020, from preparation, erecting scaffolding and ladders through to installing the illuminated signs and interior fittings and completing the entrance and facade. The work covered cladding the facade and columns in cladding panels in the brand's signature purple, in architectural harmony with the surrounding ceilings and facades, fixing clearly legible illuminated raised letters and logos, installing recessed spotlights and overhead lights, and fitting out the purple cashier counter, medicine cabinets, shelves and an interior guidance board, along with securing the entrance, steps, railing and floors.",
    ar: "مشروع متكامل لتجهيز وتطوير واجهة ومدخل ومساحات فرع صيدليات هيلثي بالمهندسين بمحافظة الجيزة عام 2020، بدءاً من أعمال التجهيز ونصب السقالات والسلالم وحتى تركيب اللافتات المضيئة والتجهيزات الداخلية واستكمال المدخل والواجهة. اعتمد التنفيذ على تجليد الواجهة والأعمدة بألواح الكلادينج باللون البنفسجي المميز للعلامة التجارية مع تناسق معماري مع الأسقف والواجهات المحيطة، وتركيب حروف وشعارات بارزة مضيئة بوضوح وإضاءات سبوتات غاطسة وكشافات علوية، إلى جانب تجهيز كاونتر الكاشير البنفسجي وخزائن الأدوية والأرفف ولوحة إرشادية داخلية، وتأمين المدخل والدرج والدرابزين والأرضيات.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: exterior cladding panels in purple for the main and side facades, the columns and the openings, in harmony with the metal, grey and light cladding around the facade",
      "Illuminated raised letters and identification boards: illuminated raised letters and logos carrying the pharmacy's name and identity and the number 17270, plus internal and external administrative and service information",
      "Recessed lighting units, spotlights and electrical runs: rows of recessed spotlights, overhead lights and exterior and interior spotlights, with electrical runs and cables to bring out the facade and floors at night",
      "Interior fittings, reception counter, cabinets and shelves: a purple service and cashier counter carrying the brand logo and the number 17270, with medicine cabinets and drawers, product shelves and an interior guidance banner",
      "Flooring, steps and metal railing: light flooring inside the branch, plus the exterior entrance and steps and a metal railing around the entry area and pavement",
      "Metal scaffolding, ladders and execution equipment: metal scaffolding for working on the facade, plus ladders, fixing equipment, runs, brooms, toolboxes and surrounding planters during the work",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللون البنفسجي للواجهة الرئيسية والجانبية والأعمدة والفتحات، مع تناسق مع تكسيات معدنية ورمادية وفاتحة في محيط الواجهة",
      "حروف بارزة مضيئة ولوحات تعريفية: حروف وشعارات بارزة مضيئة تحمل اسم وهوية الصيدلية ورقم (17270) وبيانات إدارية وخدمية داخلية وخارجية",
      "وحدات إضاءة غاطسة وكشافات وتمديدات كهربائية: صفوف سبوتات غاطسة وإضاءات علوية وكشافات خارجية وداخلية مع تمديدات وكابلات كهربائية لإبراز الواجهة والأدوار ليلاً",
      "تجهيزات وكاونتر استقبال وخزائن وأرفف داخلية: كاونتر خدمة وكاشير بنفسجي يحمل شعار العلامة ورقم (17270)، مع خزائن وأدراج أدوية وأرفف ومنتجات وبانر إرشادي داخلي",
      "أرضيات ودرج ودرابزين معدني: أرضيات فاتحة داخل الفرع، ودرج ومدخل خارجي ودرابزين معدني حول منطقة الدخول والرصيف",
      "سقالات معدنية وسلالم ومعدات تنفيذ: سقالات معدنية للعمل على الواجهة وسلالم ومعدات تثبيت وتمديدات ومكانس وصناديق عدد وأحواض زراعة محيطة أثناء العمل",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Building an illuminated, extended facade in a busy part of Mohandessin with scaffolding and concurrent works",
        challenge:
          "Working on a facade with a corner extension and height, and an entrance with steps and a railing, in an active commercial and residential area of Mohandessin, with scaffolding, ladders, equipment, cables and stored materials, demanded careful control of straightness and protection of workers and passers-by.",
        solution:
          "Erecting secured scaffolding, ladders and work equipment and organizing movement routes and the entrance, while setting the straightness of the cladding, raised letters, openings, corners, steps and railing.",
      },
      {
        title:
          "Coordinating night lighting and the electrical connections for the facade and floors",
        challenge:
          "The letters, logos, spotlights and overhead and interior lighting had to read clearly in both night and day lighting, with cables passed safely and neatly without clashing with fit-out and cleaning work.",
        solution:
          "Fixing the electrical runs and connections accurately and testing the lighting, spotlights and illuminated letters by night and day, while checking the overall look of the facade.",
      },
      {
        title:
          "Integrating the interior fittings and boards while finishing cleaning and readiness to operate",
        challenge:
          "The cashier counter, medicine cabinets, product shelves and interior boards had to be coordinated while equipment, boxes and finishing debris were still on site and the floors, entrance and pavement were being cleaned.",
        solution:
          "Arranging the positions of the counter, units and boards to suit work flow inside the branch, then carrying out the final finishes and cleaning of the floors, entrance and pavement to hand over the branch ready to operate.",
      },
    ],
    ar: [
      {
        title:
          "تنفيذ واجهة مضيئة وممتدة في منطقة حيوية بالمهندسين مع وجود سقالات وأعمال متزامنة",
        challenge:
          "العمل على واجهة ذات امتداد زاوية وارتفاع ومدخل بدرج ودرابزين في منطقة تجارية وسكنية نشطة بالمهندسين، مع وجود سقالات وسلالم ومعدات وكابلات وتشوينات، يتطلب ضبطاً دقيقاً للاستقامة وتأمين العاملين والمارة.",
        solution:
          "نصب سقالات وسلالم ومعدات عمل مؤمنة وتنظيم مسارات الحركة والمدخل، مع ضبط استقامة الكلادينج والحروف البارزة والفتحات والزوايا والدرج والدرابزين.",
      },
      {
        title: "تنسيق الإضاءة الليلية والتوصيلات الكهربائية للواجهة والأدوار",
        challenge:
          "ضمان وضوح الحروف والشعارات والكشافات والسبوتات والإضاءة العلوية والداخلية في الإضاءة الليلية والنهارية وتمرير الكابلات بأمان وتنظيم دون تعارض مع حركة التجهيز والنظافة.",
        solution:
          "تثبيت التمديدات والوصلات الكهربائية بدقة واختبار الإضاءة والسبوتات والكشافات والحروف المضيئة ليلاً ونهاراً مع متابعة المظهر العام للواجهة.",
      },
      {
        title:
          "دمج التجهيزات الداخلية واللوحات مع استكمال النظافة والجاهزية للتشغيل",
        challenge:
          "تنسيق كاونتر الكاشير وخزائن الأدوية وأرفف المنتجات واللوحات الداخلية مع استمرار وجود معدات وصناديق ومخلفات تشطيبات وتنظيف الأرضيات والمدخل والرصيف.",
        solution:
          "ترتيب مواقع الكاونتر والوحدات واللوحات لخدمة حركة العمل داخل الفرع، وتنفيذ التشطيبات والنظافة النهائية للأرضيات والمدخل والرصيف لتسليم الفرع جاهزاً للتشغيل.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Preparation, scaffolding and setting the facade and entrance",
        points: [
          "Measuring and reviewing the facade, entrance, steps and railing, and preparing the framing, fixing points and electrical runs.",
          "Erecting the scaffolding and ladders, securing the work perimeter and preparing the cladding, letter and board materials.",
        ],
      },
      {
        title:
          "Phase 2: Cladding, installing signage and lighting, and interior fit-out",
        points: [
          "Fixing the purple cladding panels to the facade and columns, and installing the illuminated letters and logos, the spotlights and the overhead lights.",
          "Installing the cashier counter, medicine cabinets, display shelves and interior boards, and setting the lighting.",
        ],
      },
      {
        title:
          "Phase 3: Dismantling scaffolding, testing, cleaning and final handover",
        points: [
          "Dismantling the scaffolding, removing equipment and cables, and cleaning the floors, facade, entrance, steps and pavement.",
          "Testing the lighting and illuminated letters by night and day and reviewing final readiness to hand the branch over for operation.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: التجهيز والسقالات وضبط الواجهة والمدخل",
        points: [
          "قياس ومراجعة الواجهة والمدخل والدرج والدرابزين وتجهيز الشاسيهات ونقاط التثبيت والتمديدات الكهربائية.",
          "نصب السقالات والسلالم وتأمين محيط العمل وتجهيز خامات الكلادينج والحروف واللوحات.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تجليد الكلادينج وتركيب اللافتات والإضاءة والتجهيز الداخلي",
        points: [
          "تثبيت ألواح الكلادينج البنفسجية على الواجهة والأعمدة وتركيب الحروف والشعارات المضيئة والسبوتات والكشافات.",
          "تركيب كاونتر الكاشير وخزائن الأدوية وأرفف العرض واللوحات الداخلية وضبط الإضاءة.",
        ],
      },
      {
        title:
          "المرحلة الثالثة: فك السقالات والاختبار والنظافة والتسليم النهائي",
        points: [
          "فك السقالات ورفع المعدات والكابلات وتنظيف الأرضيات والواجهة والمدخل والدرج والرصيف.",
          "اختبار الإضاءة والحروف المضيئة ليلاً ونهاراً ومراجعة الجاهزية النهائية لتسليم الفرع للتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/healthy-pharmacy-mohandessin-giza/1.jpg … N.jpg
  images: galleryOf(slug, 5), // TODO: image count was not given, set the real number
};
