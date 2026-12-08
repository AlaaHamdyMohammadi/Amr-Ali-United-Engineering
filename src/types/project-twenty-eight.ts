import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "admin-rooms-farouk-mall-cairo";

export const adminRoomsFaroukMallCairo: ProjectItem = {
  id: "project-28", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Building Works for Administrative Rooms in the Farouk Commercial Mall Hall - Cairo Governorate",
    ar: "إنشاءات مباني لغرف إدارية بصالة مول الفاروق التجاري بمحافظة القاهرة",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Offices and Administrative Headquarters",
    ar: "مكاتب ومقرات ادارية",
  },
  location: LOCATIONS.cairo, // add to shared.ts if it does not exist
  year: both("2023"),
  status: STATUS.completed,
  client: {
    en: "Farouk Commercial Mall Management / Commercial sector",
    ar: "إدارة مول الفاروق التجاري / قطاع تجاري",
  },
  area: 450, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "4 months", ar: "4 أشهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to build and partition administrative rooms and circulation corridors inside the hall of the Farouk Commercial Mall in Cairo Governorate in 2023, from surveying and setting out the partition axes inside the hall through to completing the red brick masonry, preparing the openings and laying the basic utility groundwork. The work relied on building internal and external red brick walls and partitions to form the administrative rooms, corridors, entrances and internal stairs, fixing wooden door frames and forming the lighting, ventilation and internal openings, and running electrical conduits and supply and drainage pipes, then closing their channels with cement mortar and mesh, so the rooms are ready for the plastering and administrative finishing works that follow.",
    ar: "مشروع متكامل لإنشاء وتقسيم غرف إدارية وممرات حركة داخل صالة مول الفاروق التجاري بمحافظة القاهرة عام 2023، بدءاً من رفع المقاسات وتحديد محاور التقسيم داخل الصالة وحتى إتمام أعمال المباني بالطوب الأحمر وتجهيز الفتحات وتأسيسات المرافق الأساسية. اعتمد التنفيذ على بناء حوائط وقواطيع داخلية وخارجية من الطوب الأحمر لتشكيل الغرف الإدارية والممرات والمداخل والسلالم الداخلية، مع تركيب حلوق الأبواب الخشبية وتشكيل فتحات الإضاءة والتهوية والفتحات الداخلية، وتمديد خراطيم الكهرباء ومواسير التغذية والصرف وإغلاق مساراتها بمونة أسمنتية وشبك، لتكون الغرف جاهزة لاستقبال أعمال المحارة والتشطيبات الإدارية اللاحقة.",
  },

  materials: {
    en: [
      "Red brick and cement mortar: building the partitions and dividing walls of the administrative rooms and corridors, and closing structural openings with cohesive masonry mortar",
      "Wooden door frames and concrete lintels: fixing wooden frames for the entrances and administrative rooms, with concrete lintels cast above the openings to distribute loads and prevent cracking",
      "Electrical and plumbing groundwork conduits and pipes: flexible electrical conduits, green supply pipes and drainage pipes fixed inside channels cut into the walls and floors",
      "Channel treatment and closing materials: cement mortar and metal mesh to close the electrical and water runs and secure them before the final finishing works",
      "Basic building materials and storage: cement, sand and building materials stored and organized on site to support the successive building and groundwork phases",
    ],
    ar: [
      "طوب أحمر ومونة أسمنتية: بناء القواطيع والحوائط الفاصلة للغرف الإدارية والممرات وتقفيل الفتحات الإنشائية بمونة بناء متماسكة",
      "حلوق أبواب خشبية وأعتاب خرسانية: تركيب حلوق خشبية للمداخل والغرف الإدارية مع صب أعتاب خرسانية أعلى الفتحات لتوزيع الأحمال ومنع الشروخ",
      "خراطيم ومواسير تأسيس الكهرباء والسباكة: خراطيم كهرباء مرنة ومواسير تغذية خضراء ومواسير صرف مثبتة داخل مسارات مفرزة بالحوائط والأرضيات",
      "مواد معالجة وتقفيل المسارات: مونة أسمنتية وشبك معدني لتقفيل مجاري التمديدات الكهربائية والمائية وتأمين ثباتها قبل أعمال التشطيب النهائية",
      "مواد بناء وتشوينات أساسية: أسمنت ورمل ومواد بناء مخزنة ومنظمة داخل الموقع لدعم مراحل البناء والتأسيس المتتابعة",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Partitioning space inside an existing commercial hall and building tall, stable partitions",
        challenge:
          "Working inside a commercial mall hall demands accuracy in setting out the room and corridor axes, keeping tall free-standing partitions straight, and ensuring they stay stable where the walls meet the existing columns and ceilings.",
        solution:
          "Setting out the axes and engineering angles accurately before starting to build, laying the red brick courses with string line and spirit level, and reinforcing the points where partitions meet structural elements to ensure balance and stability.",
      },
      {
        title:
          "Running electrical and plumbing networks within the partitions, corridors and internal openings",
        challenge:
          "Electrical routes and supply and drainage pipes had to pass through walls, floors and internal openings without weakening the partitions or causing clashes between the routes.",
        solution:
          "Defining the groundwork routes in advance from the administrative room plans, carrying out the chasing and running accurately, and closing the channels with cement mortar reinforced with mesh in areas exposed to tension.",
      },
      {
        title:
          "Managing storage and construction waste in a limited working space",
        challenge:
          "Building, groundwork and cutting inside an enclosed interior space with stairs and openings between levels raised the likelihood of waste piling up or blocking movement.",
        solution:
          "Allocating set areas for storing cement, brick and materials, securing the openings and internal stairs, and removing demolition debris and fill as the work went on to keep work flowing and the team safe.",
      },
    ],
    ar: [
      {
        title:
          "تقسيم مساحات داخل صالة تجارية قائمة وتنفيذ قواطيع مرتفعة ومستقرة",
        challenge:
          "العمل داخل صالة مول تجاري يتطلب دقة في ضبط محاور الغرف والممرات واستقامة القواطيع العالية الحرة وضمان ثباتها عند التقاء الحوائط بالأعمدة والأسقف القائمة.",
        solution:
          "ضبط المحاور والزوايا الهندسية بدقة قبل بدء البناء، وتنفيذ مداميك الطوب الأحمر باستخدام الخيط والميزان، وتدعيم نقاط التقاء القواطيع بالعناصر الإنشائية لضمان الاتزان والاستقرار.",
      },
      {
        title:
          "تأسيس شبكات الكهرباء والسباكة داخل القواطيع والممرات والمناور الداخلية",
        challenge:
          "الحاجة لتمرير مسارات الكهرباء ومواسير التغذية والصرف عبر الحوائط والأرضيات والفتحات الداخلية دون إضعاف القواطيع أو حدوث تداخل بين المسارات.",
        solution:
          "تحديد مسارات التأسيس مسبقاً وفق مخططات الغرف الإدارية، وتنفيذ التفريز والتمديد بدقة، وتقفيل المسارات بالمونة الأسمنتية وتدعيمها بالشبك في المناطق المعرضة للشد.",
      },
      {
        title: "إدارة التشوينات ومخلفات البناء داخل مساحة تشغيل محدودة",
        challenge:
          "تنفيذ أعمال البناء والتأسيس والتقطيع داخل حيز داخلي مغلق يضم سلالم وفتحات بين المستويات، مما يزيد من احتمالية تراكم المخلفات أو إعاقة الحركة.",
        solution:
          "تخصيص أماكن محددة لتشوين الأسمنت والطوب والمواد، وتأمين الفتحات والسلالم الداخلية، ورفع مخلفات التكسير والردم أولاً بأول للحفاظ على انسيابية العمل وسلامة الفريق.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Planning, setting out axes and site preparation",
        points: [
          "Reviewing the plans for dividing the administrative rooms and corridors, and fixing the levels and dimensions inside the hall.",
          "Securing the openings and internal stairs, and organizing the storage areas for materials and equipment.",
        ],
      },
      {
        title:
          "Phase 2: Building the partitions and rooms and preparing openings",
        points: [
          "Building the red brick walls and partitions to form the administrative rooms, corridors and entrances.",
          "Fixing the wooden door frames, casting the lintels and closing unneeded openings with red brick.",
        ],
      },
      {
        title: "Phase 3: Utility groundwork, treatment and handover",
        points: [
          "Running the electrical conduits and the supply and drainage pipes inside the walls and floors and closing them with mortar and mesh.",
          "Cleaning the site and removing waste and fill, and handing over the masonry and groundwork ready for the following finishing phases.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: التخطيط وتحديد المحاور وتجهيز الموقع",
        points: [
          "مراجعة مخططات تقسيم الغرف الإدارية والممرات وتحديد المناسيب والأبعاد داخل الصالة.",
          "تأمين الفتحات والسلالم الداخلية وتنظيم مناطق تشوين الخامات والمعدات.",
        ],
      },
      {
        title: "المرحلة الثانية: بناء القواطيع والغرف وتجهيز الفتحات",
        points: [
          "بناء حوائط وقواطيع الطوب الأحمر لتشكيل الغرف الإدارية والممرات والمداخل.",
          "تركيب حلوق الأبواب الخشبية وتنفيذ الأعتاب وتقفيل الفتحات غير المطلوبة بالطوب الأحمر.",
        ],
      },
      {
        title: "المرحلة الثالثة: تأسيسات المرافق والمعالجة والتسليم",
        points: [
          "تمديد خراطيم الكهرباء ومواسير التغذية والصرف داخل الحوائط والأرضيات وتقفيلها بالمونة والشبك.",
          "تنظيف الموقع ورفع المخلفات والردم، وتسليم أعمال المباني والتأسيس جاهزة لمراحل التشطيب التالية.",
        ],
      },
    ],
  },

  // put the photos in public/projects/admin-rooms-farouk-mall-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 7), // TODO: image count was not given, set the real number
};
