import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "facades-finishing-german-university-first-settlement";

export const facadesFinishingGermanUniversityFirstSettlement: ProjectItem = {
  id: "project-33", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facades and Finishing for the German University - First Settlement",
    ar: "واجهات وتشطيبات الجامعة الألمانية بالتجمع الأول",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Premium Administrative Finishing",
    ar: "تشطيبات ادارية مميزة",
  },
  location: LOCATIONS.firstSettlement, // add to shared.ts if it does not exist
  year: both("2023"),
  status: STATUS.completed,
  client: {
    en: "German University / Education sector",
    ar: "الجامعة الألمانية / قطاع تعليمي",
  },
  area: 5500, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "12 months", ar: "12 شهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to deliver the facades and fit-out of educational and administrative buildings within the German University campus in the First Settlement, Cairo Governorate, in 2023, from the multi-floor structures and facades and preparing the openings and interior spaces through to organizing the general site and entrances. The work covered completing the multi-floor concrete and steel structures, building the facade grids and partitions and the wide openings, which were covered with protective layers during installation, and preparing the halls and interior corridors for plumbing, electrical, A/C and ceilings, with metal and timber scaffolding, cranes and site equipment running to secure work across a wide open site.",
    ar: "مشروع متكامل لتنفيذ واجهات وتجهيزات مبانٍ تعليمية وإدارية ضمن حرم الجامعة الألمانية بالتجمع الأول بمحافظة القاهرة عام 2023، بدءاً من أعمال الهياكل والواجهات متعددة الأدوار وتجهيز الفتحات والمساحات الداخلية وحتى تنظيم الموقع العام والمداخل. اعتمد التنفيذ على استكمال الهياكل الإنشائية والخرسانية والمعدنية متعددة الطوابق، وتنفيذ شبكات وقواطع الواجهات والفتحات الواسعة المغطاة بطبقات الحماية أثناء التركيب، مع تجهيز القاعات والممرات الداخلية للسباكة والكهرباء والتكييف والأسقف، ونصب السقالات المعدنية والخشبية وتشغيل الأوناش ومعدات الموقع لتأمين العمل في مساحة مفتوحة واسعة.",
  },

  materials: {
    en: [
      "Steel and concrete structures and sections: concrete and steel columns, beams and slabs for multi-floor buildings with wide spans to cover the halls and educational corridors",
      "Facade sections, grids and aluminium: steel and aluminium uprights and transoms for the exterior and interior facades, covered with green and transparent protective wraps against scratching and damage during installation",
      "Gypsum boards and interior finishes: partitions, ceilings and interior fittings with A/C duct, electrical and utility runs inside the educational and administrative spaces",
      "Metal and timber scaffolding, cranes and site equipment: metal and timber scaffolding running to the height of the buildings, plus cranes, leveling and excavation equipment, storage materials and sand on the open site",
      "Brick and block masonry and basic materials: walls, boundary walls, supporting masonry and organized building material storage around the site to support the execution phases",
    ],
    ar: [
      "هياكل وقطاعات معدنية وخرسانية: أعمدة وكمرات وبلاطات خرسانية ومعدنية لمبانٍ متعددة الأدوار ذات بحور واسعة لتغطية القاعات والممرات التعليمية",
      "قطاعات وشبكات واجهات وألومنيوم: قوائم وعوارض معدنية وألومنيوم للواجهات الخارجية والداخلية مغطاة بأغلفة حماية خضراء وشفافة لحمايتها من الخدش والتلف أثناء التركيب",
      "ألواح جبسوم بورد وتشطيبات داخلية: قواطع وأسقف وتجهيزات داخلية مع تمديدات مجاري التكييف والكهرباء والمرافق داخل الفراغات التعليمية والإدارية",
      "سقالات معدنية وخشبية وأوناش ومعدات موقع: سقالات معدنية وخشبية ممتدة على ارتفاعات المباني، وأوناش ومعدات تسوية وحفر ومواد تشوين ورمال في الموقع المفتوح",
      "مباني طوب وبلوك ومواد أساسية: حوائط وأسوار ومبانٍ مساندة ومواد بناء وتشوينات منظمة في محيط الموقع لدعم مراحل التنفيذ",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Building wide multi-floor, multi-height facades with mixed structures",
        challenge:
          "University buildings need long facades, several heights and a blend of concrete and steel elements with wide openings, which makes it harder to keep straightness and levels accurate and to secure the installations.",
        solution:
          "Erecting secured metal and timber scaffolding at the various levels, setting the facade axes, grids and sections accurately, and protecting the surfaces and sections with protective wraps until installation was complete.",
      },
      {
        title:
          "Coordinating the facade works with the interior, mechanical and electrical fit-out",
        challenge:
          "Fitting the facade grids and openings at the same time as the interior fit-out, A/C ducts, electrical runs and ceilings demands accuracy in matching dimensions and levels between inside and outside.",
        solution:
          "Reviewing the drawings and coordinating levels and openings in advance between the facade and interior fit-out teams, and checking the straightness of the uprights and transoms and fixing them firmly before closing up the details.",
      },
      {
        title:
          "Managing a wide open site and securing storage and the movement of equipment and workers",
        challenge:
          "Working on a wide open site with cranes, heavy equipment, excavation and stockpiles of sand and building materials at different levels raised the risk of accidents or blocked movement and access.",
        solution:
          "Organizing the storage and work zones and the routes for equipment and workers, securing the scaffolding, openings and excavation areas, and monitoring safety procedures continuously to ensure safe, orderly execution.",
      },
    ],
    ar: [
      {
        title: "تنفيذ واجهات واسعة متعددة الأدوار والارتفاعات بهياكل مختلطة",
        challenge:
          "طبيعة المباني الجامعية تتطلب واجهات ممتدة وارتفاعات متعددة ودمجاً بين العناصر الخرسانية والمعدنية والفتحات الواسعة، مما يزيد من صعوبة ضبط الاستقامة والمناسيب وتأمين التركيبات.",
        solution:
          "نصب سقالات معدنية وخشبية مؤمنة على مختلف المستويات، وضبط محاور وشبكات الواجهات والقطاعات بدقة، وحماية الأسطح والقطاعات بأغلفة واقية حتى اكتمال التركيب.",
      },
      {
        title:
          "تنسيق أعمال الواجهات مع التجهيزات الداخلية والميكانيكية والكهربائية",
        challenge:
          "تزامن تركيب شبكات الواجهات والفتحات مع أعمال التجهيزات الداخلية ومجاري التكييف والتمديدات الكهربائية والأسقف يتطلب دقة في مطابقة المقاسات والمناسيب بين الداخل والخارج.",
        solution:
          "مراجعة المخططات وتنسيق المناسيب والفتحات مسبقاً بين فرق الواجهات والتجهيزات الداخلية، ومتابعة استقامة القوائم والعوارض وتثبيتها بإحكام قبل إغلاق التفاصيل.",
      },
      {
        title: "إدارة موقع مفتوح واسع وتأمين التشوينات وحركة المعدات والعمال",
        challenge:
          "العمل في موقع واسع ومفتوح يضم أوناشاً ومعدات ثقيلة وحفراً وتشوينات رمل ومواد بناء على مستويات مختلفة يرفع من مخاطر الحوادث أو إعاقة الحركة والوصول.",
        solution:
          "تنظيم مناطق التشوين والعمل ومسارات المعدات والعمال، وتأمين السقالات والفتحات ومناطق الحفر، ومتابعة إجراءات السلامة باستمرار لضمان تنفيذ آمن ومنظم.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Site preparation, reinforcing the structures and erecting scaffolding",
        points: [
          "Organizing the open site, securing the work, excavation and storage areas, and running the necessary equipment.",
          "Erecting metal and timber scaffolding on the facades and checking the straightness of the structures and openings.",
        ],
      },
      {
        title:
          "Phase 2: Installing facade grids and coordinating the interior fit-out",
        points: [
          "Fixing the facade uprights, transoms and sections and setting their levels and straightness, while keeping the protective wraps on during installation.",
          "Completing the interior fit-out and the utility, A/C and electrical runs in parallel with the facade works.",
        ],
      },
      {
        title: "Phase 3: Review, preparing for the next phases and handover",
        points: [
          "Checking the straightness of the sections and facades, securing the surrounding work areas and organizing the site.",
          "Removing waste and dismantling the scaffolding according to the work plan, and handing over the planned works to the drawings.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الموقع وتدعيم الهياكل ونصب السقالات",
        points: [
          "تنظيم الموقع المفتوح وتأمين مناطق العمل ومناطق الحفر والتشوين وتشغيل المعدات اللازمة.",
          "نصب السقالات المعدنية والخشبية على الواجهات ومراجعة استقامة الهياكل والفتحات.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تركيب شبكات الواجهات وتنسيق التجهيزات الداخلية",
        points: [
          "تثبيت قوائم وعوارض وقطاعات الواجهات وضبط مناسيبها واستقامتها مع الحفاظ على أغلفة الحماية أثناء التركيب.",
          "استكمال التجهيزات الداخلية وتمديدات المرافق والتكييف والكهرباء بالتوازي مع أعمال الواجهات.",
        ],
      },
      {
        title: "المرحلة الثالثة: المراجعة والتجهيز للمراحل التالية والتسليم",
        points: [
          "مراجعة استقامة القطاعات والواجهات وتأمين مناطق العمل المحيطة وتنظيم الموقع.",
          "رفع المخلفات وفك السقالات حسب خطة العمل وتسليم الأعمال المقررة وفق المخطط.",
        ],
      },
    ],
  },

  // put the photos in public/projects/facades-finishing-german-university-first-settlement/1.jpg … N.jpg
  images: galleryOf(slug, 23), // TODO: image count was not given, set the real number
};
