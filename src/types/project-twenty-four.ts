import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "smart-home-villa-narges-new-cairo";

export const smartHomeVillaNargesNewCairo: ProjectItem = {
  id: "project-24", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Construction, Finishing and Smart Home Integration - Narges Villa, Cairo",
    ar: "إنشاء وتشطيب وتكامل أنظمة المنزل الذكي لفيلا النرجس - القاهرة",
  },
  sector: SECTORS.residential,
  section: {
    en: "Smart Home Systems Integration",
    ar: "تكامل أنظمة المنزل الذكي",
  },
  location: LOCATIONS.narges, // add to shared.ts if it does not exist
  year: both("2025"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 550,
  duration: { en: "6 months", ar: "6 أشهر" },

  description: {
    en: "A complete turnkey project to finish and fit out a modern residential villa in the Narges district of Cairo Governorate in 2025, from receiving the building at concrete frame and red brick stage to final handover with the latest Smart Home Integration technology. The scope linked contemporary architectural design with smart technology: exterior facades combining dark cladding, natural stone and double glazing, a central smart control system covering concealed lighting, magnetic tracks, motorized blinds, air conditioning and surveillance, plus the finishing of the glazed terraces and the landscaping of the garden and outdoor pergolas.",
    ar: "مشروع متكامل لتشطيب وتجهيز فيلا سكنية مودرن في حي النرجس بمحافظة القاهرة عام 2025، بنظام تسليم المفتاح، بدءاً من استلام المبنى على الهيكل الخرساني والطوب الأحمر وحتى التسليم النهائي بأحدث تقنيات المنزل الذكي (Smart Home Integration). تضمن نطاق الأعمال الربط الشامل بين التصميم المعماري العصري والتكنولوجيا الذكية، حيث جرى تنفيذ واجهات خارجية تجمع بين الكلادينج الداكن والأحجار الطبيعية والزجاج المزدوج، وتأسيس منظومة تحكم ذكي مركزية تشمل الإضاءة المخفية والمسارات المغناطيسية والستائر الآلية (Motorized Blinds) وأنظمة التكييف والمراقبة، بالإضافة إلى تشطيب التراسات الزجاجية وتنسيق الحديقة والبرجولات الخارجية.",
  },

  materials: {
    en: [
      "Integrated smart home automation system (Smart Home Automation System): smart touch wall panels, dimmers, motorized blind drives and a central network for remote control of lighting and climate",
      "Exterior cladding panels and natural stone for the facades (Exterior Cladding & Natural Stone): dark grey aluminium composite panels (ACP) on the two upper floors, natural stone cladding on the ground floor and reflective glazed facades (Curtain Wall)",
      "Gypsum boards and decorative cladding (Gypsum Board, WPC & Brick Veneer): geometric dropped ceilings (Coffers) with concealed linear lighting (LED Linear Profiles), and cladding combining wood alternative, decorative thermal brick and 3D panels",
      "Porcelain, parquet and treated wood flooring for the terraces (Porcelain, HDF & WPC Decking): glossy porcelain for the reception and corridors, wooden parquet for the rooms, and weather-resistant WPC decking for the terraces with folding glass curtain systems (Folding Glass Curtains)",
      "Frosted glass sliding doors and illuminated smart mirrors (Frosted Glass Sliding Doors & LED Mirrors): frosted glass partitions for dressing rooms and bathrooms, and mirrors with built-in ambient lighting",
    ],
    ar: [
      "منظومة تحكم ذكي متكاملة (Smart Home Automation System): لوحات لمس جدارية ذكية (Smart Touch Panels) ووحدات تعتيم (Dimmers) ومحركات ستائر آلية (Motorized Blinds) وشبكة اتصال مركزي للتحكم في الإضاءة والمناخ عن بُعد",
      "ألواح كلادينج وتكسيات حجر طبيعي للواجهات (Exterior Cladding & Natural Stone): ألواح ألومنيوم مركبة (ACP) باللون الرمادي الداكن للدورين العلويين، وتجليد الدور الأرضي بالحجر الطبيعي مع واجهات زجاجية عاكسة (Curtain Wall)",
      "ألواح جبسوم بورد وتجاليد ديكورية (Gypsum Board, WPC & Brick Veneer): أسقف ساقطة هندسية (Coffers) مزودة بإضاءة خطية مخفية (LED Linear Profiles)، وتجاليد تجمع بين بديل الخشب والطوب الحراري الديكوري والألواح ثلاثية الأبعاد",
      "أرضيات بورسلين وباركيه وأخشاب معالجة للتراسات (Porcelain, HDF & WPC Decking): بورسلين لامع للريسبشن والممرات، وباركيه خشبي للغرف، وأرضيات (WPC) مقاومة للعوامل الجوية للتراسات مع أنظمة زجاج ستائرية قابلة للطي (Folding Glass Curtains)",
      "أبواب زجاجية منزلقة ومرايا ذكية مضيئة (Frosted Glass Sliding Doors & LED Mirrors): فواصل زجاجية مصنفرة لغرف الملابس والحمامات، ومرايا بإضاءة محيطية مدمجة",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Building the entire smart home infrastructure from the red brick stage",
        challenge:
          "The villa was received as a structural frame, red brick and sand fill, with dozens of smart circuits for lighting, motorized blinds, A/C and cameras to be distributed across three floors with no visible wiring.",
        solution:
          "Preparing comprehensive shop drawings for low-current and power, installing smart sub-panels on each floor linked to a main control hub, and running insulated routes for the motorized blinds and lighting units before the plaster and gypsum board works.",
      },
      {
        title:
          "Thermal and acoustic insulation for the wide glazed facades and terraces",
        challenge:
          "The design relied on large glazed facades across the villa's floors and open terraces, which could raise summer heat loads or let in dust and wind.",
        solution:
          "Installing double glazing that insulates against heat and UV in thermally broken aluminium sections, and fitting the terraces with frameless panoramic folding glass and treated wooden decking to protect the outdoor seating year-round.",
      },
      {
        title:
          "Visually combining contrasting materials (wood, decorative brick, glass and gypsum)",
        challenge:
          "The variety of materials used in the corridors, rooms and reception (wood alternative, thermal brick, parquet and porcelain) required precise control of levels and joints to keep the architecture harmonious.",
        solution:
          "Unifying the engineering datum across all floors with lasers, and forming recessed channels for linear lighting profiles where the materials meet, which brought out the texture of the brick and wood and gave a harmonious visual depth.",
      },
    ],
    ar: [
      {
        title:
          "تأسيس البنية التحتية لأنظمة المنزل الذكي بالكامل بدءاً من الطوب الأحمر",
        challenge:
          "استلام الفيلا على الهيكل الإنشائي والطوب الأحمر والردم الرملي، مع الحاجة لتوزيع عشرات الدوائر الذكية للإضاءة والستائر الآلية والتكييف والكاميرات عبر ثلاثة طوابق بدون أي أسلاك ظاهرة.",
        solution:
          "إعداد مخططات تنفيذية شاملة للتيار الخفيف والقوى (Shop Drawings)، وتأسيس لوحات تحكم ذكية فرعية في كل طابق مرتبطة بمركز تحكم رئيسي، مع تمديد مسارات معزولة للستائر الآلية ووحدات الإضاءة قبل أعمال المحارة والجبسوم بورد.",
      },
      {
        title:
          "تحقيق العزل الحراري والصوتي للواجهات الزجاجية الواسعة والتراسات",
        challenge:
          "الاعتماد على واجهات زجاجية كبيرة ممتدة عبر طابقي الفيلا وتراسات مفتوحة، مما قد يزيد من الأحمال الحرارية صيفاً أو تسرب الأتربة والرياح.",
        solution:
          "تركيب زجاج مزدوج عازل للحرارة والأشعة فوق البنفسجية (Double Glazing) بقطاعات ألومنيوم معزولة حرارياً، وتزويد التراسات بأنظمة زجاج بانورامي قابل للطي (Frameless Folding Glass) مع أرضيات خشبية معالجة لحماية الجلسات الخارجية طوال العام.",
      },
      {
        title:
          "الدمج البصري بين الخامات المتباينة (الخشب والطوب الديكوري والزجاج والجبس)",
        challenge:
          "تنوع الخامات المستخدمة في الممرات والغرف والريسبشن (بديل خشب وطوب حراري وباركيه وبورسلين) يتطلب ضبطاً دقيقاً للمناسيب والفواصل لضمان الانسجام المعماري.",
        solution:
          "توحيد الشرب الهندسي بالليزر لكافة الطوابق، وتنفيذ تجاويف غاطسة لتركيب بروفايلات الإضاءة الخطية عند التقاء الخامات، مما أبرز ملمس الطوب والخشب وأعطى عمقاً بصرياً متناغماً.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Electromechanical groundwork and smart home networks",
        points: [
          "Clearing the site and removing debris from the red brick stage, and laying the plumbing, A/C and electrical networks along with the low-current and Smart Home groundwork.",
          "Carrying out waterproofing and thermal insulation for the roofs and bathrooms, and completing the interior and exterior plaster with guide dots and screed rails.",
        ],
      },
      {
        title: "Phase 2: Exterior facade finishing and core interior works",
        points: [
          "Cladding the exterior facades in grey cladding and natural stone, and installing the curtain wall facades and the folding glass systems on the terraces.",
          "Building the gypsum board suspended ceilings, and laying the porcelain and parquet floors and the wooden terrace decking.",
        ],
      },
      {
        title:
          "Phase 3: Smart unit installation, programming, landscaping and handover",
        points: [
          "Installing the smart touch panels, motorized blind drives, concealed lighting units and modern chandeliers, and programming the smart scenes and app control.",
          "Carrying out the landscaping around the villa and the outdoor pergola, running full tests on all smart systems and utilities and handing over the whole villa.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: التأسيسات الكهروميكانيكية وشبكات المنزل الذكي",
        points: [
          "تصفية الموقع ورفع المخلفات من الطوب الأحمر، ومد شبكات السباكة والتكييف والتمديدات الكهربائية وتأسيسات التيار الخفيف والـ Smart Home.",
          "تنفيذ أعمال العزل المائي والحراري للأسطح والحمامات، وإتمام بياض المحارة الداخلي والخارجي بالبؤج والأوتار.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تشطيب الواجهات الخارجية والأعمال الداخلية الأساسية",
        points: [
          "تجليد الواجهات الخارجية بالكلادينج الرمادي والحجر الطبيعي، وتركيب الواجهات الزجاجية (Curtain Wall) وأنظمة الزجاج القابل للطي بالتراسات.",
          "تنفيذ الأسقف المعلقة (الجبسوم بورد)، وتركيب أرضيات البورسلين والباركيه وأرضيات التراسات الخشبية.",
        ],
      },
      {
        title:
          "المرحلة الثالثة: تركيب الوحدات الذكية والبرمجة واللاندسكيب والتسليم",
        points: [
          "تركيب لوحات اللمس الذكية ومحركات الستائر الآلية ووحدات الإضاءة المخفية والنجف المودرن، وبرمجة المشاهد الذكية والتحكم عبر التطبيقات.",
          "تنفيذ أعمال اللاندسكيب المحيطة بالفيلا والبرجولة الخارجية، وإجراء الاختبارات الشاملة لكافة الأنظمة الذكية والمرافق وتسليم الفيلا بالكامل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/smart-home-villa-narges-new-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 15), // TODO: image count was not given, set the real number
};
