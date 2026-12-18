import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "marine-industries-metal-building-port-said";

export const marineIndustriesMetalBuildingPortSaid: ProjectItem = {
  id: "project-49", // TODO: make sure this id is not already used
  slug,
  //   typeKey: "buildings",
  //   sectionKey: "factories",

  title: {
    en: "Marine Industries Metal Building - Port Said",
    ar: "إنشاء مبنى انشاءات معدنية للصناعات البحرية ببورسعيد",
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
  area: 650, // TODO: the source says this is an estimate, confirm it
  duration: { en: "5 months", ar: "5 أشهر" }, // TODO: the source says this is an estimate

  description: {
    en: "A complete project to build, fit out and develop a metal-construction building for marine industries in Port Said in 2022, on a coastal site facing the water, the marine quay and the surrounding coastal facilities. Execution relied on erecting the interior and exterior walls and partitions from insulated, vertically ribbed metal panels, and running pipes, cables, flexible colored hoses and electrical wires through carefully planned openings in the walls and ceilings, then laying the sand, mortar and ceramic layers for the floors, rooms and bathrooms and fitting the skirting. The work also covered lining the interior ceilings with reflective silver thermal insulation, fixing strips and metal rails, installing the square suspended-ceiling grids and flat lighting units and testing the lighting and wiring, preparing the window and interior and exterior door openings, running the green and drainage pipes inside and out and fitting the sanitary ware, toilet, floor drains and bidet sprays, through to final cleaning and finishing in an open marine environment.",
    ar: "مشروع متكامل لإنشاء وتجهيز وتطوير مبنى انشاءات معدنية مخصص للصناعات البحرية بمحافظة بورسعيد عام 2022، في موقع ساحلي مباشر مطل على المياه والرصيف البحري والمنشآت الساحلية المحيطة. اعتمد التنفيذ على إقامة الحوائط والقواطع الداخلية والخارجية من الألواح المعدنية المعزولة ذات التضليع الرأسي وتفريغ وتمرير المواسير والكابلات والخراطيم المرنة والملونة والأسلاك الكهربائية عبر فتحات مدروسة في الحوائط والأسقف، ثم تنفيذ طبقات الرمل والمونة والسيراميك للأرضيات والغرف والدورات الصحية وتركيب الوزرات. كما شمل العمل معالجة وتبطين الأسقف الداخلية بطبقات عزل حراري عاكسة فضية وشرائط تثبيت وقضبان معدنية، وتركيب شبكات الأسقف المعلقة المربعة ووحدات الإنارة المسطحة المضيئة واختبار الإضاءة والأسلاك، وتجهيز فتحات النوافذ والأبواب الداخلية والخارجية وتمديد المواسير الخضراء والصرف الخارجية والداخلية وتركيب الأدوات الصحية والمرحاض والصفايات والشطافات وصولاً إلى النظافة والتشطيب النهائي في بيئة بحرية مفتوحة.",
  },

  materials: {
    en: [
      "Insulated metal wall and partition panels: vertically ribbed metal panels with a yellow/foam insulation layer inside, vertical and horizontal joints and connectors, and metal posts and fixing sections to form the walls, rooms, corridors, entrances and openings",
      "Ceiling insulation and lining materials: rolls of silver reflective insulating paper against heat and marine heat, yellow and clear fixing strips, and metal frames and channels to support the ceiling and prepare the suspended ceilings",
      "Ceramic tiles, flooring, skirting and adhesives: light ceramic tiles for the floors, rooms and entrances and beige ceramic tiles for the bathroom with matching skirting, plus leveling sand and cement mortar",
      "Electrical runs, pipes, hoses and cables: white and orange flexible hoses, electrical cables and wires in blue, red, black, brown, yellow and yellow-green, switches and electrical points, and green pipes with a red stripe and white pipes for supply and drainage outside and inside the building",
      "Suspended-ceiling grids and lighting units: square white suspended-ceiling tiles within a metal grid, and recessed square lighting units and linear lamps with lighting tests",
      "Sanitary ware and bathroom supplies: an integrated white toilet, valves, mixers and water connections, a metal floor drain, and a white bidet spray with a flexible hose",
      "Ladders, equipment and execution and safety tools: wooden and metal ladders for ceiling work, a spirit level, hammer, leveling rulers and ceramic offcuts, power cables, cleaning cloths, and lifting and handling equipment",
    ],
    ar: [
      "ألواح حوائط وقواطع معدنية معزولة: ألواح معدنية مضلعة رأسياً مع طبقة عزل داخلية صفراء/فوم، وفواصل ووصلات رأسية وأفقية وقوائم ومقاطع تثبيت معدنية لتكوين الحوائط والغرف والممرات والمداخل والفتحات",
      "مواد عزل وتبطين الأسقف: لفائف ورق عازل فضي عاكس للحرارة والحرارة البحرية، وشرائط تثبيت صفراء وشفافة، وهياكل ومجاري معدنية لتدعيم السقف وتجهيز الأسقف المعلقة",
      "بلاط سيراميك وأرضيات ووزرات ومواد لصق: بلاط سيراميك فاتح للأرضيات والغرف والمداخل وبلاط سيراميك بيج لدورة المياه مع وزرات متناسقة، ورمال تسوية ومونة أسمنتية",
      "تمديدات كهربائية ومواسير وخراطيم وكابلات: خراطيم مرنة بيضاء وبرتقالية وكابلات وأسلاك كهربائية زرقاء وحمراء وسوداء وبنية وصفراء وصفراء-خضراء، ومفاتيح ونقاط كهربائية ومواسير خضراء بشريط أحمر وبيضاء للتغذية والصرف خارج وداخل المبنى",
      "شبكات أسقف معلقة ووحدات إنارة: بلاطات أسقف معلقة بيضاء مربعة ضمن شبكة معدنية، ووحدات إنارة مربعة غاطسة ومصابيح طولية مع اختبارات إضاءة",
      "أدوات صحية ومستلزمات دورات المياه: مرحاض أبيض متكامل، ومحابس وخلاطات وتوصيلات مياه، وصفاية أرضية معدنية، وشطاف أبيض بخرطوم مرن",
      "سلالم ومعدات وأدوات تنفيذ وسلامة: سلالم خشبية ومعدنية للعمل في الأسقف، وميزان مياه ومطرقة ومساطر تسوية وقطع سيراميك، وكابلات تشغيل وأقمشة تنظيف ومعدات رفع وتشوين",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Running the electrical, mechanical and plumbing runs through insulated metal panels and partitions without weakening the insulation or spoiling the facades",
        challenge:
          "Bundles of white and orange hoses, cables, wires, connectors and green pipes passing through the insulated metal walls, ceilings and entrances call for precise openings and protection from sharp edges, moisture and salinity in a marine environment.",
        solution:
          "Cutting organized openings and gathering and fixing the cables, hoses and pipes with suitable clips, insulators and ties, while setting the routes of the green and white pipes and connectors on the walls, floors and exterior and interior surfaces.",
      },
      {
        title:
          "Laying sand, mortar, ceramic and skirting layers inside closed metal spaces that are easily soiled by soil and contaminants",
        challenge:
          "Fixing ceramic tiles and skirting over layers of sand and mortar inside rooms, corridors and bathrooms enclosed by metal panels exposes the floors and lower walls to moisture, dust, mortar residue and dirt during the work.",
        solution:
          "Leveling the sand and mortar layers with a spirit level and suitable tools, fixing the ceramic and skirting accurately, and carrying out continuous wiping and cleaning of the ceramic, surfaces and entrances until the building is ready.",
      },
      {
        title:
          "Combining thermal insulation, suspended ceilings, lighting and window and door openings on an open coastal site in Port Said",
        challenge:
          "Lining the ceilings with silver insulation and frames goes on at the same time as fixing the suspended-ceiling tiles and lighting, with the service networks left in place and the window and door openings still incomplete, on an open marine site exposed to wind, humidity and salts.",
        solution:
          "Fixing the silver insulation layers, frames and suspended ceilings tightly, distributing and testing the lighting units and wiring accurately, and coordinating the window and door openings, drainage channels and the concrete floors around the building on the sea frontage.",
      },
    ],
    ar: [
      {
        title:
          "تمرير التمديدات الكهربائية والميكانيكية والصحية عبر ألواح وقواطع معدنية معزولة دون إضعاف العزل أو تشويه الواجهات",
        challenge:
          "مرور حزم الخراطيم البيضاء والبرتقالية والكابلات والأسلاك والوصلات والمواسير الخضراء عبر الحوائط المعدنية المعزولة والأسقف والمداخل يستلزم فتحات دقيقة وحماية من الحواف الحادة والرطوبة والملوحة في بيئة بحرية.",
        solution:
          "تنفيذ فتحات منظمة وتجميع وتثبيت الكابلات والخراطيم والمواسير بمشابك وعوازل وأربطة مناسبة، مع ضبط مسارات المواسير الخضراء والبيضاء والوصلات على الحوائط والأرضيات والأسطح الخارجية والداخلية.",
      },
      {
        title:
          "تنفيذ طبقات الرمل والمونة والسيراميك والوزرات داخل فراغات معدنية مغلقة وقابلة للتلوث بالتربة والملوثات",
        challenge:
          "تركيب بلاط السيراميك والوزرات فوق طبقات الرمل والمونة داخل غرف وممرات ودورات مياه محاطة بألواح معدنية يعرض الأرضيات والحوائط السفلى للرطوبة والأتربة وبقايا المونة والاتساخ أثناء العمل.",
        solution:
          "ضبط استواء وتسوية طبقات الرمل والمونة باستخدام ميزان المياه والأدوات المناسبة، وتركيب السيراميك والوزرات بدقة، وتنفيذ أعمال المسح والتنظيف المستمر للسيراميك والأسطح والمداخل حتى الوصول للجاهزية.",
      },
      {
        title:
          "دمج العزل الحراري والأسقف المعلقة والإنارة وفتحات النوافذ والأبواب في موقع ساحلي مفتوح ببورسعيد",
        challenge:
          "تزامن تبطين الأسقف بالعزل الفضي والهياكل مع تركيب بلاطات الأسقف المعلقة والإنارة وترك شبكات الخدمات ووجود فتحات نوافذ وأبواب غير مكتملة في موقع بحري مفتوح معرض للرياح والرطوبة والأملاح.",
        solution:
          "تثبيت طبقات العزل الفضي والهياكل والأسقف المعلقة بإحكام، وتوزيع واختبار وحدات الإنارة والأسلاك بدقة، وتنسيق فتحات النوافذ والأبواب ومجاري الصرف والأرضيات الخرسانية المحيطة بالمبنى على الواجهة البحرية.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Erecting the metal structure, insulation, and groundwork for the runs and openings",
        points: [
          "Installing the insulated metal panel walls and partitions, marking out the door and window openings, and lining the ceilings with silver thermal insulation layers and fixing strips.",
          "Running and laying the groundwork for the hoses, cables, electrical wires and the green and white pipes inside the walls and ceilings and on the exterior walls.",
        ],
      },
      {
        title:
          "Phase 2: Flooring and ceramic, suspended ceilings, and lighting and sanitary ware",
        points: [
          "Leveling the sand and mortar and fixing ceramic tiles and skirting in the rooms, corridors and bathrooms while keeping the joints straight.",
          "Installing the suspended-ceiling grids and tiles and the square and linear lighting units, connecting and testing the lighting and wiring, and fitting the toilet, floor drain, bidet spray and the water and drainage connections.",
        ],
      },
      {
        title: "Phase 3: Completion, cleaning, testing and final handover",
        points: [
          "Completing the closing of the suspended-ceiling tiles and openings and securing the connection points, the exterior facades, and the entrances and corridors facing the sea.",
          "Removing debris, mortar residue and dust, cleaning the floors, ceramic and surfaces, and reviewing the building's readiness for operation in marine industries.",
        ],
      },
    ],
    ar: [
      {
        title:
          "المرحلة الأولى: إقامة المنشأ المعدني، العزل، وتأسيس التمديدات والفتحات",
        points: [
          "تركيب حوائط وقواطع الألواح المعدنية المعزولة وتحديد فتحات الأبواب والنوافذ وتبطين الأسقف بطبقات العزل الحراري الفضي وشرائط التثبيت.",
          "تمرير وتأسيس الخراطيم والكابلات والأسلاك الكهربائية والمواسير الخضراء والبيضاء داخل الحوائط والأسقف وعلى الجدران الخارجية.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تركيب الأرضيات والسيراميك، الأسقف المعلقة، والإنارة والأدوات الصحية",
        points: [
          "تسوية الرمال والمونة وتركيب بلاط السيراميك والوزرات في الغرف والممرات ودورات المياه مع الحفاظ على استقامة الفواصل.",
          "تركيب شبكات وبلاطات الأسقف المعلقة ووحدات الإنارة المربعة والطولية وتوصيل واختبار الإضاءة والأسلاك، وتركيب المرحاض والصفاية والشطاف وتوصيلات المياه والصرف.",
        ],
      },
      {
        title:
          "المرحلة الثالثة: الاستكمال، التنظيف، الاختبار، والتسليم النهائي",
        points: [
          "استكمال إغلاق بلاطات الأسقف المعلقة والفتحات وتأمين نقاط التوصيل والواجهات الخارجية والمداخل والممرات المطلة على البحر.",
          "إزالة المخلفات وبقايا المونة والأتربة وتنظيف الأرضيات والسيراميك والأسطح ومراجعة جاهزية المبنى للتشغيل في الصناعات البحرية.",
        ],
      },
    ],
  },

  // put the photos in public/projects/marine-industries-metal-building-port-said/1.jpg … N.jpg
  images: galleryOf(slug, 32), // TODO: image count was not given, set the real number
};
