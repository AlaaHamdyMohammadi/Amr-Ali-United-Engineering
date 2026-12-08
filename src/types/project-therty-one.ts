import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "facades-egypt-real-estate-admin-buildings-cairo";

export const facadesEgyptRealEstateAdminBuildingsCairo: ProjectItem = {
  id: "project-31", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facade Finishing for Administrative Buildings of Egypt Real Estate Company - Cairo Governorate",
    ar: "تشطيب واجهات مباني إدارية لشركة عقارات مصر بمحافظة القاهرة",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Premium Administrative Finishing",
    ar: "تشطيبات ادارية مميزة",
  },
  location: LOCATIONS.cairo, // same key as project 28, add to shared.ts if it does not exist
  year: both("2022"),
  status: STATUS.completed,
  client: {
    en: "Egypt Real Estate Company / Real estate development sector",
    ar: "شركة عقارات مصر / قطاع التطوير العقاري",
  },
  area: 1800, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "6 months", ar: "6 أشهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to finish and clad the facades of multi-floor administrative and commercial buildings for Egypt Real Estate Company in Cairo Governorate in 2022, from receiving the facades at concrete frame, red brick and block stage through to completing the exterior cladding and boundary walls and upgrading the entrances. The work covered preparing the surfaces and base plastering, then fixing the metal framing and cladding the facades, cornices and architectural projections with several styles of cladding panels, combined with natural stone cladding on the columns and exterior walls, preparing the glazed facade and window openings and metal shutters, and building horizontal metal protective fencing, giving the buildings a modern, complete administrative character.",
    ar: "مشروع متكامل لتشطيب وتجليد واجهات مبانٍ إدارية وتجارية متعددة الأدوار لصالح شركة عقارات مصر بمحافظة القاهرة عام 2022، بدءاً من استلام الواجهات على الهيكل الخرساني والطوب الأحمر والبلوك وحتى إتمام أعمال التجليد الخارجي والأسوار وتأهيل المداخل. اعتمد التنفيذ على إعداد الأسطح وتنفيذ بياض المحارة التأسيسية، ثم تثبيت الشاسيهات المعدنية وتجليد الواجهات والكرانيش والبروزات المعمارية بألواح الكلادينج من عدة طرازات، مع الدمج بينها وبين تكسيات الحجر الطبيعي على الأعمدة والأسوار الخارجية، وتجهيز فتحات الواجهات الزجاجية والشبابيك والمصندرات المعدنية، وتنفيذ أسوار الحماية المعدنية الأفقية بما يمنح المباني طابعاً إدارياً حديثاً ومتكاملاً.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: exterior cladding panels with a temporary protective film during installation, used to clad the facades, horizontal cornices, columns and projecting masses with a modern, durable look",
      "Galvanized metal framing and sections: uprights, angles and supports fixed accurately on the facades and openings to receive the cladding panels and glazed facades and keep them straight and secure",
      "Natural stone for facades and walls: irregular natural stone cladding with a decorative character, used to clad the vertical columns on the facade and the project's exterior walls",
      "Plaster, fixing and adhesive materials: exterior plastering on the balconies and facades, with mechanical and cementitious fixing materials to secure the cladding panels and stone",
      "Metal shutters and protective fencing: metal shutters for the ground floor facades, and iron fencing with horizontal slats and gates fixed above the stone wall to secure the outer perimeter",
      "Metal and timber scaffolding and work equipment: complete metal and timber scaffolding systems with walkway boards to secure installation and finishing work at multiple heights",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية مغطاة بطبقة حماية مؤقتة أثناء التركيب، استُخدمت لتجليد الواجهات والكرانيش الأفقية والأعمدة والكتل البارزة بمظهر عصري ومتين",
      "شاسيهات وقطاعات معدنية مجلفنة: قوائم وزوايا وتدعيمات معدنية مثبتة بدقة على الواجهات والفتحات لاستقبال ألواح الكلادينج والواجهات الزجاجية وضمان استقامتها وثباتها",
      "حجر طبيعي للواجهات والأسوار: تكسيات حجرية طبيعية غير منتظمة وذات طابع ديكوري استُخدمت لتجليد الأعمدة الرأسية بالواجهة والأسوار الخارجية للمشروع",
      "بياض محارة ومواد تثبيت ولصق: أعمال محارة خارجية على الشرفات والواجهات ومواد تثبيت ميكانيكية وأسمنتية لتأمين ألواح الكلادينج والتكسيات الحجرية",
      "مصندرات وأسوار حماية معدنية: مصندرات معدنية للواجهات الأرضية وأسوار حديدية ذات شرائح أفقية وبوابات مثبتة أعلى السور الحجري لتأمين المحيط الخارجي",
      "سقالات معدنية وخشبية ومعدات عمل: منظومات سقالات متكاملة معدنية وخشبية مزودة بألواح مشي لتأمين أعمال التركيب والتشطيب على الارتفاعات المتعددة",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Variety of facade materials and the overlap of cladding, natural stone and glazed openings",
        challenge:
          "The building facades combine cladding panels on the cornices and projections, stone cladding on the columns and walls, and wide glazed openings, which requires high accuracy in setting joints, levels and meeting points.",
        solution:
          "Carrying out a survey and precise layout of the facade levels before starting, laser-fixing the metal framing to receive the cladding, and setting the limits of the stone cladding and securing the joints to ensure visual harmony and high durability.",
      },
      {
        title:
          "Working on multi-floor facades at great heights among active construction sites",
        challenge:
          "Cladding, plastering and framing work ran across several floors at the same time as steel and building material stockpiles and continuous movement around the buildings.",
        solution:
          "Erecting fully secured metal and timber scaffolding around the whole perimeter of the facades, organizing storage areas for materials and equipment away from the movement routes, and complying with occupational safety procedures for work at height.",
      },
      {
        title:
          "Securing the ground floors and exterior walls and integrating them with the building's architectural character",
        challenge:
          "The ground floor facades, entrances, surrounding walls and exterior utilities needed securing while keeping the project's modern administrative look.",
        solution:
          "Fitting metal shutters to the ground floor openings, and building an exterior wall clad in natural stone topped by fencing and gates with horizontal slats that match the cladding lines on the main facade.",
      },
    ],
    ar: [
      {
        title:
          "تنوع خامات الواجهة وتداخل الكلادينج مع الحجر الطبيعي والفتحات الزجاجية",
        challenge:
          "واجهات المباني تجمع بين ألواح الكلادينج على الكرانيش والبروزات، والتكسيات الحجرية على الأعمدة والأسوار، وفتحات زجاجية واسعة، مما يتطلب دقة عالية في ضبط الفواصل والمناسيب ونقاط الالتقاء.",
        solution:
          "إجراء رفع مساحي وتخطيط دقيق لمناسيب الواجهات قبل البدء، وتثبيت الشاسيهات المعدنية بالليزر لاستقبال الكلادينج، مع ضبط حدود التكسيات الحجرية وتأمين الفواصل لضمان انسجام بصري ومتانة عالية.",
      },
      {
        title:
          "العمل على واجهات متعددة الأدوار وارتفاعات عالية وسط مواقع إنشاء نشطة",
        challenge:
          "تنفيذ أعمال التجليد والمحارة وتثبيت الشاسيهات عبر عدة طوابق بالتزامن مع وجود تشوينات حديد ومواد بناء وحركة مستمرة في محيط المباني.",
        solution:
          "تركيب سقالات معدنية وخشبية مؤمنة بالكامل على كامل محيط الواجهات، وتنظيم مناطق تشوين الخامات والمعدات بعيداً عن مسارات الحركة، والالتزام بإجراءات السلامة المهنية أثناء العمل على الارتفاعات.",
      },
      {
        title:
          "تأمين الأدوار الأرضية والأسوار الخارجية ودمجها مع الطابع المعماري للمبنى",
        challenge:
          "الحاجة لتأمين واجهات الدور الأرضي والمداخل والأسوار المحيطة والمرافق الخارجية مع الحفاظ على المظهر الإداري العصري للمشروع.",
        solution:
          "تركيب مصندرات معدنية على فتحات الدور الأرضي، وتنفيذ سور خارجي مكسو بالحجر الطبيعي يعلوه سياج وبوابات معدنية ذات شرائح أفقية متناسقة مع خطوط الكلادينج بالواجهة الرئيسية.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Facade inspection, plastering and erecting scaffolding",
        points: [
          "Receiving the concrete facades and masonry, and taking the engineering measurements and levels accurately.",
          "Erecting metal and timber scaffolding on the facades and carrying out the base plastering where required.",
        ],
      },
      {
        title:
          "Phase 2: Installing the framing and cladding with panels and natural stone",
        points: [
          "Fixing the metal framing and sections on the facades, cornices and window and entrance openings.",
          "Cutting and installing the cladding panels, and cladding the columns and exterior walls in natural stone to the architectural plan.",
        ],
      },
      {
        title: "Phase 3: Installing metal fencing, review and handover",
        points: [
          "Installing the metal shutters, horizontal iron fencing and exterior gates, and securing the entrances.",
          "Checking the straightness of the panels, cladding and corners and cleaning the outer perimeter, then handing over the facades ready for the following phases.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: معاينة الواجهات وأعمال المحارة ونصب السقالات",
        points: [
          "استلام الواجهات الخرسانية والمباني وأخذ المقاسات والمناسيب الهندسية بدقة.",
          "نصب السقالات المعدنية والخشبية على الواجهات وتنفيذ أعمال بياض المحارة التأسيسية في المناطق المطلوبة.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تركيب الشاسيهات وتجليد الكلادينج والحجر الطبيعي",
        points: [
          "تثبيت الشاسيهات والقطاعات المعدنية على الواجهات والكرانيش وفتحات الشبابيك والمداخل.",
          "تقطيع وتركيب ألواح الكلادينج وتجليد الأعمدة والأسوار الخارجية بالحجر الطبيعي وفق المخطط المعماري.",
        ],
      },
      {
        title: "المرحلة الثالثة: تركيب الأسوار المعدنية والمراجعة والتسليم",
        points: [
          "تركيب المصندرات المعدنية والأسوار الحديدية الأفقية والبوابات الخارجية وتأمين المداخل.",
          "مراجعة استقامة الألواح والتكسيات والزوايا وتنظيف المحيط الخارجي، وتسليم الواجهات جاهزة للمراحل التالية.",
        ],
      },
    ],
  },

  // put the photos in public/projects/facades-egypt-real-estate-admin-buildings-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 4), // TODO: image count was not given, set the real number
};
