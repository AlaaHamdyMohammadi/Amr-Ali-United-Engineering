import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "villa-construction-finishing-sixth-district-obour";

export const villaConstructionFinishingSixthDistrictObour: ProjectItem = {
  id: "project-25", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Villa Construction and Finishing - 6th District, Obour City",
    ar: "إنشاء وتشطيب فيلا سكنية بالحي السادس - مدينة العبور",
  },
  sector: SECTORS.residential,
  section: {
    en: "Custom Villas and Residential Units",
    ar: "فلل ووحدات سكنية مخصصة",
  },
  location: LOCATIONS.obour6,
  year: both("2023"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 450, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "6 months", ar: "6 أشهر" },

  description: {
    en: "A complete turnkey project to build and finish a luxury classic residential villa in the 6th District of Obour City in 2023. The scope covered erecting the villa's structural frame and surrounding boundary walls, and delivering complete architectural facades clad in natural stone (Hashemi and Mica) with cornices and carved balcony balustrades. It also included fabricating and installing the wrought iron gates and protective grilles, and paving the side courtyards and paths in the finest marble, with planters and exterior landscaping.",
    ar: "مشروع متكامل لإنشاء وتشطيب فيلا سكنية كلاسيكية فاخرة في الحي السادس بمدينة العبور عام 2023، بنظام تسليم المفتاح. شمل نطاق الأعمال تشييد الهيكل الإنشائي للفيلا والأسوار المحيطة، وتنفيذ واجهات معمارية متكاملة مكسوة بالحجر الطبيعي (الهاشمي والمايكا) والكرانيش وبرامق الشرفات المنحوتة، بالإضافة إلى تصنيع وتركيب البوابات والحمايات الحديدية، وتبليط الساحات والممرات الجانبية بأفخر أنواع الرخام مع أحواض الزراعة واللاندسكيب الخارجي.",
  },

  materials: {
    en: [
      "Natural stone for facades and walls (Natural Stone Cladding): panels and columns of natural Hashemi stone in warm cream, supported by classic carved cornices, balcony balustrades and finely selected stone pieces",
      "Natural marble for exterior floors and borders (Natural Marble Flooring & Borders): polished, anti-slip treated natural marble tiles for the side courtyards, framed by dark black marble borders and marble planters",
      "Wrought iron gates and railings (Wrought Iron Gates & Railings): main gates and protective grilles for windows and walls in geometric and radial designs, coated with electrostatic paint that resists rust and weather",
      "Mechanical and cementitious stone fixing (Stone Anchors & Polymer Mortar): galvanized metal anchors and polymer-reinforced adhesive mortar to keep the heavy stone cladding secure on the high facades",
      "Interlock paving tiles and concrete kerbs for pavements (Interlock Paving): paving the exterior pavements around the villa and landscaping natural turf and shrubs along the boundary wall",
    ],
    ar: [
      "حجر طبيعي للواجهات والأسوار (Natural Stone Cladding): ألواح وأعمدة من الحجر الهاشمي الطبيعي باللون الكريمي الدافئ، مدعمة بكرانيش وبرامق شرفات كلاسيكية منحوتة ومفروزات حجرية دقيقة",
      "رخام طبيعي للأرضيات والوزرات الخارجية (Natural Marble Flooring & Borders): بلاطات رخام طبيعي مصقولة ومعالجة ضد الانزلاق للساحات الجانبية، محددة بإطارات (كنارات) من الرخام الأسود الداكن وأحواض زراعة رخامية",
      "بوابات وأسوار حديد مشغول (Wrought Iron Gates & Railings): بوابات رئيسية وحمايات للنوافذ والأسوار بتصميمات هندسية وشعاعية، مطلية بدهانات إلكتروستاتيك مقاومة للصدأ والعوامل الجوية",
      "مونة تثبيت ميكانيكي وأسمنتي للأحجار (Stone Anchors & Polymer Mortar): مثبتات معدنية مجلفنة ومونة لصق معززة بالبوليمرات لضمان ثبات التكسيات الحجرية الثقيلة على الواجهات المرتفعة",
      "بلاطات إنترلوك وبردورات خرسانية للأرصفة (Interlock Paving): رصف الأرصفة الخارجية المحيطة بالفيلا وتنسيق مسطحات النجيل الطبيعي والشجيرات بمحاذاة السور الخارجي",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Accurately fixing heavy stone cladding and projecting cornices across 3 floors",
        challenge:
          "The multi-floor facade has architectural projections, balcony balustrades and heavy stone cornices that need extremely secure fixing so thermal expansion and contraction do not affect them.",
        solution:
          "Adopting a dual mechanical and cementitious fixing system using galvanized anchors and high-adhesion polymer mortar, with engineering levels and string lines to keep the horizontal and vertical stone joints perfectly straight.",
      },
      {
        title:
          "Setting drainage falls in the wide marble courtyards around the villa",
        challenge:
          "Paving the side paths and open courtyards in natural marble requires fast drainage of rain and wash water, without it pooling around the foundations or damaging the marble planters.",
        solution:
          "Casting a concrete screed with studied falls towards hidden drainage points and gullies, laying the marble with insulated expansion joints, and building raised marble planters waterproofed on the inside.",
      },
      {
        title:
          "Concealing exterior utilities and electrical boxes in harmony with the classic facade",
        challenge:
          "Electricity meter boards and water lines on the boundary wall and in the side path could spoil the villa's classic appearance.",
        solution:
          "Integrating the utility boxes into recesses in the stone wall and matching their color to the stone, arranging the supply pipes at the end of the side path, and securing the villa's entrances with iron gates designed to fit the building's architectural character.",
      },
    ],
    ar: [
      {
        title:
          "تثبيت التكسيات الحجرية الثقيلة والكرانيش البارزة عبر 3 طوابق بدقة",
        challenge:
          "واجهة الفيلا متعددة الأدوار وتحتوي على بروزات معمارية وبرامق شرفات وكرانيش حجرية ثقيلة تتطلب تثبيتاً فائق الأمان لمنع تأثرها بعوامل التمدد والانكماش الحراري.",
        solution:
          "اعتماد نظام التثبيت الميكانيكي والأسمنتي المزدوج باستخدام كانات مجلفنة ومونة بوليمرية عالية الالتصاق، مع ضبط الشرب والخيوط الهندسية لضمان استقامة الفواصل الأفقية والرأسية للحجر بدقة متناهية.",
      },
      {
        title: "ضبط ميول تصريف المياه في الساحات الرخامية الواسعة المحيطة بالفيلا",
        challenge:
          "تبليط الممرات الجانبية والساحات المفتوحة بالرخام الطبيعي يتطلب تصريفاً سريعاً لمياه الأمطار والغسيل دون تجمعها حول الأساسات أو إتلاف أحواض الزراعة الرخامية.",
        solution:
          "تنفيذ طبقة لياسة خرسانية بميول هندسية مدروسة نحو نقاط الصرف والصفايات المخفية، وتركيب الرخام مع فواصل تمدد معزولة، وبناء أحواض زراعة رخامية مرتفعة ومعزولة مائياً من الداخل.",
      },
      {
        title:
          "تأمين المرافق الخارجية وصناديق الكهرباء وتناغمها مع الواجهة الكلاسيكية",
        challenge:
          "وجود لوحات عدادات الكهرباء وتمديدات المياه على السور الخارجي وفي الممر الجانبي، مما قد يخل بالمظهر الجمالي الكلاسيكي للفيلا.",
        solution:
          "دمج صناديق المرافق داخل تجاويف السور الحجري وتطابق ألوانها مع الحجر، وتنظيم مواسير التغذية في نهاية الممر الجانبي مع تأمين مداخل الفيلا ببوابات حديدية مصممة خصيصاً لتتكامل مع الطابع المعماري للمبنى.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Structural works, groundwork and waterproofing",
        points: [
          "Building the concrete frame and masonry of the villa and the boundary walls, and laying the basic drainage, electrical and irrigation groundwork.",
          "Applying waterproofing to the roofs, balconies and exterior planters to protect the structure from moisture.",
        ],
      },
      {
        title: "Phase 2: Natural stone facade cladding and metalwork",
        points: [
          "Installing the Hashemi stone panels, columns, cornices and carved balcony balustrades across all the villa's facades and walls.",
          "Fabricating and installing the main iron gates and the window and wall grilles, treated against rust.",
        ],
      },
      {
        title: "Phase 3: Marble flooring, landscaping and handover",
        points: [
          "Laying the natural marble floors and dark borders in the side courtyards, and paving the exterior pavements with interlock tiles.",
          "Planting natural turf and shrubs along the boundary wall, carrying out a full inspection of all finishes and utilities and handing over the whole villa.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: الأعمال الإنشائية والتأسيس والعزل المائي",
        points: [
          "تنفيذ الهيكل الخرساني والمباني للفيلا والأسوار الخارجية، ومد التأسيسات الأساسية للصرف والكهرباء والري.",
          "تطبيق العزل المائي للأسطح والشرفات وأحواض الزراعة الخارجية لحماية الهيكل من الرطوبة.",
        ],
      },
      {
        title: "المرحلة الثانية: تجليد الواجهات بالحجر الطبيعي والتركيبات المعدنية",
        points: [
          "تركيب ألواح الحجر الهاشمي والأعمدة والكرانيش وبرامق الشرفات المنحوتة لكافة واجهات الفيلا والأسوار.",
          "تصنيع وتركيب البوابات الحديدية الرئيسية وحمايات النوافذ والأسوار المعالجة ضد الصدأ.",
        ],
      },
      {
        title: "المرحلة الثالثة: تشطيب الأرضيات الرخامية واللاندسكيب والتسليم",
        points: [
          "تركيب أرضيات الرخام الطبيعي والكنارات الداكنة في الساحات الجانبية، ورصف الأرصفة الخارجية ببلاطات الإنترلوك.",
          "زراعة النجيل الطبيعي والشجيرات بمحاذاة السور، وإجراء الفحص الشامل لكافة التشطيبات والمرافق وتسليم الفيلا بالكامل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/villa-construction-finishing-sixth-district-obour/1.jpg … N.jpg
  images: galleryOf(slug, 10), // TODO: image count was not given, set the real number
};