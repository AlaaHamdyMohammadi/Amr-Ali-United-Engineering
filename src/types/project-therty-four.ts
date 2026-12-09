import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "healthy-pharmacy-facade-renovation-nozha-street-cairo";

export const healthyPharmacyFacadeRenovationNozhaStreetCairo: ProjectItem = {
  id: "project-34", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Renovation and Fit-out of Healthy Pharmacies (Nozha Street Branch) - Cairo Governorate",
    ar: "تجديد وتجهيز صيدليات هيلثي (فرع شارع النزهة) بمحافظة القاهرة",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Integrated Commercial Fit-out",
    ar: "تجهيزات تجارية متكاملة",
  },
  location: LOCATIONS.nozhaStreet, // add to shared.ts if it does not exist
  year: both("2024"),
  status: STATUS.completed,
  client: {
    en: "Healthy Pharmacies chain / Commercial and medical sector",
    ar: "سلسلة صيدليات هيلثي / قطاع تجاري وطبي",
  },
  area: 180, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "2 months", ar: "شهران" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to renovate, upgrade and clad the facade of the Healthy Pharmacies branch on Nozha Street in Cairo Governorate in 2024, from taking over the existing site and stripping out the old fittings and signage through to final handover with a modern, complete visual identity. The work covered removing the old elements and cladding and preparing the facade's electrical infrastructure, then fabricating and installing a metal frame spanning two floors, cladding the whole facade in cladding panels in the brand's signature purple, fixing the illuminated raised letters and identifying numbers, and installing the metal shutter and entrances, along with restoring the steps and the pavement around the branch.",
    ar: "مشروع متكامل لتجديد وتطوير وتجليد واجهة فرع صيدليات هيلثي في شارع النزهة بمحافظة القاهرة عام 2024، بدءاً من استلام الموقع القائم وفك التجهيزات واللافتات القديمة وحتى التسليم النهائي بهوية بصرية حديثة ومتكاملة. اعتمد التنفيذ على إزالة العناصر والتكسيات القديمة وتجهيز البنية التحتية الكهربائية للواجهة، ثم تفصيل وتركيب هيكل وشاسيه معدني ممتد بارتفاع طابقين، وتجليد الواجهة بالكامل بألواح الكلادينج باللون البنفسجي المميز للهوية التجارية مع تثبيت الحروف البارزة المضيئة والأرقام التعريفية وتركيب الشتر المعدني والمداخل وتأهيل الدرج والرصيف المحيط بالفرع.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: exterior cladding panels in purple matching the brand's visual identity, covered with a protective film during installation to keep the surface clean and resist weather",
      "Metal framing and sections: sections, angles and steel boxes assembled and welded accurately on the facade to form the frame that carries the cladding and the high signage",
      "Illuminated raised letters and advertising signage: raised letters and numbers (17270, the pharmacy name and the logo) with internal LED lighting and insulated electrical connections",
      "Metal shutter doors and aluminium sections: sliding metal security doors (shutter) and glazed and aluminium entrances to secure the pharmacy frontage and make it easy to operate",
      "Metal scaffolding and welding and installation equipment: metal scaffolding and welding, cutting and lifting equipment to install the framing and cladding at height on a main street",
      "Electrical groundwork materials and entrance finishing: lighting conduits and cables for the facade, and treatment and restoration materials for the entrance steps and surrounding pavement",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللون البنفسجي مطابقة للهوية البصرية للعلامة التجارية، مغطاة بطبقة حماية أثناء التركيب لضمان نظافة السطح ومقاومة العوامل الجوية",
      "شاسيهات وقطاعات معدنية: قطاعات وزوايا وعلب حديدية مجمعة وملحومة بدقة على الواجهة لتشكيل الهيكل الحامل للكلادينج واللافتات المرتفعة",
      "حروف بارزة مضيئة ولافتات إعلانية: حروف وأرقام بارزة (17270 واسم الصيدلية والشعار) مزودة بإضاءة LED داخلية وتوصيلات كهربائية معزولة",
      "أبواب شتر معدنية وقطاعات ألوميتال: أبواب حماية معدنية جرارة (شتر) ومداخل زجاجية وألوميتال لتأمين واجهة الصيدلية وسهولة التشغيل",
      "سقالات معدنية ومعدات لحام وتركيب: سقالات معدنية ومعدات لحام وتقطيع ورفع لتركيب الشاسيهات والكلادينج على الارتفاعات في شارع رئيسي",
      "خامات تأسيس كهربائية وتشطيب مداخل: خراطيم وكابلات إنارة للواجهة ومواد معالجة وتأهيل لدرج المدخل والرصيف المحيط",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Renovating an existing facade in an occupied residential and commercial building on a busy street",
        challenge:
          "The pharmacy sits on the ground and first floors of an existing building on busy Nozha Street, so passers-by and vehicles had to be kept safe and neither street traffic nor neighboring units and shops could be disrupted during the stripping and installation.",
        solution:
          "Assembling and preparing the metal frame sections on the ground, on the pavement, before lifting and fixing them to cut time working at height, securing the work perimeter with walkways and barriers, and organizing storage of materials and equipment away from traffic routes.",
      },
      {
        title: "Building a two-floor metal frame and truing up the facade",
        challenge:
          "Old projections, air conditioners and signs, along with uneven levels in the existing facade, called for a well-balanced, accurately leveled steel frame to receive the cladding panels and unify the level of the new facade.",
        solution:
          "Removing the old waste and obstructions, and building a reinforced steel frame firmly fixed to the structural elements, taking measurements and levels with laser and tape to keep corners and joints straight.",
      },
      {
        title:
          "Integrating the lighting and signage electrical runs with securing the entrance and shutter",
        challenge:
          "The lighting cables, raised letters and control units had to be run safely behind the cladding, while keeping the metal shutter and the pharmacy entrances easy to maintain.",
        solution:
          "Running the cables inside insulated protective conduits before closing the cladding, allocating hidden routes and maintenance boxes for the shutter and electrical transformers, and finishing the entrance and exterior steps so customers can enter easily.",
      },
    ],
    ar: [
      {
        title: "تجديد واجهة قائمة وسط عقار سكني وتجاري مأهول في شارع حيوي",
        challenge:
          "موقع الصيدلية في الدور الأرضي والأول لعقار قائم بشارع النزهة الحيوي يفرض الحفاظ على سلامة المارة والسيارات وعدم إعاقة حركة الشارع أو التأثير على الوحدات والمحال المجاورة أثناء أعمال الفك والتركيب.",
        solution:
          "تجميع وتجهيز أجزاء الشاسيه المعدني أرضياً على الرصيف قبل رفعها وتثبيتها لتقليل وقت العمل على الارتفاعات، وتأمين محيط العمل بالمشايات والحواجز وتنظيم تشوين الخامات والمعدات بعيداً عن مسارات المرور.",
      },
      {
        title: "تنفيذ شاسيه معدني ممتد بارتفاع طابقين وضبط استقامة الواجهة",
        challenge:
          "وجود بروزات ومكيفات ولافتات قديمة وتفاوت في مستويات الواجهة القائمة يتطلب بناء هيكل حديدي متزن وموزون بدقة لاستقبال ألواح الكلادينج وتوحيد مستوى الواجهة الجديدة.",
        solution:
          "إزالة المخلفات والعوائق القديمة، وتنفيذ شاسيه حديدي مقوى ومثبت بإحكام في العناصر الإنشائية مع أخذ المقاسات والمناسيب بالليزر والمتر لضمان استقامة الزوايا والفواصل.",
      },
      {
        title:
          "دمج التمديدات الكهربائية للإضاءة واللافتات مع تأمين المدخل والشتر",
        challenge:
          "الحاجة لتمرير كابلات الإضاءة والحروف البارزة ووحدات التشغيل خلف الكلادينج بأمان تام، مع الحفاظ على سهولة صيانة الشتر المعدني ومداخل الصيدلية.",
        solution:
          "تمديد الكابلات داخل خراطيم حماية معزولة قبل تقفيل الكلادينج، وتخصيص مسارات وصناديق صيانة مخفية للشتر والمحولات الكهربائية، وتشطيب المدخل والدرج الخارجي بما يضمن سهولة دخول العملاء.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Removing old fittings and preparing the facade and framing",
        points: [
          "Removing the old signs and cladding and preparing the fixing points on the existing facade.",
          "Cutting, welding and assembling the metal frames, fixing them to the facade and setting their straightness and levels.",
        ],
      },
      {
        title: "Phase 2: Electrical runs and cladding the facade",
        points: [
          "Running the electrical conduits and cables for the signage and exterior lighting behind the metal frame.",
          "Cutting and installing the purple cladding panels across the whole facade, the cornices and the entrance with high accuracy.",
        ],
      },
      {
        title:
          "Phase 3: Installing the illuminated letters and shutter, and handover",
        points: [
          "Fixing the illuminated raised letters, the logo and the identifying numbers, and testing the lighting and the metal shutter.",
          "Removing the protective film from the cladding and cleaning the facade, entrance and pavement, then handing over the branch ready to operate.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: فك التجهيزات القديمة وتجهيز الواجهة والشاسيهات",
        points: [
          "إزالة اللافتات والتكسيات القديمة وتجهيز نقاط التثبيت على الواجهة القائمة.",
          "تقطيع ولحام وتجميع الشاسيهات المعدنية وتثبيتها على الواجهة وضبط استقامتها ومناسيبها.",
        ],
      },
      {
        title:
          "المرحلة الثانية: التمديدات الكهربائية وتجليد الواجهة بالكلادينج",
        points: [
          "تمديد خراطيم وكابلات الكهرباء الخاصة باللافتات والإضاءة الخارجية خلف الهيكل المعدني.",
          "تقطيع وتركيب ألواح الكلادينج البنفسجية على كامل الواجهة والكرانيش والمدخل بدقة عالية.",
        ],
      },
      {
        title: "المرحلة الثالثة: تركيب الحروف المضيئة والشتر والتسليم",
        points: [
          "تثبيت الحروف البارزة المضيئة والشعار والأرقام التعريفية واختبار الإضاءة والشتر المعدني.",
          "إزالة طبقات الحماية عن الكلادينج وتنظيف الواجهة والمدخل والرصيف وتسليم الفرع جاهزاً للتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/healthy-pharmacy-facade-renovation-nozha-street-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 29), // TODO: image count was not given, set the real number
};
