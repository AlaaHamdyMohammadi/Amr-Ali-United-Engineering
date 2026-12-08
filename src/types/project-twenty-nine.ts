import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "facades-al-tawheed-building-port-said";

export const facadesAlTawheedBuildingPortSaid: ProjectItem = {
  id: "project-29", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facades of the Al Tawheed General Trading Building - Port Said Governorate",
    ar: "واجهات مبنى التوحيد للتجارة العامة بمحافظة بورسعيد",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Offices and Administrative Headquarters",
    ar: "مكاتب ومقرات ادارية",
  },
  location: LOCATIONS.portSaid, // add to shared.ts if it does not exist
  year: both("2020"),
  status: STATUS.completed,
  client: {
    en: "Al Tawheed General Trading Company / Commercial sector",
    ar: "شركة التوحيد للتجارة العامة / قطاع تجاري",
  },
  area: 1100, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "5 months", ar: "5 أشهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to prepare and clad the facades of the Al Tawheed General Trading building in Port Said Governorate in 2020, from receiving the building at concrete frame, red brick and plastering stage through to preparing the facades with cladding panels and organizing the entrances and the exterior surroundings. The work covered preparing the surfaces and plastering the sides and entrances, then fixing the metal framing and cladding the facades with panels featuring stepped architectural projections and defined openings for windows and the main and side entrances, taking the coastal climate into account and securing the work areas and material storage around the building.",
    ar: "مشروع متكامل لتنفيذ وتجليد واجهات مبنى التوحيد للتجارة العامة بمحافظة بورسعيد عام 2020، بدءاً من استلام المبنى على الهيكل الخرساني والطوب الأحمر وأعمال المحارة وحتى تجهيز الواجهات بألواح الكلادينج وتنسيق المداخل والمحيط الخارجي. اعتمد التنفيذ على إعداد الأسطح وتنفيذ بياض المحارة على الجوانب والمداخل، ثم تثبيت الهياكل والشاسيهات المعدنية وتجليد الواجهات بألواح كلادينج ذات بروزات معمارية متدرجة وفتحات محددة للنوافذ والمداخل الرئيسية والجانبية، مع مراعاة الظروف المناخية الساحلية وتأمين مناطق العمل والتشوينات المحيطة بالمبنى.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: exterior cladding panels with a temporary protective film during installation, used to clad the front and side facades and the projecting architectural masses with a modern, durable look",
      "Metal framing and sections: metal angles, uprights and supports fixed to the facades and entrances to keep the panels level and secure and resist loads and wind",
      "Cement mortar, plaster and brick: exterior plastering on the side facades, and preparing and adjusting the brick openings and entrances and the surrounding masonry to receive the cladding and finishes",
      "Scaffolding, ladders and work equipment: metal and timber scaffolding and ladders for working at height, with temporary safety barriers protecting the entrances and surrounding areas",
      "Conduits, cables and storage materials: electrical conduits, sand and organized storage materials on site to support the successive execution phases",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية مغطاة بطبقة حماية مؤقتة أثناء التركيب، استُخدمت لتجليد الواجهات الأمامية والجانبية والكتل المعمارية البارزة بمظهر عصري ومتين",
      "شاسيهات وقطاعات معدنية: زوايا وقوائم وتدعيمات معدنية مثبتة على الواجهات والمداخل لضمان استواء الألواح وثباتها ومقاومة الأحمال والرياح",
      "مونة أسمنتية وبياض محارة وطوب: أعمال محارة خارجية على الواجهات الجانبية وتجهيز وتعديل فتحات ومداخل الطوب والمباني المحيطة لاستقبال التكسيات والتشطيبات",
      "سقالات وسلالم ومعدات عمل: سقالات معدنية وخشبية وسلالم للعمل على الارتفاعات وحواجز أمان مؤقتة لحماية المداخل والمناطق المحيطة",
      "خراطيم وكابلات ومواد تشوين: خراطيم تمديدات كهربائية ورمال ومواد تشوين منظمة داخل الموقع لدعم مراحل التنفيذ المتتابعة",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Coastal humidity, salinity and direct exposure to weather in Port Said",
        challenge:
          "The project's location in Port Said exposes the exterior facades and metal fittings to high humidity, salts and direct sunlight, which calls for careful treatment of surfaces and fixings to ensure a long service life.",
        solution:
          "Choosing cladding panels and metal framing suited to coastal outdoor environments, truing up the surfaces and plaster before installation, and securing the joints and corners to keep the cladding stable and resist corrosion.",
      },
      {
        title:
          "Accurate cutting and fixing of cladding around projecting masses, openings and multi-level entrances",
        challenge:
          "The building facade has an upper projection, a tall main entrance mass and varied window and door openings, all overlapping with the plastering and adjacent construction works, which needs precise control of straightness and angles.",
        solution:
          "Taking measurements and levels accurately on site before cutting and installing, setting the metal framing, and fixing the panels in one straight line around the openings and the stepped architectural masses.",
      },
      {
        title:
          "Securing work at height and managing storage and fill around the building",
        challenge:
          "Fill, dust and stored materials around the building, along with work at different heights and near adjacent structures and openings, raised the risk of falls or blocked movement.",
        solution:
          "Using scaffolding, ladders and protective barriers around the entrances and openings, organizing the storage and work zones, and monitoring safety procedures continuously to ensure safe, orderly execution.",
      },
    ],
    ar: [
      {
        title:
          "الرطوبة الساحلية والملوحة والتعرض المباشر للعوامل الجوية في بورسعيد",
        challenge:
          "موقع المشروع في محافظة بورسعيد يعرض الواجهات الخارجية والتركيبات المعدنية للرطوبة العالية والأملاح وأشعة الشمس المباشرة، مما يتطلب معالجة دقيقة للأسطح والتثبيت لضمان طول العمر التشغيلي.",
        solution:
          "اختيار ألواح كلادينج وشاسيهات معدنية مناسبة للبيئات الخارجية الساحلية، وضبط استواء الأسطح والمحارة قبل التركيب، وتأمين الفواصل والزوايا لضمان ثبات التجليد ومقاومة التآكل.",
      },
      {
        title:
          "دقة تقطيع وتثبيت الكلادينج حول الكتل البارزة والفتحات والمداخل متعددة المستويات",
        challenge:
          "واجهة المبنى تضم بروزاً علوياً وكتلة مدخل رئيسية مرتفعة وفتحات شبابيك وأبواب متباينة، إلى جانب تداخلها مع أعمال المحارة والإنشاءات المجاورة، مما يحتاج لضبط دقيق في الاستقامة والزوايا.",
        solution:
          "أخذ المقاسات والمناسيب بدقة على الطبيعة قبل التقطيع والتركيب، وضبط الشاسيهات المعدنية وتثبيت الألواح على استقامة واحدة حول الفتحات والكتل المعمارية المتدرجة.",
      },
      {
        title: "تأمين العمل على الارتفاعات وإدارة التشوينات والردم حول المبنى",
        challenge:
          "وجود ردم وأتربة ومواد تشوين حول المبنى مع تنفيذ أعمال على ارتفاعات مختلفة والعمل بالقرب من منشآت وفتحات إنشائية مجاورة يرفع من مخاطر السقوط أو إعاقة الحركة.",
        solution:
          "استخدام سقالات وسلالم وحواجز حماية حول المداخل والفتحات، وتنظيم مناطق التشوين والعمل، ومراقبة إجراءات السلامة باستمرار لضمان تنفيذ آمن ومنظم.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Preparing the facades, plastering and setting dimensions",
        points: [
          "Reviewing the condition of the structure, masonry and openings, and plastering the side facades and entrances.",
          "Taking the engineering measurements and levels, and preparing the scaffolding, safety barriers and storage areas.",
        ],
      },
      {
        title: "Phase 2: Installing the framing and cladding the facades",
        points: [
          "Fixing the metal framing and sections on the facades and entrances to the set straightness and levels.",
          "Cutting and installing the cladding panels on the facades and projecting masses, and forming the window and entrance openings accurately.",
        ],
      },
      {
        title: "Phase 3: Detail review and handover",
        points: [
          "Checking the straightness of the panels, corners and openings, and securing the surrounding work areas.",
          "Completing the planned cladding works and handing over the facades ready for the following phases and operation.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الواجهات والمحارة وضبط المقاسات",
        points: [
          "مراجعة حالة الهيكل والمباني والفتحات، وتنفيذ أعمال بياض المحارة على الواجهات الجانبية والمداخل.",
          "أخذ المقاسات والمناسيب الهندسية وتجهيز السقالات وحواجز الأمان ومناطق التشوين.",
        ],
      },
      {
        title: "المرحلة الثانية: تركيب الشاسيهات وتجليد الواجهات بالكلادينج",
        points: [
          "تثبيت الشاسيهات والقطاعات المعدنية على الواجهات والمداخل وفق الاستقامة والمناسيب المحددة.",
          "تقطيع وتركيب ألواح الكلادينج على الواجهات والكتل البارزة وتفريغ فتحات النوافذ والمداخل بدقة.",
        ],
      },
      {
        title: "المرحلة الثالثة: مراجعة التفاصيل والتسليم",
        points: [
          "مراجعة استقامة الألواح والزوايا والفتحات وتأمين مناطق العمل المحيطة.",
          "إنهاء أعمال التجليد المقررة وتسليم الواجهات جاهزة للمراحل التالية والتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/facades-al-tawheed-building-port-said/1.jpg … N.jpg
  images: galleryOf(slug, 4), // TODO: image count was not given, set the real number
};
