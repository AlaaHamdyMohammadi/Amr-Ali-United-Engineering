import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "landscape-pools-la-vista-compound-cairo";

export const landscapePoolsLaVistaCompoundCairo: ProjectItem = {
  id: "project-22", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Landscape, Site Development and Swimming Pools - La Vista Compound, Cairo",
    ar: "لاندسكيب وتنسيق الموقع العام وحمامات السباحة بكمباوند لافيستا - القاهرة",
  },
  sector: SECTORS.residential,
  section: {
    en: "Luxury Compound Design",
    ar: "تصميم مجمعات فاخرة",
  },
  location: LOCATIONS.laVista, // add to shared.ts if it does not exist
  year: both("2022"),
  status: STATUS.completed,
  client: {
    en: "La Vista Compound Management / Real Estate Development Division",
    ar: "إدارة كمباوند لافيستا / قطاع التطوير العقاري",
  },
  area: 5000,
  duration: { en: "5 months", ar: "5 أشهر" },

  description: {
    en: "A complete turnkey project delivering the landscaping, general site development, water lagoon and swimming pools between the residential units of La Vista Compound in Cairo Governorate in 2022. The scope covered a full transformation of the central area from concrete construction and building material stockpiles into a luxury residential resort. It included lining and finishing the swimming pools and the connected lagoon, building wooden and metal bridges and crossings over the water, laying the surrounding stone paths, planting royal palms and green areas, and installing the lighting system, shades and relaxation areas.",
    ar: "مشروع متكامل لتنفيذ أعمال اللاندسكيب وتنسيق الموقع العام واللاجون المائي وحمامات السباحة بين الوحدات السكنية بكمباوند لافيستا في محافظة القاهرة عام 2022، بنظام تسليم المفتاح. شمل نطاق الأعمال التحويل الشامل للمنطقة الوسطى من مرحلة الإنشاءات الخرسانية وتشوينات البناء إلى منتجع سكني فاخر، وتضمن تبطين وتشطيب حمامات السباحة واللاجون المتصل، وإنشاء الجسور والمعابر الخشبية والمعدنية فوق المسطحات المائية، وتنفيذ الممرات الحجرية المحيطة، وزراعة أشجار النخيل الملكي والمسطحات الخضراء، وتوزيع منظومة الإنارة والمظلات ومناطق الاسترخاء.",
  },

  materials: {
    en: [
      "Pool ceramic and mosaic tiles (Pool Ceramic & Mosaic Tiles): blue tiles highly resistant to chemicals, chlorine and water pressure, lining the floor and sides of the lagoon and swimming pools",
      "Multi-layer cementitious and chemical waterproofing compounds (Waterproofing Membranes): waterproofing the concrete structures of the pools and pump rooms and preventing any leakage towards the building foundations",
      "Stamped concrete flooring and anti-slip stone tiles (Stamped Concrete & Anti-Slip Stone): paving the wide paths and courtyards around the pools while resisting moisture and sunlight",
      "Treated wood and rust-resistant stainless steel (Treated Wood & 316 Stainless Steel): building the bridges and crossings over the water channels and the protective railings around the lagoon",
      "Royal palms, natural turf and ornamental planting: tall palm trees, flowering shrubs and plant hedges that define the paths and add privacy",
      "Insulated classic lamp posts and beach umbrellas (IP65 Lamp Posts & Outdoor Umbrellas): moisture-resistant outdoor lighting units, plus furniture and umbrellas for the seating and relaxation areas around the water",
    ],
    ar: [
      "بلاطات سيراميك وموزاييك حمامات السباحة (Pool Ceramic & Mosaic Tiles): بلاطات زرقاء عالية المقاومة للكيماويات والكلور وضغط المياه لتبطين قاع وجوانب اللاجون وحمامات السباحة",
      "مركبات عزل مائي أسمنتية وكيميائية متعددة الطبقات (Waterproofing Membranes): لعزل الهياكل الخرسانية لحمامات السباحة وغرف الطلمبات ومنع أي تسريب للمياه نحو أساسات العمارات",
      "أرضيات خرسانية مطبوعة وبلاطات حجرية مانعة للانزلاق (Stamped Concrete & Anti-Slip Stone): لتبليط الممرات الواسعة والساحات المحيطة بحمامات السباحة مع مقاومة الرطوبة وأشعة الشمس",
      "أخشاب معالجة وستانلس ستيل مقاوم للصدأ (Treated Wood & 316 Stainless Steel): لإنشاء الجسور والمعابر فوق الممرات المائية ودرابزينات الحماية المحيطة باللاجون",
      "أشجار نخيل ملكي ومسطحات نجيل طبيعي وزراعات زينة: أشجار نخيل شاهقة وشجيرات مزهرة وأسوار نباتية (Hedges) لتحديد الممرات وإضفاء الخصوصية",
      "أعمدة إنارة كلاسيكية معزولة ومظلات شاطئية (IP65 Lamp Posts & Outdoor Umbrellas): وحدات إضاءة خارجية مقاومة للرطوبة وأثاث ومظلات لمناطق الجلوس والاسترخاء حول المسطحات المائية",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Landscape and pool works running alongside finishing of the surrounding building facades",
        challenge:
          "Metal scaffolding, concrete mixers and stockpiles of sand, brick and cement were on site while the facades of the residential buildings around the lagoon were being finished.",
        solution:
          "Dividing the site into isolated work zones with orange and metal safety barriers, and scheduling the floor pours and palm planting after the facade scaffolding came down to avoid damaged finishes or contaminated water bodies.",
      },
      {
        title:
          "Waterproofing accuracy and setting bridge levels over the water bodies",
        challenge:
          "The flowing, winding design of the lagoon and pools, with its several levels, demanded highly efficient waterproofing and pedestrian bridges linking both banks without affecting the waterproofing layers.",
        solution:
          "Applying full chemical waterproofing with water flood tests, and building pre-insulated concrete bases for the bridge supports and the metal and wooden railings before laying the mosaic tiles.",
      },
      {
        title:
          "Planting and moving huge royal palms and arranging irrigation networks around the paths",
        challenge:
          "Tall palms had to be lifted and fixed in the beds around the paths and pools without damaging the infrastructure or the paved walkways.",
        solution:
          "Preparing the planting pits and laying hidden drip and spray irrigation networks before paving the surrounding paths, and using specialist cranes to lower and fix the palms with secure engineered supports.",
      },
    ],
    ar: [
      {
        title:
          "تزامن أعمال اللاندسكيب وحمامات السباحة مع تشطيب واجهات العمارات المحيطة",
        challenge:
          "وجود سقالات معدنية وخلاطات خرسانة وتشوينات رمل وطوب وأسمنت في موقع العمل بالتزامن مع تشطيب واجهات المباني السكنية المحيطة باللاجون.",
        solution:
          "تقسيم الموقع إلى نطاقات عمل معزولة بحواجز أمان برتقالية ومعدنية (Safety Barriers)، وجدولة مراحل صب الأرضيات وزراعة النخيل عقب فك سقالات الواجهات لتفادي تلف التشطيبات أو تلوث المسطحات المائية.",
      },
      {
        title:
          "دقة العزل المائي وضبط مناسيب الجسور والمعابر فوق المسطحات المائية",
        challenge:
          "التصميم الانسيابي المتعرج للاجون وحمامات السباحة وتعدد مستوياته يتطلب عزلاً فائق الكفاءة مع تثبيت جسور للمشاة تربط بين ضفتي المسطح المائي دون التأثير على طبقات العزل.",
        solution:
          "تنفيذ عزل مائي كيميائي متكامل مع اختبارات غمر مائي، وتأسيس قواعد خرسانية معزولة مسبقاً لدعامات الجسور والدرابزينات المعدنية والخشبية قبل تركيب بلاط الموزاييك.",
      },
      {
        title:
          "زراعة ونقل أشجار النخيل الملكي الضخمة وتنسيق شبكات الري حول الممرات",
        challenge:
          "الحاجة لرفع وتثبيت أشجار نخيل عالية الارتفاع في الأحواض المحيطة بالممرات وحمامات السباحة دون الإضرار بالبنية التحتية أو الممرات المرصوفة.",
        solution:
          "تجهيز حفر الزراعة وتمديد شبكات الري بالتنقيط والرش المخفية قبل رصف الممرات المحيطة، واستخدام أوناش متخصصة لإنزال وتثبيت النخيل بدعامات هندسية محكمة.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Site clearing, waterproofing and hydraulic groundwork",
        points: [
          "Removing construction debris and stockpiles and leveling the central area surrounded by the buildings.",
          "Waterproofing the swimming pools and lagoon, and laying the filtration and water supply networks and the lighting and irrigation cables.",
        ],
      },
      {
        title: "Phase 2: Pool finishing, bridges and surrounding paths",
        points: [
          "Laying the blue ceramic and mosaic tiles inside the pools, and fixing the wooden bridges and railings.",
          "Casting and finishing the paths and courtyards around the pools with anti-slip flooring, and building the planting beds.",
        ],
      },
      {
        title: "Phase 3: Planting, lighting and final commissioning",
        points: [
          "Planting the royal palms, natural turf and flowering shrubs, and installing the classic lamp posts and umbrellas.",
          "Filling the swimming pools and lagoon, testing the filtration pumps and the irrigation and lighting systems, and handing over the project to the highest quality.",
        ],
      },
    ],
    ar: [
      {
        title:
          "المرحلة الأولى: تصفية الموقع والعزل المائي والتأسيسات الهيدروليكية",
        points: [
          "رفع مخلفات البناء والتشوينات وتسوية مناسيب المنطقة الوسطى المحاطة بالعمارات.",
          "تنفيذ أعمال العزل المائي لحمامات السباحة واللاجون، ومد شبكات الفلترة والتغذية المائية وكابلات الإنارة والري.",
        ],
      },
      {
        title: "المرحلة الثانية: تشطيب حمامات السباحة والجسور والممرات المحيطة",
        points: [
          "تركيب بلاطات السيراميك والموزاييك الأزرق داخل حمامات السباحة، وتثبيت الجسور الخشبية والدرابزينات.",
          "صب وتشطيب الممرات والساحات المحيطة بالأرضيات المقاومة للانزلاق وبناء أحواض الزراعة.",
        ],
      },
      {
        title: "المرحلة الثالثة: أعمال الزراعة والإنارة والتشغيل النهائي",
        points: [
          "زراعة أشجار النخيل الملكي والنجيل الطبيعي والشجيرات المزهرة، وتركيب أعمدة الإنارة الكلاسيكية والمظلات.",
          "ملء حمامات السباحة واللاجون، واختبار مضخات الفلترة ومنظومتي الري والإضاءة، وتسليم المشروع بأعلى جودة.",
        ],
      },
    ],
  },

  // put the photos in public/projects/landscape-pools-la-vista-compound-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 11), // TODO: image count was not given, set the real number
};
