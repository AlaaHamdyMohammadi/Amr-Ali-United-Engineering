import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "aquaculture-farm-foundations-groundworks-port-said-2024";

export const fishFarmFoundationsPortSaid: ProjectItem = {
  id: "project-47", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Fish Farm Foundations - Port Said Governorate",
    ar: "أساسات مزرعة سمكية بمحافظة بورسعيد",
  },
  sector: SECTORS.industrial, // TODO: same key as projects 43 to 46, check shared.ts
  section: {
    en: "Factories",
    ar: "مصانع",
  },
  location: LOCATIONS.portSaid, // same key as project 29
  year: both("2024"),
  status: STATUS.ongoing, // TODO: the source says "in progress / completed in phases", check that STATUS has this value
  client: {
    en: "Fish farm project / Fish production and processing sector",
    ar: "مشروع مزرعة سمكية / قطاع الإنتاج والتصنيع السمكي",
  },
  area: 1200, // TODO: the source says this is an estimate that can be adjusted to the actual plan, confirm it
  duration: { en: "6 months", ar: "6 أشهر" }, // TODO: the source says this is an estimate that can be adjusted to the actual duration

  description: {
    en: "A project to build and prepare the foundations, walls and networks of a fish farm in Port Said Governorate in 2024, on an open coastal site with wide areas, ponds, corridors and facilities that support fish production. The work covered leveling and preparing the soil and sand, preparing the reinforcing steel, beams, footings and boundary walls, building cement block walls, beams and openings, carrying out timber formwork and supports during construction, laying green and white pipes and preparing the connections and outlets on the walls and floors, along with compacting and leveling the interior floors and preparing the work areas and ancillary facilities.",
    ar: "مشروع إنشاء وتجهيز أساسـات وحوائط وشبكات مزرعة سمكية بمحافظة بورسعيد عام 2024، في منطقة ساحلية ومفتوحة تمتد فيها المساحات والأحواض والممرات والمنشآت الداعمة للتشغيل السمكي. اعتمد التنفيذ على تسوية وتمهيد التربة والرمال وتجهيز حديد التسليح والكمرات والقواعد والأسوار المحيطة، وبناء حوائط البلوك الأسمنتي والكمرات والفتحات، وتنفيذ شدات خشبية وتدعيمات أثناء البناء، وتمديد مواسير خضراء وبيضاء وتجهيز التوصيلات والمخارج على الحوائط والأرضيات، إلى جانب دك وتسوية الأرضيات الداخلية وتجهيز مناطق العمل والمنشآت الملحقة.",
  },

  materials: {
    en: [
      "Reinforcing steel, concrete and timber formwork: starter bars and reinforcing bars for the foundations, beams and columns, foundation and beam concrete with bitumen waterproofing, and timber boards and joists for formwork and props",
      "Cement block and masonry mortar: concrete and cement blocks for building the boundary walls, walls, openings and columns",
      "Supply and drainage pipes and connections: green pipes with a red stripe, white pipes, elbows, joints and supply outlets fixed on the walls and floors",
      "Compaction and cutting equipment and site tools: floor compactors, cutting and fixing equipment, cables, material sacks, shovels, baskets, boots, safety equipment and reflective vests",
      "Fill, leveling and site floors: fill, leveling and strengthening of the interior floors and soil around the open work area",
    ],
    ar: [
      "حديد تسليح وخرسانة وشدات خشبية: أشاير وأسياخ حديد التسليح للأساسات والكمرات والأعمدة، وخرسانة الأساسات والكمرات والعزل الأسود، وألواح وعروق خشبية للشدات والدعامات",
      "بلوك أسمنتي ومونة بناء: بلوكات خرسانية وأسمنتية لبناء الأسوار والحوائط والفتحات والأعمدة",
      "مواسير وتوصيلات تغذية وصرف: مواسير خضراء بشريط أحمر ومواسير بيضاء وكيعان ومشتركات ومخارج تغذية مثبتة على الحوائط والأرضيات",
      "معدات دك وتقطيع وأدوات موقع: دكاك أرضيات ومعدات قطع وتثبيت وكابلات وأكياس خامات ومجارف وسلال وأحذية ومهمات سلامة وسترات عاكسة",
      "ردم وتسوية وأرضيات الموقع: ردم وتسوية وتدعيم الأرضيات الداخلية والتربة في محيط العمل المفتوح",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Working in an open coastal environment in Port Said and coordinating large areas with overhead lines",
        challenge:
          "The wide open site, exposed to wind, sunlight and coastal conditions, with overhead lines and long stretches of excavation, fill and building, demands discipline in execution and in securing the site.",
        solution:
          "Organizing the work, fill and building areas in phases, and setting the straightness of the walls, beams and formwork while observing safety requirements for the overhead and ground surroundings.",
      },
      {
        title:
          "Integrating reinforcing steel, beams and walls with pipe runs and openings",
        challenge:
          "Running the steel, beams, block work and openings at the same time as the green and white pipe routes, outlets and connections called for accurate positioning and protection from impact or damage during the work.",
        solution:
          "Fixing the pipes, joints and outlets along the required routes on the walls and floors and protecting them while the building, fill and compaction work continued.",
      },
      {
        title:
          "Leveling and compacting floors and managing storage and equipment on an active site",
        challenge:
          "The many activities, from fill and floor strengthening to block building, cutting and pipe laying, with timber, construction waste, equipment and cables on site, needed continuous organization of movement and worker safety.",
        solution:
          "Using compaction and leveling equipment, organizing the storage of block, timber and equipment, and providing safety equipment for work crews to ensure quality groundwork and smooth execution.",
      },
    ],
    ar: [
      {
        title:
          "العمل في بيئة ساحلية مفتوحة ببورسعيد وتنسيق المساحات الكبيرة مع وجود خطوط هوائية",
        challenge:
          "اتساع الموقع المفتوح وتعرضه للرياح وأشعة الشمس والظروف الساحلية، مع وجود خطوط هوائية علوية ومساحات ممتدة للحفر والردم والبناء، يتطلب انضباطاً في التنفيذ والتأمين.",
        solution:
          "تنظيم مناطق العمل والردم والبناء على مراحل، وضبط استقامة الحوائط والكمرات والشدات مع مراعاة اشتراطات السلامة والمحيط العلوي والأرضي.",
      },
      {
        title:
          "دمج حديد التسليح والكمرات والحوائط مع تمديدات المواسير والفتحات",
        challenge:
          "تزامن أعمال الحديد والكمرات والبلوك والفتحات مع مسارات المواسير الخضراء والبيضاء والمخارج والتوصيلات يتطلب دقة في التموضع والحماية من الصدمات أو التلف أثناء العمل.",
        solution:
          "تثبيت المواسير والوصلات والمخارج وفق المسارات المطلوبة على الحوائط والأرضيات وحمايتها أثناء استمرار أعمال البناء والردم والدك.",
      },
      {
        title: "تسوية ودك الأرضيات وإدارة التشوينات والمعدات في موقع نشط",
        challenge:
          "تعدد الأعمال من ردم وتدعيم للأرضيات وبناء للبلوك وتقطيع وتمديد مواسير، مع وجود خشب ومخلفات بناء ومعدات وكابلات، يستلزم تنظيماً مستمراً للحركة وسلامة العمال.",
        solution:
          "استخدام معدات الدك والتسوية وتنظيم تشوين البلوك والخشب والمعدات وتوفير مهمات السلامة لفرق العمل لضمان جودة التأسيس وسلاسة التنفيذ.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Site preparation, foundations, steel and formwork",
        points: [
          "Leveling the site and preparing the foundations, footings, reinforcing steel, beams, waterproofing and timber formwork.",
          "Storing the block, timber and materials and securing the work perimeter and the work crews.",
        ],
      },
      {
        title: "Phase 2: Building the walls, laying pipes and leveling floors",
        points: [
          "Building the block walls, beams and openings and supporting them with temporary formwork.",
          "Laying and fixing the green and white pipes and the outlets, and filling, compacting and leveling the interior floors.",
        ],
      },
      {
        title: "Phase 3: Review, completing fittings and phased handover",
        points: [
          "Checking the straightness of the walls and beams, the soundness of the pipes and connections, and the level of floor compaction and leveling.",
          "Organizing the site, removing tools and waste, and preparing the spaces for the next operational and fit-out phases.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الموقع والأساسات والحديد والشدات",
        points: [
          "تسوية الموقع وتجهيز الأساسات والقواعد وحديد التسليح والكمرات والعزل والشدات الخشبية.",
          "تشوين البلوك والخشب والخامات وتأمين محيط العمل وفرق التنفيذ.",
        ],
      },
      {
        title: "المرحلة الثانية: بناء الحوائط وتمديد المواسير وتسوية الأرضيات",
        points: [
          "بناء حوائط البلوك والكمرات والفتحات وتدعيمها بالشدات المؤقتة.",
          "تمديد وتثبيت المواسير الخضراء والبيضاء والمخارج، وردم ودك وتسوية الأرضيات الداخلية.",
        ],
      },
      {
        title: "المرحلة الثالثة: المراجعة واستكمال التجهيزات والتسليم المرحلي",
        points: [
          "فحص استقامة الحوائط والكمرات وسلامة المواسير والوصلات ومستوى دك وتسوية الأرضيات.",
          "تنظيم الموقع ورفع الأدوات والمخلفات وتجهيز المساحات للمراحل التشغيلية والتجهيزية التالية.",
        ],
      },
    ],
  },

  // put the photos in public/projects/aquaculture-farm-foundations-groundworks-port-said-2024/1.jpg … N.jpg
  images: galleryOf(slug, 5), // TODO: image count was not given, set the real number
};
