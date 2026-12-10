import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "marine-fishing-building-port-said";

export const marineFishingBuildingPortSaid: ProjectItem = {
  id: "project-51",
  slug,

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

  area: 450, // Estimated area - confirm against actual drawings
  duration: {
    en: "4 months",
    ar: "4 أشهر",
  }, // Estimated duration - confirm actual execution period

  description: {
    en: "A comprehensive project to construct, equip and develop a building dedicated to marine fishing in Port Said in 2023, located directly along the waterfront and marine quay amid fishing boats, vessels and surrounding port facilities. The execution began with preparing the concrete foundation and platform, leveling the sand and surrounding ground, followed by erecting the structural steel framework, including columns, beams, rafters, purlins and diagonal bracing members. Welding and steel connection works were carefully carried out, with close inspection of welded joints to ensure structural stability and durability under marine environmental conditions. The scope also included storing, preparing and cutting corrugated metal roofing and cladding panels in light, beige, grey and white finishes, preparing insulation materials and internal partition elements, and coordinating window and entrance openings. Electrical cables and connections were also arranged throughout the site, while construction activities continued during both daytime and nighttime shifts using artificial lighting, ladders, welding machines, cutting equipment and material-handling tools, with safety measures maintained in an active marine environment.",

    ar: "مشروع متكامل لإنشاء وتجهيز وتطوير مبنى مخصص للصيد البحري بمحافظة بورسعيد عام 2023، في موقع بحري مباشر على حافة المياه والرصيف البحري وسط حركة مراكب الصيد والسفن والمنشآت والمرافق البحرية المحيطة. بدأت الأعمال بتجهيز القاعدة والمنصة الخرسانية وتسوية الرمال والمحيط، ثم إقامة الهيكل الإنشائي المعدني المكون من الأعمدة والكمرات والروافد والمراين والتدعيمات القطرية. وتم تنفيذ أعمال اللحام وربط القطاعات المعدنية بدقة، مع فحص الوصلات ونقاط اللحام لضمان ثبات المنشأ ومتانته في مواجهة الظروف والعوامل البيئية البحرية. كما شمل نطاق العمل تشوين وتجهيز وتقطيع ألواح التغطية والتكسية المعدنية المضلعة باللونين الفاتح والبيج والرمادي والأبيض، وتجهيز عناصر العزل والتقسيمات الداخلية وتنسيق فتحات النوافذ والمداخل. وتم كذلك تنظيم الكابلات والتوصيلات الكهربائية داخل الموقع، مع استمرار أعمال التنفيذ بنظام الورديات النهارية والليلية باستخدام الإضاءة الصناعية والسلالم وماكينات اللحام ومعدات القطع وأدوات مناولة الخامات، مع مراعاة إجراءات السلامة داخل بيئة بحرية نشطة.",
  },

  materials: {
    en: [
      "Structural steel sections and welding materials: steel columns, beams, rafters, purlins and diagonal bracing members, together with welding wires, electrodes and accurately executed and inspected welded connections",

      "Corrugated metal roofing, cladding and insulation systems: light beige, grey and white corrugated metal sheets, roofing and cladding panels, insulation elements and internal and external lining materials prepared and cut according to the required openings and dimensions",

      "Concrete foundations, flooring and quay backfill: defined concrete foundation and platform slab, concrete base and floor elements, and soil and sand backfilling and support around the building foundation and marine quay",

      "Ladders, welding and cutting equipment and electrical connections: elevated wooden and metal ladders, welding machines, metal cutting saws, orange and black electrical connection cables, wooden and metal storage drums and material-handling equipment",

      "Site safety equipment and lighting: reflective safety vests, portable lighting and floodlights for nighttime work, auxiliary materials, bottles and containers, construction waste and organized material storage around the marine work area",
    ],

    ar: [
      "قطاعات وهياكل حديدية ومواد لحام: أعمدة وكمرات وروافد ومراين وتدعيمات قطرية من الحديد والصلب، بالإضافة إلى أسلاك وإلكترودات اللحام والوصلات ونقاط الربط الملحومة والمنفذة والمفحوصة بدقة",

      "ألواح تغطية وتكسية معدنية مضلعة وأنظمة عزل: ألواح معدنية مضلعة باللون الفاتح والبيج والرمادي والأبيض، وألواح التغطية والتكسية وعناصر العزل والتبطين الداخلي والخارجي المجهزة والمقطعة وفق الفتحات والمقاسات المطلوبة",

      "قواعد وأرضيات خرسانية وأعمال ردم الرصيف: قواعد ومنصة وبلاطة خرسانية محددة المحيط، وعناصر القاعدة والأرضيات الخرسانية، وأعمال الردم والتدعيم الترابي والرملي حول أساسات المبنى والرصيف البحري",

      "سلالم ومعدات لحام وقطع وتوصيلات كهربائية: سلالم خشبية ومعدنية مرتفعة، وماكينات لحام ومناشير قطع معدنية، وكابلات توصيل كهربائية باللونين البرتقالي والأسود، وبراميل وتشوينات خشبية ومعدنية ومعدات مناولة الخامات",

      "مهمات سلامة وإضاءة الموقع: سترات سلامة عاكسة وكشافات ووحدات إضاءة للعمل الليلي، ومواد مساعدة وعبوات وحاويات ومخلفات تنفيذ وتجهيزات تشوين منظمة في محيط منطقة العمل البحرية",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Executing construction works in an open marine environment along the waterfront in Port Said, exposed to humidity, salinity, wind and vessel movement",

        challenge:
          "The building site was located directly along the water's edge and marine quay, surrounded by fishing boats, vessels and continuous marine activity. Exposure to wind, humidity, salt, sand and construction debris created challenges for structural stability, material protection and workforce safety, particularly in work areas close to the waterfront and quay.",

        solution:
          "Accurately setting out the concrete foundation and steel structure axes and dimensions, securing the structural components and connections, organizing the storage of steel sections, roofing panels and equipment, and maintaining reflective safety vests and secured work zones around areas close to the water and marine quay.",
      },

      {
        title:
          "Maintaining steel framework alignment and welding accuracy during elevated daytime and nighttime construction activities",

        challenge:
          "Assembling and connecting steel columns, beams, rafters, purlins and diagonal bracing members within an open structural framework required accurate alignment and reliable welded connections. Carrying out welding at elevated levels using ladders, together with nighttime operations under artificial lighting, added further requirements for visibility, safe access and welding quality control.",

        solution:
          "Executing welding and steel connection works according to the specified levels, dimensions and angles, carefully inspecting welded joints and connection points, and using stable ladders and suitable lighting equipment to support safe and accurate installation during both daytime and nighttime shifts.",
      },

      {
        title:
          "Coordinating roofing, cladding, internal partitions and openings with electrical cables and equipment in an active marine construction site",

        challenge:
          "The simultaneous preparation and installation of metal roofing and cladding panels, insulation materials, internal partitions and window and entrance openings took place alongside electrical cables, cutting and welding equipment, stored timber, sand and construction materials. This required continuous site organization to maintain access, coordinate installation activities and prevent damage to materials and completed work.",

        solution:
          "Accurately cutting and preparing the metal panels and required openings, organizing cable routes and equipment locations, arranging timber and stored materials inside and outside the building, and continuously monitoring the assembly, alignment and finishing of the roofing and partitions until the building was ready to serve the marine fishing sector.",
      },
    ],

    ar: [
      {
        title:
          "تنفيذ الأعمال الإنشائية في بيئة بحرية مفتوحة على حافة المياه ببورسعيد ومعرضة للرطوبة والملوحة والرياح وحركة المراكب",

        challenge:
          "يقع موقع المبنى مباشرة على حافة المياه والرصيف البحري وسط مراكب الصيد والسفن وحركة بحرية مستمرة، مع التعرض للرياح والرطوبة والأملاح والرمال ومخلفات التنفيذ. وقد فرضت هذه الظروف تحديات تتعلق بثبات الهيكل الإنشائي وحماية الخامات وتأمين سلامة الأفراد، خاصة في مناطق العمل القريبة من حافة المياه والرصيف البحري.",

        solution:
          "ضبط محاور وأبعاد القاعدة الخرسانية والهيكل المعدني بدقة وتأمين العناصر الإنشائية والوصلات، وتنظيم تشوين القطاعات الحديدية وألواح التغطية والمعدات، مع الالتزام بارتداء سترات السلامة العاكسة وتأمين مناطق العمل القريبة من المياه والرصيف البحري.",
      },

      {
        title:
          "الحفاظ على استقامة الهيكل المعدني ودقة أعمال اللحام أثناء التنفيذ على ارتفاعات خلال الورديات النهارية والليلية",

        challenge:
          "تطلب تجميع وربط الأعمدة والكمرات والروافد والمراين والتدعيمات القطرية داخل الهيكل المعدني المفتوح تحقيق استقامة دقيقة وجودة موثوقة لوصلات اللحام. كما أن تنفيذ أعمال اللحام على ارتفاعات باستخدام السلالم، بالتزامن مع العمل الليلي تحت الإضاءة الصناعية، أضاف متطلبات تتعلق بوضوح الرؤية وتأمين الوصول والتحكم في جودة اللحام.",

        solution:
          "تنفيذ أعمال اللحام وربط القطاعات المعدنية وفق المناسيب والأبعاد والزوايا المحددة، مع فحص الوصلات ونقاط اللحام بعناية، واستخدام سلالم ثابتة وكشافات إضاءة مناسبة لدعم التركيب الآمن والدقيق خلال فترات العمل النهارية والليلية.",
      },

      {
        title:
          "تنسيق أعمال التغطية والتكسية والتقسيمات الداخلية والفتحات مع الكابلات والمعدات داخل موقع بحري نشط",

        challenge:
          "تزامن تجهيز وتركيب ألواح التغطية والتكسية المعدنية ومواد العزل والتقسيمات الداخلية وفتحات النوافذ والمداخل مع وجود كابلات كهربائية ومعدات قطع ولحام وأخشاب ورمال وخامات مشونة، وهو ما تطلب تنظيماً مستمراً للموقع للحفاظ على سهولة الحركة وتنسيق أنشطة التركيب وتجنب تلف الخامات والأعمال المنفذة.",

        solution:
          "تقطيع وتجهيز ألواح التغطية المعدنية والفتحات المطلوبة بدقة، وتنظيم مسارات الكابلات ومواقع المعدات، وترتيب الأخشاب والخامات المشونة داخل المبنى وخارجه، مع المتابعة المستمرة لتجميع وتثبيت وضبط استقامة أعمال التغطية والتقسيمات حتى الوصول إلى جاهزية المبنى لخدمة قطاع الصيد البحري.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Site preparation, concrete foundation and erection and welding of the steel structure",

        points: [
          "Inspecting the marine site in Port Said, preparing the concrete foundation and platform, leveling the surrounding ground and sand, and securing the work area along the waterfront.",

          "Erecting and assembling the steel columns, beams, rafters, purlins and bracing members, carrying out welding works during daytime and nighttime shifts using ladders, welding equipment and artificial lighting, and inspecting the welded connection points.",
        ],
      },

      {
        title:
          "Phase 2: Material storage and preparation, metal roofing and cladding installation, internal partitions and openings",

        points: [
          "Transporting and storing the metal roofing and cladding panels, cutting and preparing the insulation and internal partition materials, and organizing the required electrical cables, connections and installation equipment.",

          "Installing the metal roofing, cladding and insulation elements, preparing the internal spaces and partitions, and setting out the window and entrance openings while maintaining accurate alignment and secure fixing.",
        ],
      },

      {
        title:
          "Phase 3: Final alignment, cleaning, inspection and project handover",

        points: [
          "Reviewing the alignment of the steel framework, roofing, cladding, partitions and openings, and checking the integrity of welded connections and electrical cables throughout the marine site.",

          "Removing equipment, ladders, cables and construction waste, organizing the quay surroundings and entrances, and handing over the completed building ready for operation within the marine fishing sector.",
        ],
      },
    ],

    ar: [
      {
        title:
          "المرحلة الأولى: تجهيز الموقع والقاعدة الخرسانية وإقامة وتلحيم الهيكل المعدني",

        points: [
          "معاينة الموقع البحري بمحافظة بورسعيد وتجهيز القاعدة والمنصة الخرسانية وتسوية الرمال والمحيط وتأمين منطقة العمل على حافة المياه.",

          "نصب وتجميع الأعمدة والكمرات والروافد والمراين وتدعيمات الهيكل المعدني، وتنفيذ أعمال اللحام خلال الورديات النهارية والليلية باستخدام السلالم ومعدات اللحام والإضاءة الصناعية، مع فحص نقاط ووصلات اللحام.",
        ],
      },

      {
        title:
          "المرحلة الثانية: تشوين وتجهيز الخامات وتركيب التغطية والتكسية المعدنية وتنفيذ التقسيمات الداخلية والفتحات",

        points: [
          "نقل وتشوين ألواح التغطية والتكسية المعدنية وتقطيع وتجهيز عناصر العزل والتقسيم الداخلي، وتنظيم الكابلات والتوصيلات الكهربائية ومعدات التركيب المطلوبة.",

          "تركيب ألواح التغطية والتكسية المعدنية وعناصر العزل وتجهيز الفراغات والتقسيمات الداخلية وتحديد فتحات النوافذ والمداخل مع الحفاظ على دقة الاستقامة والتثبيت الآمن.",
        ],
      },

      {
        title: "المرحلة الثالثة: الضبط النهائي والتنظيف والمراجعة والتسليم",

        points: [
          "مراجعة استقامة الهيكل المعدني وأعمال التغطية والتكسية والتقسيمات والفتحات، وفحص سلامة الوصلات الملحومة والكابلات الكهربائية في مختلف مناطق الموقع البحري.",

          "رفع المعدات والسلالم والكابلات ومخلفات التنفيذ، وتنظيم محيط الرصيف والمداخل، وتسليم المبنى بعد استكمال الأعمال ليكون جاهزاً للتشغيل ضمن قطاع الصيد البحري.",
        ],
      },
    ],
  },

  // Put the photos in public/projects/marine-fishing-building-port-said/1.jpg … N.jpg
  images: galleryOf(slug, 21), // TODO: replace 32 with the actual image count
};
