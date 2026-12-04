import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "prefab-sandwich-panel-house-port-said";

export const prefabSandwichPanelHousePortSaid: ProjectItem = {
  id: "project-15", // TODO: make sure this id is not already used
  slug,

  title: {
    en: "Prefabricated Sandwich Panel House - Port Said",
    ar: "إنشاء مبنى سكني سابق التجهيز (ساندوتش بانل) ببورسعيد",
  },
  sector: SECTORS.residential,
  section: {
    en: "Integrated Residential Finishing",
    ar: "تشطيبات سكنية متكاملة",
  },
  sectionKey: "residentialFinishing",
  location: LOCATIONS.portSaid,
  year: both("2022"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 120,
  duration: { en: "30 days", ar: "30 يوم" },

  description: {
    en: "A complete project to design, build and assemble a prefabricated house in Port Said in 2022. The building used thermally and acoustically insulated sandwich panels fixed on a reinforced concrete base, with full interior residential finishes including suspended ceilings (Armstrong tiles), electrical and lighting networks, and insulated, tightly sealed aluminum doors and windows, giving a comfortable, highly durable living environment that stands up to coastal weather, delivered in record time.",
    ar: "مشروع متكامل لتصميم وتنفيذ وتجميع وحدة سكنية سابقة التجهيز (Prefabricated House) بمحافظة بورسعيد عام 2022. اعتمد البناء على نظام ألواح الساندوتش بانل (Sandwich Panels) المعزولة حرارياً وصوتياً والمثبتة على قاعدة خرسانية مسلحة، مع تنفيذ تشطيبات سكنية داخلية متكاملة شملت الأسقف المعلقة (بلاطات أرمسترونج)، وتمديدات الكهرباء والإنارة، وتركيب نوافذ وأبواب ألوميتال معزولة ومحكمة الغلق لتوفير بيئة معيشية مريحة وعالية المتانة تواجه الظروف المناخية الساحلية في وقت قياسي.",
  },

  materials: {
    en: [
      "Insulated sandwich panels for walls and roofs: galvanized, electrostatically painted steel sheets filled with high-density polyurethane (PU) for maximum thermal and acoustic insulation and resistance to coastal humidity",
      "Galvanized steel structure and sections: angles and posts treated against rust and corrosion, to fix the walls and keep the house stable",
      "Armstrong acoustic ceiling tiles: grid suspended ceilings that insulate sound, are easy to maintain, and cover the electrical runs for a clean interior look",
      "Insulated aluminum doors and sliding windows: tightly sealed white aluminum sections with double glazing and rubber seals to stop dust, water and noise",
      "Insulated reinforced concrete slab: a level, salt-resistant concrete slab to fix the metal structure and block ground moisture",
      "Flashing and sealants: metal cover angles and polyurethane silicone to seal the joints and external corners against rain",
    ],
    ar: [
      "ألواح ساندوتش بانل (Sandwich Panels) معزولة للحوائط والأسقف: ألواح صاج مجلفن ومدهون إلكتروستاتيك محشوة بمادة البولي يوريثان (PU) عالية الكثافة لتحقيق أقصى عزل حراري وصوتي ومقاومة الرطوبة الساحلية",
      "شاسيهات وقطاعات معدنية مجلفنة (Galvanized Steel Structure): زوايا وقوائم حديدية معالجة ضد الصدأ والتآكل لتثبيت الحوائط وضمان اتزان المبنى السكني",
      "بلاطات أسقف معلقة (Armstrong Acoustic Ceiling Tiles): أسقف معلقة شبكية عازلة للصوت وسهلة الصيانة لتغطية التمديدات الكهربائية وتوفير مظهر داخلي أنيق",
      "أبواب ونوافذ ألوميتال معزولة (Alumetal Doors & Sliding Windows): قطاعات ألومنيوم بيضاء محكمة الغلق مزودة بزجاج مزدوج (Double Glazing) وصدادات مطاطية لمنع تسرب الأتربة والمياه والضوضاء",
      "قاعدة خرسانية مسلحة معزولة (Reinforced Concrete Slab): لبشة خرسانية مستوية ومقاومة للأملاح لتثبيت الهيكل المعدني ومنع نفاذ الرطوبة الأرضية",
      "إكسسوارات تقفيل وفلاشينج (Flashing & Sealants): زوايا تغطية معدنية وسيليكون بولي أوريثان عازل لتأمين الفواصل والزوايا الخارجية ضد الأمطار",
    ],
  },

  challenges: {
    en: [
      {
        title: "High coastal humidity and salinity in Port Said",
        challenge:
          "Metal structures and connections in coastal areas are at risk of fast rust and corrosion because of the high humidity and salts in the air.",
        solution:
          "Using sandwich panels with double corrosion-resistant protective coatings, galvanizing all steel sections and fixing angles, and insulating the concrete base with bituminous materials so ground moisture cannot reach the structure.",
      },
      {
        title: "Full thermal and water insulation against weather swings",
        challenge:
          "The metal nature of prefabricated buildings can lead to high indoor temperatures in summer, or rain leaking through the panel joints and openings in winter.",
        solution:
          "Using sandwich panels with a high-density polyurethane insulation thickness, building in studied roof slopes to drain rain, sealing every external joint and opening with polyurethane (PU) silicone, and fitting flashing sections that stop leaks.",
      },
      {
        title: "Fast execution to a record schedule on an open site",
        challenge:
          "The need to hand over the house ready to live in, with full interior finishes, in a very short time while keeping the slopes accurate and the structure stable.",
        solution:
          "Manufacturing and cutting the panels and sections to exact sizes in advance at the factory, then running on-site assembly, suspended ceilings and electrical works in parallel to finish at the highest quality without wasting time.",
      },
    ],
    ar: [
      {
        title: "الرطوبة الساحلية العالية والملوحة في محافظة بورسعيد",
        challenge:
          "تعرض الهياكل المعدنية والوصلات في المناطق الساحلية لخطر التآكل والصدأ السريع بسبب ارتفاع نسب الرطوبة والأملاح في الجو.",
        solution:
          "استخدام ألواح ساندوتش بانل مطلية بطبقات حماية مزدوجة ومقاومة للتآكل، مع جلفنة كافة القطاعات الحديدية وزوايا التثبيت، وعزل القاعدة الخرسانية بمواد بيتومينية لمنع وصول الرطوبة للهيكل.",
      },
      {
        title: "تأمين العزل الحراري والمائي التام للمبنى ضد تقلبات الطقس",
        challenge:
          "الطبيعة المعدنية للمباني سابقة التجهيز قد تؤدي لارتفاع درجات الحرارة صيفاً أو تسرب مياه الأمطار من فواصل التقاء الألواح والفتحات شتاءً.",
        solution:
          "اعتماد ألواح ساندوتش بانل بسماكة عزل بولي يوريثان عالية الكثافة، وتنفيذ ميول هندسية مدروسة للسقف لتصريف الأمطار، مع تقفيل جميع الفواصل الخارجية والفتحات بسيليكون بولي أوريثان (PU) وتركيب قطاعات (Flashing) مانعة للتسريب.",
      },
      {
        title: "سرعة التنفيذ والالتزام بالجدول الزمني القياسي في موقع مفتوح",
        challenge:
          "الحاجة لتسليم الوحدة السكنية جاهزة للسكن والتشغيل الكامل بالتشطيبات الداخلية خلال فترة وجيزة جداً مع الحفاظ على دقة الميول والاتزان الإنشائي.",
        solution:
          "تصنيع وتقطيع الألواح والقطاعات بالمقاسات الدقيقة مسبقاً بالمصنع، وتنفيذ أعمال التجميع والتركيب الميداني والأسقف المعلقة والكهرباء بالتوازي لإنهاء المشروع بأعلى جودة دون هدر للوقت.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Site preparation and pouring the concrete base",
        points: [
          "Leveling the ground and setting the engineering levels precisely so the building sits flat.",
          "Pouring the salt-resistant reinforced concrete base and fully insulating it, ready to receive the metal structure.",
        ],
      },
      {
        title: "Phase 2: Installing the metal structure and sandwich panels",
        points: [
          "Fixing the galvanized steel angles and posts, then lifting and installing the sandwich panel walls and roof with the tongue-and-groove system.",
          "Fitting the external flashing angles and insulating every joint against water and wind.",
        ],
      },
      {
        title: "Phase 3: Interior finishing, openings and handover",
        points: [
          "Installing the suspended ceiling grid (Armstrong tiles), running the electrical routes and fitting the interior lighting.",
          "Fixing the insulated external door and the aluminum sliding windows, then running insulation and operation tests and the final handover.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الموقع وصب القاعدة الخرسانية",
        points: [
          "تسوية الأرضية وتحديد المناسيب الهندسية بدقة لضمان استواء المبنى.",
          "صب القاعدة الخرسانية المسلحة المقاومة للأملاح وعزلها بالكامل لتكون جاهزة لاستقبال الهيكل المعدني.",
        ],
      },
      {
        title: "المرحلة الثانية: تركيب الهيكل المعدني وألواح الساندوتش بانل",
        points: [
          "تثبيت الزوايا والقوائم الحديدية المجلفنة ورفع وتركيب حوائط وأسقف الساندوتش بانل بنظام العاشق والمعشوق.",
          "تركيب زوايا التقفيل الخارجية (Flashing) وعزل كافة الفواصل ضد المياه والرياح.",
        ],
      },
      {
        title:
          "المرحلة الثالثة: التشطيبات السكنية الداخلية وتركيب الفتحات والتسليم",
        points: [
          "تركيب شبكات الأسقف المعلقة (بلاطات أرمسترونج) وتمديد مسارات الكهرباء ووحدات الإضاءة الداخلية.",
          "تثبيت الباب الخارجي المعزول والشبابيك الألوميتال الجرارة، وإجراء اختبارات العزل والتشغيل والتسليم النهائي.",
        ],
      },
    ],
  },

  // put the photos in public/projects/prefab-sandwich-panel-house-port-said/1.jpg … N.jpg
  images: galleryOf(slug, 11), // TODO: image count was not given, set the real number
};
