import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "gplaza-food-hub-6th-of-october";

export const gplazaFoodHub6thOfOctober: ProjectItem = {
  id: "project-30", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Construction of the GPlaza Food Hub Commercial and Restaurant Complex - 6th of October City",
    ar: "إنشاء مجمع تجاري ومطاعم جي بلازا (GPlaza Food Hub) بمدينة السادس من أكتوبر",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Offices and Administrative Headquarters",
    ar: "مكاتب ومقرات ادارية",
  },
  location: LOCATIONS.october6, // add to shared.ts if it does not exist
  year: both("2022"),
  status: STATUS.completed,
  client: {
    en: "Real Estate Development Division / GPlaza Management",
    ar: "قطاع التطوير العقاري / إدارة جي بلازا (GPlaza)",
  },
  area: 4200, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "14 months", ar: "14 شهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to build and fit out the multi-floor, multi-block GPlaza Food Hub commercial, restaurant and cafe complex in 6th of October City, Cairo Governorate, in 2022, from the concrete frame and masonry works through to facade cladding and preparing the exterior courtyards. The work relied on erecting a reinforced concrete frame of columns, beams and wide-span slabs to provide open spaces, circulation corridors and an external staircase for the commercial units and restaurants, with red brick and block masonry, then moving on to cladding the facades with two-tone grey cladding panels and installing reflective glazed facades, doors and openings, securing the work areas and organizing the exterior courtyards and paths.",
    ar: "مشروع متكامل لإنشاء وتجهيز مجمع تجاري ومطاعم وكافيهات (GPlaza Food Hub) متعدد الأدوار والكتل بمدينة السادس من أكتوبر بمحافظة القاهرة عام 2022، بدءاً من أعمال الهيكل الخرساني والمباني وحتى تجليد الواجهات وتجهيز الساحات الخارجية. اعتمد التنفيذ على تشييد هيكل خرساني مسلح من أعمدة وكمرات وبلاطات ذات بحور واسعة لتوفير مساحات مفتوحة وممرات حركة ودرج خارجي للوحدات التجارية والمطاعم، مع تنفيذ أعمال المباني بالطوب الأحمر والبلوك، ثم الانتقال إلى تجليد الواجهات بألواح الكلادينج الرمادية ثنائية الدرجة وتركيب الواجهات الزجاجية العاكسة والأبواب والفتحات، وتأمين مناطق العمل وتنظيم الساحات الخارجية والممرات.",
  },

  materials: {
    en: [
      "Reinforced concrete and reinforcing steel: columns, beams, slabs, stairs and an external staircase in reinforced concrete designed to carry the loads of multi-floor commercial and restaurant complexes",
      "Red brick, cement block and masonry mortar: building the external walls, internal partitions, roof parapets and facades with cohesive cement mortar",
      "Aluminium composite cladding panels: exterior cladding panels in light grey for the cornices and dark grey for the columns and architectural masses, fixed on metal framing for a modern look and high durability",
      "Reflective glazed facades and aluminium sections: double and reflective glass for the main facades, commercial units and restaurants, with tightly sealed aluminium sections to reduce heat loads and improve insulation",
      "Timber and metal formwork, scaffolding and safety barriers: timber and metal molds and shuttering for the concrete, metal scaffolding for work at height, and plastic and metal safety barriers to organize movement and the site",
      "Exterior flooring and courtyard fittings: paving and leveling the exterior paths and courtyards and marking the parking areas and entrances to ease visitor and service movement",
    ],
    ar: [
      "خرسانة مسلحة وحديد تسليح: أعمدة وكمرات وبلاطات وسلالم ودرج خارجي من الخرسانة المسلحة المصممة لتحمل أحمال المجمعات التجارية والمطاعم متعددة الأدوار",
      "طوب أحمر وبلوك أسمنتي ومونة بناء: بناء الحوائط الخارجية والقواطيع الداخلية وأسوار الأسطح والواجهات بمونة أسمنتية متماسكة",
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللونين الرمادي الفاتح للكرانيش والرمادي الداكن للأعمدة والكتل المعمارية، مثبتة على شاسيهات معدنية لتوفير مظهر عصري ومتانة عالية",
      "واجهات زجاجية عاكسة وقطاعات ألوميتال: زجاج مزدوج وعاكس للواجهات الرئيسية والوحدات التجارية والمطاعم مع قطاعات ألوميتال محكمة الغلق لتقليل الأحمال الحرارية وتحسين العزل",
      "شدات خشبية ومعدنية وسقالات وحواجز أمان: قوالب وشدات خشبية ومعدنية للخرسانات، وسقالات معدنية للعمل على الارتفاعات، وحواجز أمان بلاستيكية ومعدنية لتنظيم الحركة والموقع",
      "أرضيات وتجهيزات الساحات الخارجية: رصف وتسوية الممرات والساحات الخارجية وتحديد أماكن الانتظار والمداخل لتسهيل حركة الزوار والخدمات",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Building a multi-block, multi-floor concrete frame with wide spans and open spaces",
        challenge:
          "Commercial complexes and restaurant and cafe areas need open display and seating spaces, wide facades and an external staircase, which called for accuracy in setting dimensions, levels and structural balance across all the blocks.",
        solution:
          "Following the structural drawings and survey fully, setting the formwork, beams and columns before pouring, and building the red brick and block masonry with high straightness to the approved axes.",
      },
      {
        title:
          "Integrating the cladding and glazed facades with multi-level concrete masses",
        challenge:
          "The architectural masses transition between concrete and red brick structures and facades clad in cladding and reflective glass, which demands accuracy in fixing the framing and matching openings and corners with no gaps or leaks.",
        solution:
          "Preparing precisely leveled metal framing on the facades and entrances, installing the cladding panels, glazed facades and double glazing to the approved dimensions, and treating the joints and corners and securing the fixing points.",
      },
      {
        title: "Site management, safety at height and organizing storage",
        challenge:
          "Working on an open site with several adjacent buildings, storing brick, block, glass, timber and equipment, and running work at great heights raised the risk of accidents or blocked movement.",
        solution:
          "Dividing the site into clear storage and work zones, installing safety barriers and temporary fencing, erecting secured metal scaffolding, and requiring technicians to wear personal protective equipment (PPE) when working at height.",
      },
    ],
    ar: [
      {
        title:
          "تنفيذ هيكل خرساني متعدد الكتل والأدوار ببحور واسعة ومساحات مفتوحة",
        challenge:
          "طبيعة المجمعات التجارية ومناطق المطاعم والكافيهات تتطلب مساحات عرض وجلوس مفتوحة وواجهات واسعة ودرجاً خارجياً، مما استلزم دقة في ضبط الأبعاد والمناسيب والاتزان الإنشائي عبر كافة الكتل.",
        solution:
          "الالتزام التام بالمخططات الإنشائية والرفع المساحي، وضبط الشدات والكمرات والأعمدة قبل الصب، وتنفيذ المباني بالطوب الأحمر والبلوك باستقامة عالية وفق المحاور المعتمدة.",
      },
      {
        title:
          "دمج الكلادينج والواجهات الزجاجية مع الكتل الخرسانية متعددة المستويات",
        challenge:
          "انتقال الكتل المعمارية بين الهياكل الخرسانية والطوب الأحمر وبين الواجهات المكسوة بالكلادينج والزجاج العاكس يتطلب دقة في تركيب الشاسيهات ومطابقة الفتحات والزوايا دون فجوات أو تسريب.",
        solution:
          "إعداد شاسيهات معدنية موزونة بدقة على الواجهات والمداخل، وتركيب ألواح الكلادينج والواجهات الزجاجية والزجاج المزدوج وفق المقاسات المعتمدة، مع معالجة الفواصل والزوايا وتأمين نقاط التثبيت.",
      },
      {
        title: "إدارة الموقع وتأمين العمل على الارتفاعات وتنظيم التشوينات",
        challenge:
          "العمل في موقع مفتوح يضم عدة مبانٍ متجاورة مع تشوين الطوب والبلوك والزجاج والأخشاب والمعدات وتشغيل أعمال على ارتفاعات عالية يرفع من مخاطر الحوادث أو إعاقة الحركة.",
        solution:
          "تقسيم الموقع إلى مناطق تشوين وعمل واضحة، ووضع حواجز أمان وسياج مؤقت، ونصب سقالات معدنية مؤمنة وإلزام الفنيين بمعدات الحماية الشخصية (PPE) أثناء العمل على الارتفاعات.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Concrete frame and masonry works",
        points: [
          "Building the foundations, columns, beams, slabs, stairs and external staircase for all the complex's blocks.",
          "Building the external walls and internal partitions in red brick and block, and preparing the unit and facade openings.",
        ],
      },
      {
        title:
          "Phase 2: Installing the framing, cladding the facades and glazing",
        points: [
          "Fixing the metal framing and cladding the facades and cornices with light and dark grey cladding panels.",
          "Installing the reflective glazed facades, aluminium sections, doors and openings for the buildings and commercial units.",
        ],
      },
      {
        title:
          "Phase 3: Preparing the exterior courtyards, securing and handover",
        points: [
          "Leveling and preparing the exterior paths and courtyards, and marking the routes, parking areas and entrances.",
          "Removing waste and checking the straightness of the facades, glass and finishes, and handing over the complex ready for the following phases and operation.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تنفيذ الهيكل الخرساني وأعمال المباني",
        points: [
          "تنفيذ الأساسات والأعمدة والكمرات والبلاطات والسلالم والدرج الخارجي لكافة كتل المجمع.",
          "بناء الحوائط الخارجية والقواطيع الداخلية بالطوب الأحمر والبلوك وتجهيز فتحات الوحدات والواجهات.",
        ],
      },
      {
        title: "المرحلة الثانية: تركيب الشاسيهات وتجليد الواجهات والزجاج",
        points: [
          "تثبيت الشاسيهات المعدنية وتجليد الواجهات والكرانيش بألواح الكلادينج الرمادية الفاتحة والداكنة.",
          "تركيب الواجهات الزجاجية العاكسة وقطاعات الألوميتال والأبواب والفتحات للمباني والوحدات التجارية.",
        ],
      },
      {
        title: "المرحلة الثالثة: تجهيز الساحات الخارجية والتأمين والتسليم",
        points: [
          "تسوية وتجهيز الممرات والساحات الخارجية وتحديد المسارات ومناطق الانتظار والمداخل.",
          "رفع المخلفات ومراجعة استقامة الواجهات والزجاج والتشطيبات، وتسليم المجمع جاهزاً للمراحل التالية والتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/gplaza-food-hub-6th-of-october/1.jpg … N.jpg
  images: galleryOf(slug, 7), // TODO: image count was not given, set the real number
};
