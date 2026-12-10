import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "facades-marine-fishing-workshops-suez";

export const facadesMarineFishingWorkshopsSuez: ProjectItem = {
  id: "project-43", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facade Finishing for the Marine Fishing Workshops - Suez Governorate",
    ar: "تشطيب واجهات معامل الصيد البحري بمحافظة السويس",
  },
  sector: SECTORS.industrial, // TODO: new sector, check the key for industrial and logistics construction in shared.ts
  section: {
    en: "Workshops and Laboratories",
    ar: "ورش معامل",
  },
  location: LOCATIONS.suez, // add to shared.ts if it does not exist
  year: both("2019"),
  status: STATUS.completed,
  client: {
    en: "Marine fishing sector / Marine fishing workshops and laboratories",
    ar: "قطاع الصيد البحري / معامل وورش الصيد البحري",
  },
  area: 850, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "5 months", ar: "5 أشهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to deliver, upgrade and finish the facades of the buildings and annexes of the marine fishing workshops in Suez Governorate in 2019, on a coastal site directly facing the sea, ship movement and marine facilities. The work covered upgrading the facades and architectural masses of the main buildings, annexes and service rooms by combining grey cladding with light frames and cladding and blue glazed windows, and finishing other facades in decorative stone and brick cladding with window and door openings and protective bars, along with finishing the boundary walls, stairs and entrances in flag colors and stone and metal paints, erecting metal scaffolding and preparing the courtyards, concrete floors and entrances facing the sea front.",
    ar: "مشروع متكامل لتنفيذ وتطوير وتشطيب واجهات مباني وملحقات معامل الصيد البحري بمحافظة السويس عام 2019، في موقع ساحلي مباشر مطل على البحر وحركة السفن والمنشآت البحرية. اعتمد التنفيذ على تطوير الواجهات والكتل المعمارية للمباني الرئيسية والملاحق والغرف الخدمية بالجمع بين تجليد الكلادينج الرمادي مع إطارات وتكسيات فاتحة والنوافذ الزجاجية ذات اللون الأزرق، وتشطيب واجهات أخرى بحجر ديكوري وتكسيات طوبية مع فتحات نوافذ وأبواب وقضبان حماية، إلى جانب تشطيب الأسوار والدرج والمداخل بألوان العلم والدهانات الحجرية والمعدنية، ونصب السقالات المعدنية وتهيئة الساحات والأرضيات الخرسانية والمداخل المطلة على الواجهة البحرية.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: dark grey exterior cladding panels with light-colored frames and sections to clad flat and curved facades, columns and cornices",
      "Windows, glazed facades and frames: blue glazed windows and openings, or aluminium and multi-frame glazing, suited to the main buildings and the round and curved annexes",
      "Decorative stone, brick and exterior cladding: projecting stone cladding for facades, rooms and walls, brick finishes around openings and windows, and columns, kerbs and entrance stairs",
      "Facade, wall and metal structure paints: durable paints for walls, entrances, columns, metal canopies and adjoining structures, plus metal protective bars for the windows",
      "Metal scaffolding, equipment and execution tools: metal scaffolding for working at the height of the buildings and facades, plus welding, cutting and fixing equipment, electrical runs, toolboxes and work tools",
      "Flooring and exterior site works: concrete areas and courtyards, paths, kerbs, trees and plants around the buildings in an open coastal environment",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللون الرمادي الداكن مع إطارات وأجزاء باللون الفاتح لتجليد الواجهات المستوية والمنحنية والأعمدة والكرانيش",
      "نوافذ وواجهات زجاجية وإطارات: نوافذ وفتحات زجاجية زرقاء وألومنيوم أو زجاجية بأطر متعددة تناسب المباني الرئيسية والملاحق الدائرية والمنحنية",
      "حجر ديكوري وطوب وتكسيات خارجية: تكسيات حجرية بارزة للواجهات والغرف والأسوار، وتشطيبات طوبية حول الفتحات والنوافذ، وأعمدة وبردورات ودرج مداخل",
      "دهانات واجهات وأسوار وهياكل معدنية: دهانات متينة للأسوار والمداخل والأعمدة والمظلات المعدنية والهياكل المجاورة، بالإضافة إلى قضبان حماية معدنية للنوافذ",
      "سقالات معدنية ومعدات وأدوات تنفيذ: سقالات معدنية للعمل على ارتفاعات المباني والواجهات، ومعدات لحام وقطع وتثبيت وتمديدات كهربائية وصناديق عدد وأدوات عمل",
      "أرضيات وتنسيق موقع خارجي: مساحات وساحات خرسانية وممرات وبردورات وأشجار ونباتات محيطة بالمباني في بيئة ساحلية مفتوحة",
    ],
  },

  challenges: {
    en: [
      {
        title: "Building and finishing facades in an open coastal environment in Suez",
        challenge:
          "The site's direct exposure to the sea, wind, salinity, high humidity and sunlight, along with open areas, operating courtyards and several buildings and annexes, calls for materials and fixings that withstand harsh marine conditions.",
        solution:
          "Choosing cladding panels, cladding and paints that resist weather and salinity, setting fixings and joints from the scaffolding, and coordinating the facades with the courtyards, entrances and walls facing the sea.",
      },
      {
        title:
          "Integrating curved architectural masses and many openings with the facades and annexes",
        challenge:
          "The buildings and facades vary between curved or round parts and straight ones, with many openings for windows, doors, stairs, annexes and walls, which demands accuracy in setting axes and curves and forming openings.",
        solution:
          "Shaping and cutting the cladding panels and opening frames accurately to match the curves, corners, stairs and entrances, while keeping the joints straight and the stone and cladding facades well integrated.",
      },
      {
        title:
          "Managing work at height in an active operating area without blocking movement",
        challenge:
          "Multi-level scaffolding, equipment, cables and stored panels, together with neighboring buildings, trees and traffic routes on site, demanded careful safety organization and sequencing of the work until finishing was complete.",
        solution:
          "Erecting and securing the scaffolding safely, organizing the work areas, equipment and cables, and carrying out installations and tests in phases to protect the work crews and keep the site operating.",
      },
    ],
    ar: [
      {
        title: "تنفيذ وتشطيب الواجهات في بيئة ساحلية مفتوحة بالسويس",
        challenge:
          "تعرض الموقع المباشر للبحر والرياح والملوحة والرطوبة العالية وأشعة الشمس، مع وجود مساحات مفتوحة وساحات تشغيل ومبانٍ وملحقات متعددة، يتطلب خامات وتثبيتات تتحمل الظروف البحرية القاسية.",
        solution:
          "اختيار ألواح كلادينج وتكسيات ودهانات مقاومة للعوامل الجوية والملوحة، وضبط التثبيت والفواصل على السقالات، وتنسيق الواجهات مع الساحات والمداخل والأسوار المطلة على البحر.",
      },
      {
        title: "دمج الكتل المعمارية المنحنية والفتحات المتعددة مع الواجهات والملحقات",
        challenge:
          "تنوع أشكال المباني والواجهات بين أجزاء منحنية/دائرية وأجزاء مستقيمة، ووجود فتحات متعددة للنوافذ والأبواب والدرج والملحقات والأسوار، يستلزم دقة في ضبط المحاور والانحناءات وتفريغ الفتحات.",
        solution:
          "تشكيل وتقطيع ألواح الكلادينج وإطارات الفتحات بدقة لتتوافق مع الانحناءات والزوايا والدرج والمداخل، مع الحفاظ على استقامة الفواصل وتكامل الواجهات الحجرية والكلادينجية.",
      },
      {
        title: "إدارة الأعمال على ارتفاعات وفي محيط تشغيل نشط دون إعاقة الحركة",
        challenge:
          "وجود سقالات متعددة المستويات، ومعدات وكابلات وألواح تشوين، ومبانٍ مجاورة وأشجار وممرات حركة في الموقع يتطلب تنظيماً دقيقاً للسلامة وتتابع الأعمال حتى اكتمال التشطيب.",
        solution:
          "نصب وتثبيت السقالات بشكل آمن وتنظيم مناطق العمل والمعدات والكابلات، وتنفيذ التركيبات والاختبارات مرحلياً لضمان سلامة فرق العمل واستمرارية تشغيل الموقع.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Site preparation, scaffolding and setting the facades and openings",
        points: [
          "Inspecting the buildings, annexes, walls and entrances, erecting the metal scaffolding and preparing the fixing points and openings.",
          "Preparing the cladding, frames, windows, stone and paint materials, and securing the work areas and equipment.",
        ],
      },
      {
        title: "Phase 2: Cladding, installing windows, and finishing the facades and walls",
        points: [
          "Fixing the grey and light cladding panels to the flat and curved facades, columns and cornices, and installing the glazed windows.",
          "Carrying out the stone, brick and paint finishes on the facades, rooms, stairs, walls and surrounding structures.",
        ],
      },
      {
        title: "Phase 3: Dismantling scaffolding, completing the courtyards and final handover",
        points: [
          "Dismantling the scaffolding, removing equipment and cables, and cleaning the facades, glass, floors and entrances.",
          "Reviewing the quality of the finishes, openings, walls and the courtyards facing the sea, and handing over the project ready to operate.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الموقع والسقالات وضبط الواجهات والفتحات",
        points: [
          "معاينة المباني والملحقات والأسوار والمداخل، ونصب السقالات المعدنية وتجهيز نقاط التثبيت والفتحات.",
          "تجهيز خامات الكلادينج والإطارات والنوافذ والحجر والدهانات وتأمين مناطق العمل والمعدات.",
        ],
      },
      {
        title: "المرحلة الثانية: تجليد الكلادينج وتركيب النوافذ وتشطيب الواجهات والأسوار",
        points: [
          "تثبيت ألواح الكلادينج الرمادية والفاتحة على الواجهات المستوية والمنحنية والأعمدة والكرانيش وتركيب النوافذ الزجاجية.",
          "تنفيذ تشطيبات الحجر والطوب والدهانات على الواجهات والغرف والدرج والأسوار والهياكل المحيطة.",
        ],
      },
      {
        title: "المرحلة الثالثة: فك السقالات واستكمال الساحات والتسليم النهائي",
        points: [
          "فك السقالات ورفع المعدات والكابلات وتنظيف الواجهات والزجاج والأرضيات والمداخل.",
          "مراجعة جودة التشطيبات والفتحات والأسوار والساحات المطلة على البحر وتسليم المشروع جاهزاً للتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/facades-marine-fishing-workshops-suez/1.jpg … N.jpg
  images: galleryOf(slug, 14), // TODO: image count was not given, set the real number
};