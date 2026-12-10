import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "electronics-factory-facades-first-settlement-cairo";

export const electronicsFactoryFacadesFirstSettlement: ProjectItem = {
  id: "project-50", // TODO: make sure this id is not already used
  slug,

  title: {
    en: "Electronics Factory Facades - First Settlement Industrial Zone, Cairo",
    ar: "تنفيذ وتطوير واجهات مصنع الإلكترونيات بالمنطقة الصناعية بالتجمع الأول",
  },

  sector: SECTORS.industrial,
  section: {
    en: "Production Lines",
    ar: "خطوط إنتاج",
  },

  location: LOCATIONS.newCairo,
  year: both("2023"),
  status: STATUS.completed,

  client: {
    en: "Electronics Factory / Electronic Industries and Production Lines Sector",
    ar: "مصنع الإلكترونيات / قطاع الصناعات الإلكترونية وخطوط الإنتاج",
  },

  area: 2800, // Estimated area - confirm against the actual drawings
  duration: {
    en: "7 months",
    ar: "7 أشهر",
  }, // Estimated duration - confirm actual execution period

  description: {
    en: "A comprehensive project to execute, develop and finish the exterior facades of a multi-storey electronics factory in the First Settlement Industrial Zone, Cairo, in 2023. The project started with the existing reinforced concrete structure, red-brick and concrete-block walls, and preliminary openings, progressing through the installation of the exterior cladding system and reflective glass facades to the completion of the modern industrial building. The architectural development transformed the exposed concrete and masonry elevations into coordinated contemporary facades combining dark and light grey aluminum composite cladding panels across the main elevations, columns, beams, horizontal bands and architectural cornices, with large blue reflective glass sections extending across multiple floors and corners. The scope also included preparing and finishing the lower facade areas, entrances, metal gates, perimeter walls, ramps and curbs, as well as installing multi-level metal scaffolding around the building, organizing the storage and handling of cladding panels, glass and construction equipment, and coordinating site operations within an active industrial environment surrounded by factories, vehicles and transport facilities.",

    ar: "مشروع متكامل لتنفيذ وتطوير وتشطيب الواجهات الخارجية لمبنى مصنع الإلكترونيات متعدد الأدوار بالمنطقة الصناعية بالتجمع الأول بمحافظة القاهرة عام 2023، بدءاً من الهيكل الإنشائي الخرساني القائم وأعمال البناء بالطوب الأحمر والبلوك الأسمنتي والفتحات الأولية، وصولاً إلى تنفيذ أنظمة التكسية الخارجية وتركيب الواجهات الزجاجية العاكسة واستكمال التشطيبات النهائية للمبنى الصناعي الحديث. اعتمد التطوير المعماري على تحويل الواجهات الخرسانية والطوبية المفتوحة إلى واجهات حديثة متناسقة تجمع بين ألواح الكلادينج الألومنيوم المركب باللونين الرمادي الداكن والرمادي الفاتح على الواجهات الرئيسية والأعمدة والكمرات والأشرطة الأفقية والكرانيش المعمارية، مع قطاعات زجاجية كبيرة باللون الأزرق العاكس ممتدة عبر عدة أدوار وزوايا المبنى. كما شمل نطاق العمل تجهيز وتشطيب المناطق السفلية للواجهات والمداخل والبوابات المعدنية والأسوار المحيطة والمنحدرات والبردورات، بالإضافة إلى نصب السقالات المعدنية متعددة المستويات حول المبنى، وتنظيم أعمال تشوين ونقل ألواح الكلادينج والزجاج ومعدات التنفيذ، وتنسيق أعمال الموقع داخل بيئة صناعية نشطة تحيط بها المصانع والمركبات ووسائل النقل.",
  },

  materials: {
    en: [
      "Aluminum composite cladding panels: exterior-grade aluminum composite panels in dark and light grey finishes, used for the main and side elevations, columns, beams, architectural cornices, horizontal bands, lower facade areas and vertical and horizontal joints",

      "Blue reflective glass facades and framing systems: large-format blue reflective glass panels extending across multiple floors and building corners, with associated framing, supporting sections, glass preparation, cutting and installation accessories",

      "Reinforced concrete, masonry, perimeter walls and external works: multi-storey reinforced concrete structural elements, red-brick and concrete-block walls, perimeter walls and metal gates, lower facade structures, ramps, concrete entrance floors and curbs finished in yellow, grey and black",

      "Metal scaffolding and installation equipment: multi-level metal scaffolding surrounding the building elevations, cutting and fixing equipment, welding tools, toolboxes, installation accessories, extension cables and electrical connections",

      "Site safety equipment and material storage: reflective safety vests, protective helmets and workwear for installation teams, wooden pallets, packaged and protected cladding and glass materials, and organized storage areas across the industrial site's concrete and unpaved surfaces",
    ],

    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية من الألومنيوم المركب باللونين الرمادي الداكن والرمادي الفاتح، مستخدمة في الواجهات الرئيسية والجانبية والأعمدة والكمرات والكرانيش المعمارية والأشرطة الأفقية والمناطق السفلية والفواصل الرأسية والأفقية",

      "واجهات زجاجية زرقاء عاكسة وأنظمة الإطارات: ألواح زجاجية كبيرة باللون الأزرق العاكس ممتدة عبر عدة أدوار وزوايا المبنى، مع القطاعات والإطارات الحاملة ومستلزمات تجهيز وتقطيع وتركيب الزجاج وملحقات التثبيت",

      "عناصر خرسانية وأعمال مباني وأسوار وأعمال خارجية: عناصر إنشائية من الخرسانة المسلحة متعددة الأدوار، وحوائط من الطوب الأحمر والبلوك الأسمنتي، وأسوار محيطة وبوابات معدنية وهياكل الواجهات السفلية، ومنحدرات وأرضيات خرسانية للمداخل وبردورات بتشطيبات باللون الأصفر والرمادي والأسود",

      "سقالات معدنية ومعدات تركيب وتنفيذ: سقالات معدنية متعددة المستويات حول واجهات المبنى، ومعدات قطع وتثبيت وأدوات لحام وصناديق عدد وملحقات تركيب وكابلات تمديد وتوصيلات كهربائية",

      "مهمات السلامة وتشوينات الخامات بالموقع: سترات سلامة عاكسة وخوذات واقية وملابس عمل لفرق التركيب، وطباليات خشبية وتشوينات مغلفة ومحمية لألواح الكلادينج والزجاج ومناطق تخزين منظمة على الأسطح الخرسانية وغير الممهدة بالموقع الصناعي",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Transforming an exposed multi-storey concrete and masonry structure into an integrated modern cladding and glass facade system",

        challenge:
          "The existing building consisted of three levels with wide openings, exposed reinforced concrete columns and beams, red-brick and concrete-block walls, and preliminary service openings. Converting these unfinished elevations into a coordinated exterior facade required accurate alignment of the supporting framework, secure fixing of the cladding and glass panels, and consistent detailing across large surfaces, multiple floors and building corners.",

        solution:
          "Preparing accurately aligned supporting frameworks and fixing points on the existing structural elements, then coordinating the installation of dark and light grey aluminum composite panels with the blue reflective glass sections through organized execution sequences, while maintaining consistent horizontal and vertical lines, joint spacing, facade alignment and corner details.",
      },

      {
        title:
          "Executing elevated facade installations in an active industrial environment with exposed site conditions and material storage",

        challenge:
          "Installing facade materials at multiple heights using scaffolding within the First Settlement Industrial Zone involved exposure to direct sunlight, wind and dust, alongside vehicle and truck movement, partially unpaved roads, neighboring industrial buildings and large quantities of stored materials and equipment. These conditions required continuous site coordination, safe access and controlled material handling without obstructing industrial traffic.",

        solution:
          "Installing stable and secured multi-level metal scaffolding around the building, organizing dedicated storage and handling areas for cladding panels, glass and installation equipment away from vehicle and entrance routes, and coordinating work sequences with appropriate personal protective equipment and continuous site safety measures until the facade installations were completed.",
      },

      {
        title:
          "Integrating entrances, metal gates, service openings and ground-level external works with the modern factory facade",

        challenge:
          "The ground-floor areas included metal gates, side entrances, ventilation and service openings, perimeter walls, ramps and lower-level structures. Integrating these functional elements with the upper cladding and reflective glass facade required careful coordination of architectural appearance, access requirements and the movement of personnel and industrial materials without interfering with factory operations or production-line access.",

        solution:
          "Coordinating the lower facade cladding, entrances, metal gates, ramps, perimeter walls and curbs with the upper grey cladding and blue reflective glass system, while completing the necessary finishing and alignment works around service openings and access points to achieve a consistent industrial appearance and functional building entrances.",
      },
    ],

    ar: [
      {
        title:
          "تحويل الهيكل الخرساني والطوبي المكشوف متعدد الأدوار إلى نظام متكامل من واجهات الكلادينج والزجاج الحديثة",

        challenge:
          "كان المبنى القائم يتكون من ثلاثة مستويات تضم فتحات واسعة وأعمدة وكمرات خرسانية ظاهرة وحوائط من الطوب الأحمر والبلوك الأسمنتي وفتحات خدمات أولية. وقد تطلب تحويل هذه الواجهات غير المكتملة إلى واجهات خارجية متناسقة ضبط استقامة الهياكل الحاملة بدقة، وتأمين تثبيت ألواح الكلادينج والزجاج، والحفاظ على انتظام التفاصيل المعمارية عبر المساحات الكبيرة والأدوار المتعددة وزوايا المبنى.",

        solution:
          "تجهيز الهياكل الحاملة ونقاط التثبيت بدقة على العناصر الإنشائية القائمة، ثم تنسيق تركيب ألواح الألومنيوم المركب باللونين الرمادي الداكن والفاتح مع القطاعات الزجاجية الزرقاء العاكسة من خلال مراحل تنفيذ منظمة، مع الحفاظ على استقامة الخطوط الرأسية والأفقية وانتظام الفواصل وضبط الواجهات وتفاصيل الزوايا.",
      },

      {
        title:
          "تنفيذ تركيبات الواجهات على ارتفاعات متعددة داخل بيئة صناعية نشطة ومعرضة للعوامل الجوية وتشوينات الخامات",

        challenge:
          "تطلب تركيب خامات الواجهات على ارتفاعات متعددة باستخدام السقالات داخل المنطقة الصناعية بالتجمع الأول التعامل مع التعرض المباشر لأشعة الشمس والرياح والأتربة، إلى جانب حركة السيارات والشاحنات والطرق غير الممهدة جزئياً والمباني الصناعية المجاورة وكميات كبيرة من الخامات والمعدات المشونة. وقد استلزم ذلك تنسيقاً مستمراً للموقع وتأمين مسارات الحركة والتحكم في تداول الخامات دون إعاقة حركة النقل الصناعي.",

        solution:
          "نصب سقالات معدنية متعددة المستويات وثابتة ومؤمنة حول المبنى، وتنظيم مناطق مخصصة لتشوين ومناولة ألواح الكلادينج والزجاج ومعدات التركيب بعيداً عن مسارات المركبات والمداخل، مع تنسيق تسلسل الأعمال والالتزام بمهمات الوقاية الشخصية وإجراءات السلامة المستمرة بالموقع حتى اكتمال أعمال تركيب الواجهات.",
      },

      {
        title:
          "دمج المداخل والبوابات المعدنية وفتحات الخدمات والأعمال الخارجية السفلية مع الواجهة الحديثة للمصنع",

        challenge:
          "اشتملت المناطق الأرضية على بوابات معدنية ومداخل جانبية وفتحات تهوية وخدمات وأسوار محيطة ومنحدرات وعناصر سفلية، وهو ما تطلب تنسيق هذه العناصر الوظيفية مع واجهات الكلادينج والزجاج العلوية مع مراعاة المظهر المعماري ومتطلبات الدخول والخروج وحركة الأفراد والمواد الصناعية دون التأثير على تشغيل المصنع أو الوصول إلى خطوط الإنتاج.",

        solution:
          "تنسيق تكسية الواجهات السفلية والمداخل والبوابات المعدنية والمنحدرات والأسوار والبردورات مع نظام الكلادينج الرمادي والزجاج الأزرق العاكس في الأدوار العلوية، مع استكمال أعمال التشطيب والضبط حول فتحات الخدمات ومناطق الدخول لضمان تحقيق مظهر صناعي متناسق ومداخل عملية للمبنى.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Structural inspection, site preparation, scaffolding and material storage",

        points: [
          "Inspecting the existing reinforced concrete structure, brick and block walls, facade openings, entrances, perimeter walls and surrounding site areas, while preparing and securing the work perimeter.",

          "Erecting multi-level metal scaffolding, preparing facade fixing points, and organizing the storage of aluminum composite panels, reflective glass, installation equipment and construction tools.",
        ],
      },

      {
        title:
          "Phase 2: Aluminum cladding installation, blue reflective glass facades and ground-level finishing",

        points: [
          "Installing the dark and light grey aluminum composite panels across the main and side elevations, columns, corners, architectural cornices and horizontal bands, followed by installing the blue reflective glass sections across the building floors.",

          "Completing the lower facade areas, entrances, metal gates, ramps and curbs, and reviewing panel alignment, glass positioning, joint spacing, corner details and final facade connections.",
        ],
      },

      {
        title:
          "Phase 3: Scaffolding removal, site cleaning, final inspection and handover",

        points: [
          "Dismantling the scaffolding, removing installation equipment, stored materials and construction waste from the entrances and surrounding site areas, and cleaning the completed glass, cladding panels and external floors.",

          "Carrying out the final quality inspection of the exterior elevations, entrances and metal gates, reviewing the completed facade finishes and handing over the project ready for industrial operation and production-line activities.",
        ],
      },
    ],

    ar: [
      {
        title:
          "المرحلة الأولى: معاينة الهيكل وتجهيز الموقع ونصب السقالات وتنظيم تشوين الخامات",

        points: [
          "معاينة الهيكل الإنشائي الخرساني القائم وحوائط الطوب والبلوك وفتحات الواجهات والمداخل والأسوار والمناطق المحيطة بالمبنى، مع تجهيز وتأمين نطاق العمل بالموقع.",

          "نصب السقالات المعدنية متعددة المستويات وتجهيز نقاط تثبيت الواجهات وتنظيم تشوين ألواح الألومنيوم المركب والزجاج العاكس ومعدات التركيب وأدوات التنفيذ.",
        ],
      },

      {
        title:
          "المرحلة الثانية: تركيب ألواح الكلادينج والواجهات الزجاجية الزرقاء العاكسة وتشطيب المناطق السفلية",

        points: [
          "تركيب ألواح الكلادينج الألومنيوم باللونين الرمادي الداكن والفاتح على الواجهات الرئيسية والجانبية والأعمدة والزوايا والكرانيش والأشرطة الأفقية، ثم تركيب القطاعات الزجاجية الزرقاء العاكسة الممتدة عبر أدوار المبنى.",

          "استكمال تشطيب المناطق السفلية للواجهات والمداخل والبوابات المعدنية والمنحدرات والبردورات، ومراجعة استقامة الألواح ومواقع الزجاج وانتظام الفواصل وتفاصيل الزوايا والتقفيلات النهائية للواجهات.",
        ],
      },

      {
        title:
          "المرحلة الثالثة: فك السقالات وتنظيف الموقع والمراجعة النهائية والتسليم",

        points: [
          "فك السقالات ورفع معدات التركيب والخامات المشونة ومخلفات التنفيذ من المداخل والمناطق المحيطة بالمبنى، وتنظيف الزجاج وألواح الكلادينج والأرضيات الخارجية بعد استكمال الأعمال.",

          "إجراء المراجعة النهائية لجودة الواجهات الخارجية والمداخل والبوابات المعدنية، والتأكد من اكتمال التشطيبات ومطابقة المظهر النهائي للأعمال المنفذة، وتسليم المشروع جاهزاً للتشغيل الصناعي وأنشطة خطوط الإنتاج.",
        ],
      },
    ],
  },

  // Put the photos in public/projects/electronics-factory-facades-first-settlement-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 5), // TODO: replace 32 with the actual image count
};
