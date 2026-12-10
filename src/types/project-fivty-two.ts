import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "future-building-metal-facade-foundations-new-cairo";

export const futureBuildingMetalFacadeFoundations: ProjectItem = {
  id: "project-52",
  slug,

  title: {
    en: "Future Building Metal Facade Foundations - New Cairo",
    ar: "تنفيذ الأساسات المعدنية لواجهات مبنى المستقبل بالقاهرة الجديدة",
  },

  sector: SECTORS.industrial,
  section: {
    en: "Logistics Infrastructure",
    ar: "بنية تحتية لوجستية",
  },

  location: LOCATIONS.newCairo,
  year: both("2020"),
  status: STATUS.completed,

  client: {
    en: "Future Building / Logistics Facilities and Infrastructure Sector, New Cairo",
    ar: "مبنى المستقبل / قطاع المنشآت والبنية التحتية اللوجستية بالقاهرة الجديدة",
  },

  area: 4200, // Estimated area - confirm against actual drawings
  duration: {
    en: "9 months",
    ar: "9 أشهر",
  }, // Estimated duration - confirm actual execution period

  description: {
    en: "A comprehensive project to execute and develop the metal foundations, supporting steel frameworks and facade mounting systems for the multi-storey Future Building in New Cairo, Cairo, in 2020. The work involved preparing and installing the metal facade support structures, together with erecting and securing extensive multi-level scaffolding around the building's elevations, corners and curved facade sections, with construction activities taking place during both daytime and nighttime shifts. The building features an extended architectural facade with prominent curved and angled sections spanning several floors, requiring accurately aligned metal supports, vertical members, fixing channels and brackets capable of carrying the facade cladding and glass systems under different elevation and wind-loading conditions. The project also involved coordinating the installation of dark and light grey aluminum composite cladding panels and blue reflective glass across the building elevations, while organizing the surrounding work areas, scaffolding platforms, material storage and lifting operations. Additional works included securing the blue perimeter metal fence, entrances, access areas, vehicles, lifting equipment and construction materials, with continuous attention to workforce safety and site organization throughout the phased facade development.",

    ar: "مشروع متكامل لتنفيذ وتطوير الأساسات المعدنية والشاسيهات وأنظمة حوامل الواجهات لمبنى المستقبل متعدد الأدوار بمدينة القاهرة الجديدة بمحافظة القاهرة عام 2020. شملت الأعمال تجهيز وتركيب الهياكل المعدنية الحاملة للواجهات، بالتوازي مع نصب وتأمين شبكات سقالات معدنية واسعة ومتعددة المستويات حول واجهات المبنى وزواياه وأجزائه المنحنية، مع استمرار أعمال التنفيذ خلال الورديات النهارية والليلية. يتميز المبنى بواجهة معمارية ممتدة تتضمن أجزاء منحنية وزوايا بارزة عبر عدة أدوار، مما تطلب تنفيذ الحوامل والقوائم والمجاري وأذرع التثبيت المعدنية بدقة عالية لضمان الاستقامة وتحمل أحمال أنظمة الكلادينج والزجاج والرياح على الارتفاعات المختلفة. كما شمل المشروع تنسيق تركيب ألواح الكلادينج الألومنيوم المركب باللونين الرمادي الداكن والفاتح والزجاج الأزرق العاكس على واجهات المبنى، مع تنظيم مناطق العمل والسقالات وتشوين الخامات وعمليات الرفع والمناولة. وامتدت الأعمال لتشمل تأمين السور المعدني الأزرق المحيط بالموقع والمداخل ومناطق الحركة والمركبات ومعدات الرفع والخامات، مع الاهتمام المستمر بسلامة فرق العمل وتنظيم الموقع خلال مراحل تطوير الواجهات واستكمالها.",
  },

  materials: {
    en: [
      "Metal facade foundations, steel frameworks and supporting brackets: structural steel sections, vertical members, metal channels, fixing arms and mounting brackets forming the supporting framework for cladding and glass facade systems across multiple floors and building corners",

      "Aluminum composite cladding and blue reflective glass facade systems: exterior aluminum composite panels in dark and light grey finishes, together with blue reflective glass panels extending across the building elevations, curved sections and architectural corners",

      "Metal scaffolding, wooden platforms and lifting and storage equipment: multi-level metal scaffolding networks, wooden boards and timber supports for access platforms and working passages, material pallets and organized stacks of facade panels and steel sections, together with lifting vehicles and site equipment",

      "Reinforced concrete structure, perimeter fence and external site elements: multi-storey reinforced concrete building structure, existing masonry walls and construction elements, blue metal perimeter fencing, lighting columns and surrounding access and site facilities",

      "Safety equipment and daytime and nighttime work lighting: yellow and green reflective safety vests, protective helmets for workers and engineers, floodlights and site lighting equipment for nighttime and daytime operations, and safety arrangements around scaffolding and working areas",
    ],

    ar: [
      "أساسات معدنية وشاسيهات وحوامل الواجهات: قطاعات وقوائم ومجاري وأذرع تثبيت وحوامل معدنية لتكوين الهياكل الحاملة لأنظمة الكلادينج والواجهات الزجاجية عبر الأدوار المتعددة وزوايا المبنى",

      "ألواح كلادينج ألومنيوم مركبة وواجهات زجاجية زرقاء عاكسة: ألواح تكسية خارجية من الألومنيوم المركب باللونين الرمادي الداكن والرمادي الفاتح، إلى جانب ألواح زجاجية زرقاء عاكسة ممتدة على واجهات المبنى وأجزائه المنحنية وزواياه المعمارية",

      "سقالات معدنية ومنصات خشبية ومعدات رفع وتشوين: شبكات سقالات معدنية متعددة المستويات، وألواح وعروق خشبية لمنصات العمل وممرات الحركة، وطباليات ورصات منظمة لتشوين ألواح الواجهات والقطاعات المعدنية، بالإضافة إلى مركبات الرفع ومعدات الموقع",

      "هيكل خرساني وسور محيط وعناصر الموقع الخارجي: هيكل مبنى خرساني متعدد الطوابق، وحوائط وعناصر بناء قائمة، وسور معدني أزرق محيط بالموقع، وأعمدة إنارة وعناصر ومرافق الحركة المحيطة",

      "مهمات السلامة وإضاءة العمل النهاري والليلي: سترات سلامة عاكسة باللونين الأصفر والأخضر وخوذات واقية للعمال والمهندسين، وكشافات ووحدات إضاءة للموقع خلال الورديات الليلية والنهارية، وتجهيزات تأمين السقالات ومناطق العمل",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Maintaining accurate alignment and structural positioning of metal facade foundations along an elevated, extended and curved multi-storey building facade",

        challenge:
          "Installing metal foundations and facade support brackets on a multi-storey building with extended elevations, prominent curved and angled sections, multiple openings and different floor levels required high precision in dimensions, elevations and vertical alignment. Any discrepancies between the steel support system and the existing reinforced concrete structure could affect the subsequent installation and alignment of the grey cladding and blue reflective glass panels.",

        solution:
          "Accurately setting out the facade axes, vertical alignment and dimensions across the full building height, corners and individual floors, followed by installing and securing the metal foundations and supporting brackets according to the required layouts to maintain consistent levels, stable fixing points and uniform facade alignment.",
      },

      {
        title:
          "Carrying out elevated facade works across extensive scaffolding networks during daytime and nighttime operations while maintaining workforce and site safety",

        challenge:
          "The project involved dense and elevated metal scaffolding networks covering the building's full facade elevations, corners and multiple working levels. Continuous construction activities during daytime and nighttime, under changing weather and lighting conditions, alongside the surrounding perimeter fence, lighting columns and site movement, required strict safety procedures and careful organization of elevated work areas.",

        solution:
          "Securing and reinforcing the metal scaffolding structures and wooden access platforms, checking working passages and access points, requiring workers and engineers to wear protective helmets and reflective safety vests, and providing suitable artificial lighting for nighttime operations while maintaining safe working conditions throughout the execution stages.",
      },

      {
        title:
          "Coordinating material storage, lifting operations and simultaneous cladding and glass installation within an active construction site",

        challenge:
          "The simultaneous execution of metal facade foundations, cladding and reflective glass installations, together with organized stacks of stored materials, pallets, lifting vehicles, workforce movement, neighboring buildings and external fencing, created potential conflicts between storage, transportation and installation activities. Continuous coordination was required to avoid congestion, material damage and interference between different work operations.",

        solution:
          "Organizing dedicated material storage areas using pallets and properly arranged stacks, coordinating lifting and installation operations through sequential and integrated work stages, and continuously monitoring installation quality, material handling and facade readiness while maintaining safe and accessible site movement.",
      },
    ],

    ar: [
      {
        title:
          "ضبط استقامة ومحاور الأساسات المعدنية على واجهة مرتفعة وممتدة ذات أجزاء منحنية وزوايا متعددة الأدوار",

        challenge:
          "تطلب تنفيذ الأساسات المعدنية وحوامل الواجهات على مبنى متعدد الطوابق بواجهات ممتدة وأجزاء منحنية وزوايا بارزة وفتحات ومستويات مختلفة دقة عالية في الأبعاد والمناسيب والاستقامة الرأسية. كما أن أي اختلاف بين نظام الحوامل المعدنية والهيكل الخرساني القائم قد يؤثر على أعمال التركيب اللاحقة وانتظام ألواح الكلادينج الرمادي والزجاج الأزرق العاكس.",

        solution:
          "ضبط محاور الواجهات والشاقولية والأبعاد بدقة على كامل ارتفاع المبنى والزوايا والأدوار المختلفة، ثم تنفيذ وتثبيت الأساسات المعدنية والحوامل وفق التوزيعات المطلوبة بما يضمن انتظام المناسيب وثبات نقاط التثبيت وتحقيق استقامة متناسقة للواجهات.",
      },

      {
        title:
          "تنفيذ أعمال الواجهات على ارتفاعات متعددة عبر شبكات سقالات ممتدة خلال الورديات النهارية والليلية مع الحفاظ على سلامة العمال وتأمين الموقع",

        challenge:
          "اشتمل المشروع على شبكات سقالات معدنية كثيفة ومرتفعة تغطي كامل واجهات المبنى وزواياه ومستويات العمل المختلفة. وقد تطلب استمرار أنشطة التنفيذ خلال النهار والليل، في ظل اختلاف الظروف الجوية ومستويات الإضاءة ووجود السور المحيط وأعمدة الإنارة وحركة الموقع، تطبيق إجراءات سلامة صارمة وتنظيم دقيق لمناطق العمل المرتفعة.",

        solution:
          "تدعيم وتثبيت هياكل السقالات المعدنية ومنصات وممرات العمل الخشبية، ومراجعة مسارات الحركة ونقاط الوصول، وإلزام العمال والمهندسين باستخدام الخوذات الواقية وسترات السلامة العاكسة، مع توفير الإضاءة الصناعية المناسبة للعمل الليلي والحفاظ على ظروف عمل آمنة طوال مراحل التنفيذ.",
      },

      {
        title:
          "تنسيق تشوين الخامات وعمليات الرفع والتركيبات المتزامنة للكلادينج والزجاج داخل موقع إنشائي نشط",

        challenge:
          "تزامن أعمال تنفيذ الأساسات المعدنية للواجهات مع تركيب الكلادينج والزجاج العاكس ووجود رصات من الخامات والطباليات ومركبات الرفع وحركة العمال والمباني المجاورة والسور الخارجي، مما أدى إلى ضرورة التنسيق المستمر بين مناطق التشوين والنقل والتركيب لتجنب التكدس أو تلف الخامات أو تعارض أنشطة التنفيذ المختلفة.",

        solution:
          "تنظيم مناطق مخصصة لتشوين الخامات باستخدام الطباليات والرُصات المرتبة بصورة مناسبة، وتنسيق عمليات الرفع والتركيب وفق مراحل متتابعة ومتكاملة، مع المتابعة المستمرة لجودة التركيبات ومناولة الخامات وجاهزية الواجهات، والحفاظ على سهولة الحركة وتأمين الموقع.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Site inspection, scaffolding preparation and installation of metal facade foundations",

        points: [
          "Inspecting the existing reinforced concrete structure, facade elevations, corners and individual floors in New Cairo, while securing the work perimeter and surrounding metal fence.",

          "Erecting and reinforcing the metal scaffolding networks and wooden access platforms, followed by installing and accurately aligning the metal foundations and facade support brackets during daytime and nighttime operations.",
        ],
      },

      {
        title:
          "Phase 2: Coordinating cladding and glass installation, material storage, lifting and facade alignment",

        points: [
          "Organizing the storage of facade panels and steel sections on pallets, coordinating the lifting and installation of dark and light grey aluminum composite cladding panels and blue reflective glass across the building elevations and floors.",

          "Reviewing the alignment of the metal foundations, support brackets and facade systems, checking the joints between cladding and glass panels, and maintaining continuous site safety and scaffolding security throughout installation.",
        ],
      },

      {
        title:
          "Phase 3: Final alignment, equipment organization and phased project handover",

        points: [
          "Carrying out final inspections of the alignment and stability of the metal foundations and facade systems, and checking the safety of scaffolding, installation equipment, lifting vehicles and other site facilities.",

          "Organizing stored materials, removing construction waste and excess equipment, and reviewing the building's readiness for the subsequent facade completion stages and continued operation within the logistics infrastructure sector.",
        ],
      },
    ],

    ar: [
      {
        title:
          "المرحلة الأولى: معاينة الموقع وتجهيز السقالات وتنفيذ الأساسات المعدنية للواجهات",

        points: [
          "معاينة الهيكل الخرساني القائم والواجهات والزوايا والأدوار المختلفة بمدينة القاهرة الجديدة، مع تأمين محيط العمل والسور المعدني الخارجي.",

          "نصب وتدعيم شبكات السقالات المعدنية والممرات والمنصات الخشبية، ثم تركيب وضبط الأساسات المعدنية وحوامل الواجهات بدقة خلال الورديات النهارية والليلية.",
        ],
      },

      {
        title:
          "المرحلة الثانية: تنسيق تركيب الكلادينج والزجاج وتشوين الخامات والرفع وضبط الواجهات",

        points: [
          "تنظيم تشوين ألواح الواجهات والقطاعات المعدنية على الطباليات، وتنسيق عمليات الرفع وتركيب ألواح الكلادينج الألومنيوم باللونين الرمادي الداكن والفاتح والزجاج الأزرق العاكس على واجهات المبنى وأدواره المختلفة.",

          "مراجعة استقامة الأساسات المعدنية والحوامل وأنظمة الواجهات، وفحص الفواصل بين ألواح الكلادينج والزجاج، واستمرار إجراءات السلامة وتأمين السقالات طوال فترة التركيب.",
        ],
      },

      {
        title:
          "المرحلة الثالثة: الضبط النهائي وتنظيم المعدات والتسليم المرحلي للمشروع",

        points: [
          "إجراء المراجعة النهائية لاستقامة وثبات الأساسات المعدنية وأنظمة الواجهات، وفحص سلامة السقالات ومعدات التركيب ومركبات الرفع وتجهيزات الموقع المختلفة.",

          "تنظيم الخامات المشونة ورفع مخلفات التنفيذ والمعدات الزائدة، ومراجعة جاهزية المبنى لمراحل استكمال الواجهات اللاحقة واستمرار التشغيل ضمن قطاع البنية التحتية اللوجستية.",
        ],
      },
    ],
  },

  // Put the photos in public/projects/future-building-metal-facade-foundations-new-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 5), // TODO: replace 32 with the actual image count
};
