import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "healthy-pharmacy-matar-branch-cairo";

export const healthyPharmacyMatarBranchCairo: ProjectItem = {
  id: "project-39", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Healthy Pharmacies - Matar Branch, Cairo Governorate",
    ar: "صيدليات هيلثي فرع مطر بمحافظة القاهرة",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Integrated Commercial Fit-out",
    ar: "تجهيزات تجارية متكاملة",
  },
  location: LOCATIONS.cairo, // same key as projects 28 and 31
  year: both("2024"),
  status: STATUS.completed,
  client: {
    en: "Healthy Pharmacies chain (HEALTHY INTERNATIONAL PHARMACY - HIP) / Matar Pharmacy",
    ar: "سلسلة صيدليات هيلثي (HEALTHY INTERNATIONAL PHARMACY - HIP) / صيدلية مطر",
  },
  area: 220, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "2.5 months", ar: "شهران ونصف" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to fit out and upgrade the facade, entrance and spaces of the Healthy Pharmacies (Matar branch) in Cairo Governorate in 2024, from the structure, facades and entrance works through to fitting out the reception counter, display and interior signage under one unified visual identity. The work covered cladding the extended, projecting facade, the columns and the entrance in cladding panels in the brand's signature purple while keeping the protective layers on during installation, distributing recessed spotlights across the projecting canopy, and fixing the illuminated raised letters and logos, along with securing the entrance, steps and metal fence, and fitting out the purple cashier counter, medicine cabinets, product shelves and the services board and information leaflets inside the branch.",
    ar: "مشروع متكامل لتجهيز وتطوير واجهة ومدخل ومساحات فرع صيدليات هيلثي (فرع مطر) بمحافظة القاهرة عام 2024، بدءاً من أعمال الهيكل والواجهات والمدخل وحتى تجهيز كاونتر الاستقبال والعرض واللوحات التعريفية الداخلية بهوية بصرية موحدة. اعتمد التنفيذ على تجليد الواجهة الممتدة والبارزة والأعمدة والمدخل بألواح الكلادينج باللون البنفسجي المميز للعلامة التجارية مع الحفاظ على طبقات الحماية أثناء التركيب وتوزيع كشافات الإضاءة الغاطسة على السقف البارز، وتثبيت الحروف والشعارات البارزة المضيئة، إلى جانب تأمين المدخل والدرج والسور المعدني وتجهيز كاونتر الكاشير البنفسجي وخزائن الأدوية وأرفف المنتجات ولوحة الخدمات والمنشورات التعريفية داخل الفرع.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: exterior cladding panels in purple, with other panels covered in green and white protective wraps during installation, used to clad the main and side facades, the columns and the projecting canopy",
      "Illuminated raised letters and brand identity signage: highly legible illuminated raised letters and logos (HEALTHY INTERNATIONAL PHARMACY, the pharmacy name, the pharmacy management line and 17270) along with the brand logo",
      "Recessed lighting units and electrical runs: rows of recessed spotlights built into the exterior projecting canopy, interior lighting and secured electrical connections to bring out the facade at night",
      "Interior fittings, reception counter and display cabinets: a purple service and cashier counter carrying the brand logo and the number 17270, along with storage cabinets, medicine drawers, display shelves, product stands and a guidance banner for services and branches inside the pharmacy",
      "Porcelain flooring and entrance and fence finishes: light tile flooring inside the branch, plus the exterior entrance steps and a metal protective fence around the entry area",
      "Ladders, installation equipment and site storage: aluminium ladders, fixing equipment, building material storage and planters around the entrance during the execution phases",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللون البنفسجي وألواح أخرى مغطاة بأغلفة حماية خضراء/بيضاء أثناء التركيب، استُخدمت لتجليد الواجهة الرئيسية والجانبية والأعمدة والسقف البارز",
      "حروف بارزة مضيئة ولافتات هوية العلامة التجارية: حروف وشعارات بارزة مضيئة بوضوح عالٍ (HEALTHY INTERNATIONAL PHARMACY، هيلثي انترناشونال، صيدلية مطر، إدارة صيدلية، و17270) مع شعار العلامة التجارية",
      "وحدات إضاءة غاطسة وتمديدات كهربائية: صفوف من السبوتات الغاطسة المدمجة في سقف البروز الخارجي وإضاءات داخلية وتوصيلات كهربائية مؤمنة لإبراز الواجهة ليلاً",
      "تجهيزات وكاونتر استقبال وخزائن عرض داخلية: كاونتر خدمة وكاشير باللون البنفسجي يحمل شعار العلامة ورقم (17270)، وخزائن تخزين وأدراج أدوية وأرفف عرض وستاندات منتجات وبانر إرشادي للخدمات والفروع داخل الصيدلية",
      "أرضيات بورسلين وتشطيبات مداخل وأسوار: أرضيات بلاط فاتحة داخل الفرع، ودرج ومدخل خارجي وسور حماية معدني محيط بمنطقة الدخول",
      "سلالم ومعدات تركيب وتشوينات موقع: سلالم ألومنيوم ومعدات تثبيت وتشوينات مواد بناء وأحواض زراعة محيطة بالمدخل خلال مراحل التنفيذ",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Building a projecting, angled, extended facade on an active commercial and residential site",
        challenge:
          "The facade runs along a wide main and side frontage and rises above the ground floor, with trees, cars, passers-by and a raised entrance with steps and a protective fence, which required careful organization of the installations and axes.",
        solution:
          "Setting the straightness of the facade, the angles and the metal frame accurately, preparing and fixing the cladding panels, letters and illuminated signage and distributing the spotlights across the projecting canopy, while keeping the entrances and the pavement flowing.",
      },
      {
        title:
          "Protecting materials and cladding during installation and coordinating the electrical runs",
        challenge:
          "Cladding panels under protective layers and many cables and connections for the signage and lighting on the facade and entrance demanded care to avoid scratches or cable damage during fixing and unwrapping.",
        solution:
          "Leaving the protective layers on the cladding until fixing, welding and installation were complete, then removing them carefully and running the electrical runs safely and neatly so the lighting could be tested at night with high efficiency.",
      },
      {
        title:
          "Integrating the interior fit-out and signage with the work flow inside the branch",
        challenge:
          "The cashier counter, medicine cabinets, display units and the services and branches board had to be coordinated inside an active operating space crowded with fittings and products while finishing and cleaning were still going on.",
        solution:
          "Setting the positions of the counter, boards and units to suit the movement of pharmacists and customers, then carrying out the final finishes and tests and cleaning the floors and entrance to hand over the branch ready to operate.",
      },
    ],
    ar: [
      {
        title: "تنفيذ واجهة بارزة وممتدة بزاوية في موقع تجاري وسكني نشط",
        challenge:
          "الواجهة تمتد على واجهة رئيسية وجانبية بمساحة واسعة وارتفاع يتجاوز الدور الأرضي مع وجود أشجار وسيارات ومارة ومدخل مرتفع بدرج وسور حماية، مما يستلزم تنظيماً دقيقاً للتركيبات والمحاور.",
        solution:
          "ضبط استقامة الواجهة والزوايا والهيكل المعدني بدقة، وتجهيز وتثبيت ألواح الكلادينج والحروف واللافتات المضيئة وتوزيع السبوتات على السقف البارز مع الحفاظ على انسيابية حركة المداخل والرصيف.",
      },
      {
        title:
          "حماية الخامات والكلادينج أثناء التركيب وتنسيق التمديدات الكهربائية",
        challenge:
          "وجود ألواح كلادينج مغطاة بطبقات الحماية وكابلات وتوصيلات متعددة للافتات والإضاءة على الواجهة والمدخل يتطلب حذراً لتجنب الخدوش أو تلف الكابلات أثناء التثبيت وإزالة الأغلفة.",
        solution:
          "إبقاء طبقات الحماية على الكلادينج حتى اكتمال أعمال التثبيت واللحام والتركيب، ثم إزالتها بعناية وتمرير التمديدات الكهربائية بشكل آمن ومرتب لاختبار الإضاءة ليلاً بكفاءة عالية.",
      },
      {
        title:
          "دمج التجهيزات الداخلية واللوحات الإرشادية مع حركة العمل داخل الفرع",
        challenge:
          "تنسيق كاونتر الكاشير وخزائن الأدوية ووحدات العرض ولوحة الخدمات والفروع داخل مساحة تشغيل نشطة ومزدحمة بالتجهيزات والمنتجات أثناء استكمال التشطيبات والتنظيف.",
        solution:
          "تحديد مواقع الكاونتر واللوحات والوحدات بما يخدم انسيابية حركة الصيادلة والعملاء، وتنفيذ التشطيبات والاختبارات النهائية وتنظيف الأرضيات والمدخل لتسليم الفرع جاهزاً للتشغيل.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Preparing the facade and frame, and laying the groundwork",
        points: [
          "Reviewing the facade, entrance and steps, and preparing the framing, fixing points and electrical runs for the facade and lighting.",
          "Preparing the cladding materials, raised letters and signage, and securing the work perimeter and the entrance.",
        ],
      },
      {
        title:
          "Phase 2: Cladding, installing signage and lighting, and interior fit-out",
        points: [
          "Fixing the purple cladding panels to the facade, the columns and the projecting canopy, and installing the spotlights, letters and illuminated signage.",
          "Installing the cashier counter, medicine cabinets, display units and the services board and leaflets inside, and setting the lighting.",
        ],
      },
      {
        title: "Phase 3: Removing protection, night testing and final handover",
        points: [
          "Removing the protective layers from the cladding and facades, and testing all the letters, signage and spotlights by night and day.",
          "Completing the final finishes, cleaning the pharmacy and entrance and handing over the branch ready to operate.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الواجهة والهيكل وتأسيس التمديدات",
        points: [
          "مراجعة الواجهة والمدخل والدرج وتجهيز الشاسيهات ونقاط التثبيت والتمديدات الكهربائية للواجهة والإضاءة.",
          "تجهيز خامات الكلادينج والحروف البارزة واللوحات وتأمين محيط العمل والمدخل.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تجليد الكلادينج وتركيب اللافتات والإضاءة والتجهيز الداخلي",
        points: [
          "تثبيت ألواح الكلادينج البنفسجية على الواجهة والأعمدة والسقف البارز وتركيب السبوتات والحروف واللافتات المضيئة.",
          "تركيب كاونتر الكاشير وخزائن الأدوية ووحدات العرض ولوحة الخدمات والمنشورات الداخلية وضبط الإضاءة.",
        ],
      },
      {
        title:
          "المرحلة الثالثة: إزالة الحماية والاختبار الليلي والتسليم النهائي",
        points: [
          "إزالة طبقات الحماية عن الكلادينج والواجهات واختبار كافة الحروف واللافتات والسبوتات ليلاً ونهاراً.",
          "استكمال التشطيبات النهائية وتنظيف الصيدلية والمدخل وتسليم الفرع جاهزاً للتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/healthy-pharmacy-matar-branch-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 9), // TODO: image count was not given, set the real number
};
