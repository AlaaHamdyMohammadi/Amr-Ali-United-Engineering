import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "dice-underwear-facade-abu-qir-alexandria";

export const diceUnderwearFacadeAbuQirAlexandria: ProjectItem = {
  id: "project-35", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facade Renovation and Fit-out for DICE Underwear Ready-Made Clothing Company - Abu Qir Branch, Alexandria",
    ar: "تجديد وتجهيز واجهة شركة دايس للملابس الجاهزة (DICE Underwear) فرع أبو قير بمحافظة الإسكندرية",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Integrated Commercial Fit-out",
    ar: "تجهيزات تجارية متكاملة",
  },
  location: LOCATIONS.abuQirAlexandria, // add to shared.ts if it does not exist
  year: both("2023"),
  status: STATUS.completed,
  client: {
    en: "DICE Ready-Made Clothing Company / Retail commercial sector",
    ar: "شركة دايس للملابس الجاهزة / قطاع التجزئة التجاري",
  },
  area: 120, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "1 month", ar: "شهر واحد" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to renovate and clad the facade of the DICE ready-made clothing company branch on Abu Qir Street in Alexandria Governorate in 2023, from taking over the existing facade and preparing the supporting metal frame through to final handover with a modern, eye-catching commercial identity. The work covered installing a reinforced metal frame around the whole entrance frame, the projecting canopy and both sides, cladding the facade in high-quality black cladding panels that resist the coastal weather, fixing the illuminated raised letters (DICE UNDERWEAR) and the brand's signature color strip, distributing recessed spotlights in the entrance canopy, and installing the glazed frontage, door and metal shutter to protect the showroom.",
    ar: "مشروع متكامل لتجديد وتجليد واجهة فرع شركة دايس للملابس الجاهزة (DICE) بشارع أبو قير بمحافظة الإسكندرية عام 2023، بدءاً من استلام الواجهة القائمة وتجهيز الهيكل المعدني الحامل وحتى التسليم النهائي بهوية تجارية عصرية وجذابة. اعتمد التنفيذ على تركيب شاسيه معدني مقوى على كامل إطار المدخل والسقف البارز والجانبين، وتجليد الواجهة بألواح الكلادينج السوداء عالية الجودة المقاومة للعوامل الجوية الساحلية، مع تثبيت الحروف البارزة المضيئة (DICE UNDERWEAR) وشريط الألوان المميز للعلامة التجارية، وتوزيع كشافات الإضاءة الغاطسة في سقف المدخل، وتركيب الواجهة الزجاجية والباب والشتر المعدني لحماية المعرض.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: exterior cladding panels in glossy or matte black covered with a protective film during installation, used to clad the side columns, the facade frame and the projecting canopy",
      "Metal framing and sections: metal sections and angles fixed to the existing facade to form the frame that carries the cladding, the main sign and the lighting canopy",
      "Illuminated raised letters and brand logo: raised letters (DICE) with bright internal LED lighting and a panel in the brand's signature colors",
      "Recessed spotlights and electrical runs: rows of directional spotlights built into the cladding-clad entrance canopy, with insulated electrical connections",
      "Tempered glass frontage and metal shutter door: a display glass frontage protected by a temporary wrap during the work, with a sliding metal security door (shutter) to secure the showroom outside opening hours",
      "Metal scaffolding and installation equipment: light mobile metal scaffolding and fixing and electrical equipment for working on the shopfront without blocking the pavement or street traffic",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللون الأسود اللامع/المطفي مغطاة بطبقة حماية أثناء التركيب، استُخدمت لتجليد الأعمدة الجانبية وإطار الواجهة وسقف البروز الخارجي",
      "شاسيهات وقطاعات معدنية: قطاعات وزوايا معدنية مثبتة على الواجهة القائمة لتشكيل الإطار الحامل للكلادينج واللافتة الرئيسية وسقف الإضاءة",
      "حروف بارزة مضيئة وشعار العلامة التجارية: حروف بارزة (DICE) مزودة بإضاءة LED داخلية ساطعة ولوحة بالألوان المميزة للعلامة التجارية",
      "كشافات إضاءة غاطسة وتمديدات كهربائية: صفوف من كشافات الإضاءة الموجهة المدمجة في سقف المدخل المكسو بالكلادينج مع توصيلات كهربائية معزولة",
      "واجهات زجاجية سيكوريت وباب شتر معدني: واجهة زجاجية للعرض (فاترينة) محمية بطبقة تغليف مؤقتة أثناء العمل، مع باب حماية معدني جرار (شتر) لتأمين المعرض خارج أوقات العمل",
      "سقالات معدنية ومعدات تركيب: سقالات معدنية خفيفة متحركة ومعدات تثبيت وكهرباء للعمل على واجهة المحل دون إعاقة الرصيف أو حركة الشارع",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Working on a busy main street (Abu Qir Road) while keeping pedestrians and traffic flowing",
        challenge:
          "The showroom's position on busy Abu Qir Street in Alexandria, with nearby light poles and signs and a narrow pavement, demanded careful organization of the work and protection of passers-by.",
        solution:
          "Using a compact metal scaffold placed directly against the facade, and working in organized evening and daytime periods to install and test the lighting and illuminated letters without occupying the public road or blocking pedestrians.",
      },
      {
        title: "Resisting humidity and coastal salts in Alexandria",
        challenge:
          "The site's closeness to the sea, with the facade exposed to humidity, salt and wind, affects the service life of the cladding and the exterior electrical connections if they are not treated carefully.",
        solution:
          "Using cladding panels with high resistance to weather and salinity, protecting the metal framing, and insulating all the electrical connections for the illuminated letters and recessed spotlights against moisture.",
      },
      {
        title:
          "Integrating recessed lighting and illuminated raised letters with the protective shutter and glazed frontage",
        challenge:
          "The lighting had to be distributed evenly in the projecting canopy above the metal shutter and glazed frontage, with wires and transformers hidden and easy to maintain in future.",
        solution:
          "Cutting the recessed spotlight openings accurately in the upper cladding panels before fixing, allocating hidden routes for the cables and transformers, and setting the glazed frontage and metal shutter to run smoothly and straight.",
      },
    ],
    ar: [
      {
        title:
          "العمل في شارع رئيسي مزدحم (طريق أبو قير) مع الحفاظ على انسيابية المشاة والمرور",
        challenge:
          "موقع المعرض على شارع أبو قير الحيوي بالإسكندرية ووجود أعمدة إنارة ولافتات مجاورة وضيق مساحة الرصيف يتطلبان دقة في تنظيم العمل وتأمين المارة.",
        solution:
          "استخدام سقالة معدنية مدمجة ملاصقة للواجهة مباشرة، والعمل على فترات مسائية ونهارية منظمة لتركيب وتجربة الإضاءة والحروف المضيئة دون إشغال الطريق العام أو إعاقة حركة المشاة.",
      },
      {
        title: "مقاومة الرطوبة والأملاح الساحلية في مدينة الإسكندرية",
        challenge:
          "قرب الموقع من البحر وتعرض الواجهة للرطوبة والملوحة والرياح يؤثر على العمر الافتراضي للتكسيات والتوصيلات الكهربائية الخارجية إذا لم تُعالج بدقة.",
        solution:
          "استخدام ألواح كلادينج عالية المقاومة للعوامل الجوية والملوحة، وتأمين الشاسيهات المعدنية وعزل كافة التوصيلات الكهربائية الخاصة بالحروف المضيئة والكشافات الغاطسة ضد الرطوبة.",
      },
      {
        title:
          "دمج الإضاءة الغاطسة والحروف البارزة المضيئة مع شتر الحماية والواجهة الزجاجية",
        challenge:
          "الحاجة لتوزيع الإضاءة بشكل متوازن في سقف البروز الخارجي فوق الشتر المعدني والواجهة الزجاجية مع إخفاء الأسلاك والمحولات وسهولة صيانتها مستقبلاً.",
        solution:
          "تفريغ فتحات الكشافات الغاطسة بدقة في ألواح الكلادينج العلوية قبل التثبيت، وتخصيص مسارات مخفية للكابلات والمحولات، وضبط استقامة الواجهة الزجاجية والشتر المعدني بسلاسة تامة.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Preparing the facade and installing the metal framing",
        points: [
          "Inspecting the existing facade and taking accurate measurements of the frame, side columns and entrance canopy.",
          "Erecting the metal scaffold, fixing the metal frame that carries the facade, and setting its straightness.",
        ],
      },
      {
        title: "Phase 2: Cladding and lighting groundwork",
        points: [
          "Cutting the black cladding panels and forming the openings for the spotlights, then fixing them to the side columns and the upper facade.",
          "Running the electrical cables and installing the recessed spotlights and illuminated raised letters, and testing the lighting at night.",
        ],
      },
      {
        title: "Phase 3: Installing the glass and shutter, and final handover",
        points: [
          "Adjusting and operating the metal shutter and the glazed frontage, and removing the protective films from the cladding and glass.",
          "Cleaning the facade and surrounding pavement and handing over the branch ready for opening and operation.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الواجهة وتركيب الشاسيهات المعدنية",
        points: [
          "معاينة الواجهة القائمة وأخذ المقاسات الدقيقة للإطار والأعمدة الجانبية وسقف المدخل.",
          "نصب السقالة المعدنية وتثبيت الشاسيه المعدني الحامل للواجهة وضبط استقامته.",
        ],
      },
      {
        title: "المرحلة الثانية: تجليد الكلادينج وتأسيس الإضاءة",
        points: [
          "تقطيع وتفريغ ألواح الكلادينج السوداء لفتحات الكشافات وتثبيتها على الأعمدة الجانبية والواجهة العلوية.",
          "تمديد كابلات الكهرباء وتركيب الكشافات الغاطسة والحروف البارزة المضيئة واختبار الإضاءة ليلاً.",
        ],
      },
      {
        title: "المرحلة الثالثة: تركيب الزجاج والشتر والتسليم النهائي",
        points: [
          "ضبط وتشغيل الشتر المعدني والواجهة الزجاجية وإزالة طبقات الحماية عن الكلادينج والزجاج.",
          "تنظيف الواجهة والرصيف المحيط وتسليم الفرع جاهزاً للافتتاح والتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/dice-underwear-facade-abu-qir-alexandria/1.jpg … N.jpg
  images: galleryOf(slug, 3), // TODO: image count was not given, set the real number
};
