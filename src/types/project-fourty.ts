import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "shared-workspace-building-wahat-road-6th-of-october";

export const sharedWorkspaceBuildingWahatRoad6thOfOctober: ProjectItem = {
  id: "project-40", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Administrative and Commercial Building (Shared Workspaces) - Wahat Road, 6th of October City",
    ar: "مبنى إداري وتجاري (بيئات عمل مشتركة) بطريق الواحات - مدينة السادس من أكتوبر",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Shared Workspaces",
    ar: "بيئات عمل مشتركة",
  },
  location: LOCATIONS.wahatRoadOctober6, // add to shared.ts if it does not exist
  year: both("2010"),
  status: STATUS.completed,
  client: {
    en: "Administrative and commercial sector / Shared workspaces",
    ar: "قطاع إداري وتجاري / بيئات عمل مشتركة",
  },
  area: 1200, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "10 months", ar: "10 أشهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to build and fit out an administrative and commercial building designed for shared workspaces on Wahat Road in 6th of October City in 2010, from the building works, formwork and beams and site leveling through to final handover of the facades, entrances and interior spaces ready to operate. The work covered building the walls and internal partitions and carrying out the timber formwork, beams and lintels, then finishing the exterior facades in plaster and textured architectural paints with projecting frames around the windows and entrances, installing timber and glass doors and modern aluminium windows, and building the interior corridors, rooms and shared areas with polished floors, painted or smooth exposed-brick walls and ceilings with concealed and direct lighting, along with electrical distribution boards and A/C outlets, and landscaping the outdoor areas and entrances facing Wahat Road.",
    ar: "مشروع متكامل لإنشاء وتجهيز مبنى إداري وتجاري مصمم لبيئات العمل المشتركة بطريق الواحات بمدينة السادس من أكتوبر عام 2010، بدءاً من أعمال البناء والشدات والكمرات وتسوية الموقع وحتى التسليم النهائي للواجهات والمداخل والفراغات الداخلية الجاهزة للتشغيل. اعتمد التنفيذ على بناء الحوائط والقواطع الداخلية وتنفيذ الشدات الخشبية والكمرات والعتب، ثم تشطيب الواجهات الخارجية بالمحارة والدهانات ذات الملمس المعماري مع إطارات بارزة للنوافذ والمداخل، وتركيب أبواب خشبية وزجاجية ونوافذ ألومنيوم حديثة، وتنفيذ الممرات الداخلية والغرف والمساحات المشتركة بأرضيات مصقولة وحوائط مباني مكشوفة مطلية أو ملساء وأسقف بإضاءة مخفية ومباشرة ولوحات توزيع كهربائية ومخارج تكييف، مع تنسيق المساحات الخارجية والمداخل المطلة على طريق الواحات.",
  },

  materials: {
    en: [
      "Block, building brick, mortar and concrete beams: building units and internal and external partitions with timber formwork, beams and upper lintels to divide the administrative and commercial spaces and the shared work areas",
      "Plaster, facade paints and interior finishes: exterior plaster and paints in a sandy color that blends with the surroundings, light interior paints and exposed-brick wall treatments in the corridors and rooms",
      "Timber doors, metal frames and glass: interior and exterior timber doors with a natural or painted finish, with metal or timber frames and side glass panels and display fronts",
      "Aluminium windows: dark and light aluminium window sections with clear glass to provide natural light and ventilation to the rooms, corridors and shared areas",
      "Flooring, interior fittings, electrical and A/C systems: smooth polished floors, skirtings, shelves and interior cabinets, with main and sub electrical boards, linear A/C outlets and ceiling and concealed lighting units",
      "Landscaping materials, ladders and execution equipment: sand, gravel, planting, an exterior wall and entrance paths in front of the building on Wahat Road",
    ],
    ar: [
      "بلوك وطوب بناء ومونة وكمرات خرسانية: وحدات بناء وقواطع داخلية وخارجية مع شدات خشبية وكمرات وعتب علوي لتقسيم المساحات الإدارية والتجارية ومناطق العمل المشتركة",
      "محارة ودهانات واجهات وتشطيبات داخلية: تكسيات ودهانات خارجية بلون رملي متناسق مع البيئة المحيطة، ودهانات داخلية فاتحة وتجهيزات حوائط بالطوب الطلاءي في الممرات والغرف",
      "أبواب خشبية وإطارات معدنية وزجاج: أبواب خشبية داخلية وخارجية ذات تشطيب طبيعي أو مطلي مع حلوق وإطارات معدنية أو خشبية وألواح زجاجية جانبية وواجهات عرض",
      "نوافذ ألومنيوم: قطاعات نوافذ ألومنيوم داكنة وفاتحة بزجاج شفاف لتوفير الإضاءة الطبيعية والتهوية للغرف والممرات والمساحات المشتركة",
      "أرضيات وتجهيزات داخلية وأنظمة كهرباء وتكييف: أرضيات مصقولة ناعمة وبردورات وأرفف وخزائن داخلية، مع لوحات كهربائية رئيسية وفرعية ومخارج تكييف خطية ووحدات إضاءة سقفية ومخفية",
      "مواد تنسيق موقع وسلالم ومعدات تنفيذ: رمال وحصى وتنسيق نباتي وسور خارجي وممرات دخول أمام المبنى على طريق الواحات",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Carrying out building and structural works on an open site on Wahat Road",
        challenge:
          "The open site on Wahat Road, with sand, traffic and an adjacent public road, demanded accuracy in setting axes and angles and in building, formwork and beams, and in protecting openings and facades from dust and wind.",
        solution:
          "Setting straightness and angles and building the formwork and beams accurately, organizing work on the open site, and preparing the entrances, paths, walls and exterior cladding so the building is durable and suited to the open desert environment.",
      },
      {
        title:
          "Dividing the spaces into shared workspaces, administrative rooms and connected corridors",
        challenge:
          "A building designed for administrative and commercial activity and shared workspaces needs careful division of rooms, offices and corridors that balances privacy, flow and easy access to facilities.",
        solution:
          "Building the partitions and setting the door, window and corridor openings to a clear functional plan that links the entrances to the lobby, corridors, rooms and shared work areas, while providing comfortable natural and artificial light.",
      },
      {
        title:
          "Integrating electrical and A/C systems with high-quality interior finishes",
        challenge:
          "The electrical boards and runs, A/C outlets and concealed and ceiling lighting had to be coordinated with the wall, floor and door finishes without clashes between architectural and technical elements.",
        solution:
          "Laying out the service routes, electrical boards, A/C openings and lighting in advance before completing the final finishes, and checking the levelness of floors, walls and doors to hand over spaces ready to operate.",
      },
    ],
    ar: [
      {
        title: "تنفيذ أعمال البناء والهياكل في موقع مفتوح على طريق الواحات",
        challenge:
          "طبيعة الموقع على طريق الواحات المفتوح ووجود رمال وحركة مرور وطريق عام مجاور يستلزم دقة في ضبط المحاور والزوايا وتنفيذ أعمال البناء والشدات والكمرات وحماية الفتحات والواجهات من الأتربة والرياح.",
        solution:
          "ضبط الاستقامة والزوايا وتنفيذ الشدات والكمرات بدقة، وتنظيم العمل في الموقع المفتوح وتجهيز المداخل والممرات والأسوار والكسوة الخارجية بما يضمن متانة المبنى وملاءمته للبيئة الصحراوية والمفتوحة.",
      },
      {
        title: "تقسيم الفراغات لبيئات عمل مشتركة وغرف إدارية وممرات مترابطة",
        challenge:
          "تصميم المبنى لخدمة أنشطة إدارية وتجارية وبيئات عمل مشتركة يتطلب تقسيماً دقيقاً للغرف والمكاتب والممرات يوازن بين الخصوصية والانسيابية وسهولة الحركة والوصول إلى المرافق.",
        solution:
          "بناء القواطع وتحديد فتحات الأبواب والنوافذ والممرات وفق مخطط وظيفي واضح يربط المداخل بالصالة والممرات والغرف ومساحات العمل المشتركة مع توفير إضاءة طبيعية وصناعية مريحة.",
      },
      {
        title:
          "دمج الأنظمة الكهربائية والتكييف والتشطيبات الداخلية بجودة عالية",
        challenge:
          "تنسيق لوحات الكهرباء والتمديدات ومخارج التكييف والإضاءة المخفية والسقفية مع تشطيبات الحوائط والأرضيات والأبواب دون تعارض بين العناصر المعمارية والفنية.",
        solution:
          "تأسيس مسارات الخدمات ولوحات الكهرباء وفتحات التكييف والإضاءة مسبقاً قبل استكمال التشطيبات النهائية، ومراجعة استواء الأرضيات والحوائط والأبواب لتسليم فراغات جاهزة للتشغيل.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Building works, partitions, formwork and beams",
        points: [
          "Building the block walls and internal partitions and setting the door, window and corridor openings on site.",
          "Erecting the timber formwork, casting the beams and lintels, and checking the straightness of the structural and architectural elements.",
        ],
      },
      {
        title: "Phase 2: Finishing the facades, openings, corridors and rooms",
        points: [
          "Finishing the exterior facades in plaster and paints with opening frames, and installing the timber and glass doors and aluminium windows.",
          "Laying the polished floors, finishing the walls and ceilings, and installing the display and lighting units, electrical boards and A/C outlets.",
        ],
      },
      {
        title: "Phase 3: Exterior site works, review and final handover",
        points: [
          "Preparing the entrances and exterior walls and landscaping the sand, gravel and planting areas facing Wahat Road.",
          "Reviewing the finishes, doors, windows, electrical systems and lighting, cleaning the site and handing over the building ready to operate.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: أعمال البناء والقواطع والشدات والكمرات",
        points: [
          "تنفيذ حوائط البلوك والقواطع الداخلية وتحديد فتحات الأبواب والنوافذ والممرات في الموقع.",
          "إقامة الشدات الخشبية وتنفيذ الكمرات والعتب وضبط استقامة العناصر الإنشائية والمعمارية.",
        ],
      },
      {
        title: "المرحلة الثانية: تشطيب الواجهات والفتحات والممرات والغرف",
        points: [
          "تشطيب الواجهات الخارجية بالمحارة والدهانات وإطارات الفتحات، وتركيب الأبواب الخشبية والزجاجية ونوافذ الألومنيوم.",
          "تنفيذ الأرضيات المصقولة، وتشطيب الحوائط والأسقف، وتركيب وحدات العرض والإضاءة ولوحات الكهرباء ومخارج التكييف.",
        ],
      },
      {
        title:
          "المرحلة الثالثة: تنسيق الموقع الخارجي والمراجعة والتسليم النهائي",
        points: [
          "تجهيز المداخل والأسوار الخارجية وتنسيق المساحات الرملية والحصى والنباتات المطلة على طريق الواحات.",
          "مراجعة التشطيبات والأبواب والنوافذ والأنظمة الكهربائية والإضاءة وتنظيف الموقع وتسليم المبنى جاهزاً للتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/shared-workspace-building-wahat-road-6th-of-october/1.jpg … N.jpg
  images: galleryOf(slug, 12), // TODO: image count was not given, set the real number
};
