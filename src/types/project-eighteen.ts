import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "super-lux-garden-apartment-third-district-obour";

export const superLuxGardenApartmentThirdDistrictObour: ProjectItem = {
  id: "project-18", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Super Lux Ground Floor Apartment Finishing with Garden - 3rd District, Obour City",
    ar: "تشطيب شقة سكنية سوبر لوكس أرضي بحديقة بالحي الثالث - مدينة العبور",
  },
  sector: SECTORS.residential,
  section: {
    en: "Integrated Residential Finishing",
    ar: "تشطيبات سكنية متكاملة",
  },
  location: LOCATIONS.obour3, // add to shared.ts if it does not exist
  year: both("2023"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 220, // square meters, the private garden is additional
  duration: { en: "3.5 months", ar: "3 أشهر ونصف" },

  description: {
    en: "A complete turnkey project to finish and fit out a super lux ground floor apartment with a private garden in the 3rd District of Obour City in 2023. The scope covered a radical transformation of the unit, its external facade and garden from an unfinished structural state surrounded by fill and debris into a fully integrated architectural showpiece. It included refined interior finishes, renovation of the building facades, arched boundary walls and wrought iron gates, and landscaping of the private garden with geometric planters, interlock paving and an advanced decorative night lighting system.",
    ar: "مشروع متكامل لتشطيب وتجهيز شقة سكنية دور أرضي بحديقة خاصة بمستوى سوبر لوكس في الحي الثالث بمدينة العبور عام 2023، بنظام تسليم المفتاح. شمل نطاق الأعمال التحويل الجذري للوحدة والواجهة الخارجية والحديقة من الحالة الإنشائية غير المكتملة والمحاطة بالردم والمخلفات إلى تحفة معمارية متكاملة، وتضمن تشطيبات داخلية راقية، وتجديد واجهات المبنى والأسوار المقوسة وبوابات الحديد المشغول، وتنسيق الحديقة الخاصة بأحواض الزراعة الهندسية وبلاطات الإنترلوك، وتوزيع منظومة إنارة ليلية ديكورية متطورة.",
  },

  materials: {
    en: [
      "Weather-resistant exterior paints (acrylic and textured coatings): highly durable coatings that resist dust and sunlight, unifying the facade and arched walls in warm cream and beige shades",
      "Interlock paving tiles and treated concrete kerbs: paving the paths and courtyards around the garden in hard-wearing interlocking designs with slopes for water drainage",
      "Natural stone and exterior porcelain for cladding and reveals: cladding the facade columns, fitting raised decorative cornices and mouldings around the windows, and building raised planters clad in stone and marble",
      "Insulated aluminium sections and wrought iron: dark aluminium windows with heat and sound insulating glass, plus renovation and rust-resistant coating of the gates and wrought iron arches",
      "Insulated wall and ground light fittings (IP65 outdoor lighting): Up/Down wall lights and recessed garden spotlights that highlight the arches and planting at night",
      "Green areas, ornamental planting and decorative gravel: natural turf, ornamental palms, shrubs and white gravel for the landscape beds",
      "Super lux interior finishing materials: porcelain, gypsum boards and washable paints",
    ],
    ar: [
      "دهانات واجهات خارجية مقاومة للعوامل الجوية (Exterior Acrylic & Textured Coatings): طلاءات عالية المتانة مقاومة للأتربة وأشعة الشمس، لتوحيد لون الواجهة والأسوار المقوسة بالدرجات الكريمية والبيج الدافئة",
      "بلاطات إنترلوك وبردورات خرسانية معالجة (Interlock Paving): رصف الممرات والساحات المحيطة بالحديقة بتصميمات متداخلة عالية التحمل ومزودة بميول لتصريف المياه",
      "حجر طبيعي وبورسلين خارجي للتكسيات والحلوق: تجليد أعمدة الواجهة، وتركيب كرانيش وحليات ديكورية بارزة حول النوافذ، وبناء أحواض زراعة مرتفعة مكسوة بالحجر والرخام",
      "قطاعات ألوميتال عازلة وحديد مشغول (Alumetal & Wrought Iron): نوافذ ألوميتال داكنة بزجاج عازل للحرارة والصوت، مع تجديد وطلاء البوابات وأقواس الحديد المشغول (الفيرفورجيه) بمواد مقاومة للصدأ",
      "وحدات إنارة جدارية وأرضية معزولة (IP65 Outdoor Lighting): كشافات إضاءة جدارية ثنائية الاتجاه (Up/Down Lights) وكشافات غاطسة بالحديقة لإبراز تفاصيل الأقواس والنباتات ليلاً",
      "مسطحات خضراء وزراعات زينة وحصى ديكوري: نجيل طبيعي ونخيل زينة وشجيرات وحصى أبيض ديكوري لتنسيق أحواض اللاندسكيب",
      "خامات التشطيب الداخلي السوبر لوكس: بورسلين وجبسوم بورد ودهانات قابلة للغسيل",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Poor condition of the garden and entrance with heavy fill and construction debris",
        challenge:
          "The private garden and entrance were received unpaved and full of rubble, fill and soil, with uneven ground levels around the arched wall and iron gates.",
        solution:
          "Removing all debris and fully leveling the soil, setting the levels of the paths and garden, and insulating the foundations and lower walls to protect them from irrigation and planting soil moisture.",
      },
      {
        title:
          "Upgrading the facade and arched walls while keeping the property's identity",
        challenge:
          "The paint on the facade and arched walls had aged and the ironwork had rusted, calling for an architectural treatment that gives the unit a modern, luxurious character in harmony with the building.",
        solution:
          "Renewing the facade with raised mouldings and cornices around the windows and stone cladding on the columns, treating and coating the gates and wrought iron with protective materials, and unifying the exterior paint with wall lighting that highlights the arches and entrance.",
      },
      {
        title:
          "Fitting seating, paths and green areas into a limited garden space",
        challenge:
          "The outdoor space had to be divided between clean walkways and permanent planters without wasting area or harming the building's insulation.",
        solution:
          "Dividing the garden geometrically by paving the paths with interlock tiles and building insulated, raised concrete planters in the middle and corners, finished with natural turf, white gravel and varied planting.",
      },
    ],
    ar: [
      {
        title: "تدهور حالة الحديقة والمدخل ووجود ردم ومخلفات بناء كثيفة",
        challenge:
          "استلام الحديقة الخاصة والمدخل في حالة غير ممهدة مليئة بالركام والردم والأتربة، مع تباين في مناسيب الأرضية حول السور المقوس والبوابات الحديدية.",
        solution:
          "رفع كافة المخلفات وإجراء تسوية شاملة للتربة، وضبط مناسيب الممرات والحديقة، وعزل الأساسات والأسوار السفلية لحمايتها من رطوبة الري والتربة الزراعية.",
      },
      {
        title:
          "تأهيل وتحديث الواجهة المعمارية والأسوار المقوسة دون الإخلال بهوية العقار",
        challenge:
          "تقادم طلاء الواجهة الخارجي والأسوار ذات الأقواس وصدأ المشغولات الحديدية، مما استدعى معالجة معمارية تمنح الوحدة طابعاً عصرياً فاخراً يتناغم مع المبنى.",
        solution:
          "تجديد الواجهة بإضافة حليات وكرانيش بارزة حول النوافذ وتجليد الأعمدة بالحجر، ومعالجة وطلاء البوابات والحديد المشغول بمواد عازلة، وتوحيد الدهانات الخارجية مع توزيع إضاءة جدارية أبرزت جمال الأقواس والمدخل.",
      },
      {
        title:
          "تصميم وتنفيذ حديقة متكاملة تجمع بين الجلسات والممرات والمسطحات الخضراء في مساحة محددة",
        challenge:
          "الحاجة لتوزيع المساحة الخارجية للحديقة بين ممرات حركة نظيفة وأحواض زراعة دائمة دون إهدار المساحة أو الإضرار بعزل المبنى.",
        solution:
          "تقسيم الحديقة هندسياً عبر رصف الممرات ببلاطات الإنترلوك، وبناء أحواض زراعة خرسانية معزولة ومرتفعة بالمنتصف والزوايا وتنسيقها بالنجيل الطبيعي والحصى الأبيض والنباتات المتنوعة.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Site clearing and interior and exterior groundwork",
        points: [
          "Removing construction debris and fill from the apartment and private garden, and setting the engineering levels of the unit and entrance.",
          "Carrying out the internal electromechanical groundwork (plumbing, electrical and A/C) and running the outdoor lighting and irrigation networks.",
        ],
      },
      {
        title: "Phase 2: Super lux interior finishing and facade upgrade",
        points: [
          "Carrying out plastering, bathroom waterproofing, porcelain flooring, suspended ceilings and interior paints.",
          "Fitting the architectural mouldings and cornices around the windows, and repainting the facade, arched walls and iron gates.",
        ],
      },
      {
        title: "Phase 3: Landscaping, outdoor lighting and handover",
        points: [
          "Paving the garden paths with interlock tiles, and building and cladding the raised planters with natural turf, gravel and plants.",
          "Fitting the outdoor lights and aluminium sections, fully testing every system and handing over the project ready to move in.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تصفية الموقع والتأسيسات الداخلية والخارجية",
        points: [
          "رفع مخلفات البناء والردم من الشقة والحديقة الخاصة، وضبط المناسيب الهندسية للوحدة والمدخل.",
          "تنفيذ التأسيسات الكهروميكانيكية الداخلية (السباكة والكهرباء والتكييف) وتمديد شبكات الإنارة والري الخارجية.",
        ],
      },
      {
        title: "المرحلة الثانية: التشطيبات الداخلية السوبر لوكس وتأهيل الواجهة",
        points: [
          "تنفيذ أعمال المحارة والعزل المائي للحمامات، وتركيب أرضيات البورسلين والأسقف المعلقة، وتنفيذ الدهانات الداخلية.",
          "تركيب الحليات والكرانيش المعمارية للنوافذ، وتجديد طلاء الواجهة والأسوار المقوسة والبوابات الحديدية.",
        ],
      },
      {
        title: "المرحلة الثالثة: أعمال اللاندسكيب والإنارة الخارجية والتسليم",
        points: [
          "رصف ممرات الحديقة ببلاطات الإنترلوك، وبناء وتجليد أحواض الزراعة المرتفعة وتزويدها بالنجيل الطبيعي والحصى والنباتات.",
          "تركيب كشافات الإضاءة الخارجية وقطاعات الألوميتال، وإجراء الفحص الشامل لكافة الأنظمة، وتسليم المشروع جاهزاً للسكن.",
        ],
      },
    ],
  },

  // put the photos in public/projects/super-lux-garden-apartment-third-district-obour/1.jpg … N.jpg
  images: galleryOf(slug, 8), // TODO: guessed from "Screenshot (116).jpg +3", set the real number
};
