import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "pharmacy-faculty-building-german-university-new-cairo";

export const pharmacyFacultyBuildingGermanUniversityNewCairo: ProjectItem = {
  id: "project-44", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Faculty of Pharmacy Building at the German University - New Cairo, Cairo Governorate",
    ar: "مبنى كلية الصيدلة بالجامعة الألمانية - القاهرة الجديدة بمحافظة القاهرة",
  },
  sector: SECTORS.industrial, // TODO: same key as project 43, check shared.ts
  section: {
    en: "Workshops and Laboratories",
    ar: "ورش معامل",
  },
  location: LOCATIONS.newCairo, // same key as project 27, add to shared.ts if it does not exist
  year: both("2023"),
  status: STATUS.completed,
  client: {
    en: "German University in Cairo (GUC) / Faculty of Pharmacy",
    ar: "الجامعة الألمانية بالقاهرة (GUC) / كلية الصيدلة",
  },
  area: 2400, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "9 months", ar: "9 أشهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to deliver, fit out and upgrade the Faculty of Pharmacy building at the German University in New Cairo in 2023, from surveying, leveling and preparing the site through to completing the electromechanical services, suspended ceilings, partitions, paints and lighting inside the halls, laboratories, corridors and facades. The work relied on setting levels and axes with surveying instruments on an open, fenced site, then carrying out the A/C networks, air ducts, red, green and grey pipes and electrical runs above the ceilings, fixing the suspended ceiling grids, gypsum boards and gypsum partitions, and preparing the halls and the wide steel and concrete structures, then completing the light paints, spotlight openings, A/C outlets, glazed facades and protected doors ready for academic and laboratory use.",
    ar: "مشروع متكامل لتنفيذ وتجهيز وتطوير مبنى كلية الصيدلة بالجامعة الألمانية بالقاهرة الجديدة عام 2023، بدءاً من أعمال المساحة والميزان وتهيئة الموقع وحتى استكمال الخدمات الكهروميكانيكية والأسقف المعلقة والقواطع والدهانات والإضاءة داخل القاعات والمعامل والممرات والواجهات. اعتمد التنفيذ على ضبط المناسيب والمحاور باستخدام أجهزة المساحة في الموقع المفتوح المحاط بالأسوار، ثم تنفيذ شبكات التكييف والمجاري الهوائية والمواسير الحمراء والخضراء والرمادية وتمديدات الكهرباء داخل الأسقف، وتثبيت شبكات الأسقف المعلقة الجريد وألواح الجبس بورد والقواطع الجبسية، وتجهيز القاعات والهياكل المعدنية والخرسانية الواسعة، ثم استكمال الدهانات الفاتحة وفتحات السبوتات ومخارج التكييف والواجهات الزجاجية والأبواب المحمية استعداداً للتشغيل الأكاديمي والمعملي.",
  },

  materials: {
    en: [
      "Surveying instruments and site fences: a surveying level on a tripod, concrete and steel fencing around the open site, and works to prepare and level the soil and sand",
      "A/C systems, pipes and electromechanical cables: sheet-metal air ducts, A/C units and thermally insulated pipes, plus red, green and grey pipes and electrical cables and connections hung and fixed in the ceilings",
      "Suspended ceiling grids, gypsum boards and partitions: galvanized hanging metal sections for square and flat ceilings, plus gypsum boards and internal partitions to divide the spaces and set the door and window openings",
      "Steel and concrete structures and floors: steel structures, girders and columns, concrete beams and smooth cement floor slabs for the large areas and halls",
      "Interior paints, lighting units, air outlets and doors: light paints for walls, beams and ceilings, recessed spotlight openings and linear A/C outlets, plus doors covered in protective wraps and glazed facades in metal frames",
      "Mobile and fixed scaffolding and work equipment: mobile metal scaffolding on wheels, fixed and timber scaffolding, portable work lights, toolboxes, brooms and finishing materials",
    ],
    ar: [
      "أجهزة ومعدات مساحية وأسوار موقع: جهاز ميزان مساحي على حامل ثلاثي وسور خرساني وحديدي حول الموقع المفتوح وأعمال تمهيد وتسوية التربة والرمال",
      "أنظمة تكييف ومواسير وكابلات كهروميكانيكية: مجاري هواء صاج ووحدات تكييف ومواسير معزولة حرارياً، ومواسير حمراء وخضراء ورمادية وكابلات وتوصيلات كهربائية معلقة ومثبتة في الأسقف",
      "شبكات أسقف معلقة وألواح جبس بورد وقواطع: قطاعات معدنية مجلفنة ومعلقة للأسقف المربعة والمستوية، وألواح جبس بورد وقواطع داخلية لتقسيم الفراغات وتحديد فتحات الأبواب والنوافذ",
      "هياكل معدنية وخرسانية وأرضيات: هياكل وجسور وأعمدة فولاذية وكمرات خرسانية وصبّات أرضيات أسمنتية ناعمة للمساحات الكبيرة والقاعات",
      "دهانات داخلية ووحدات إضاءة ومخارج هواء وأبواب: دهانات فاتحة للحوائط والكمرات والأسقف، وفتحات سبوتات غاطسة ومخارج تكييف خطية، وأبواب مغطاة بأغلفة حماية وواجهات زجاجية بإطارات معدنية",
      "سقالات متحركة وثابتة ومعدات عمل: سقالات معدنية متحركة على عجلات وسقالات ثابتة وخشبية، وكشافات عمل محمولة، وصناديق عدد، ومكانس ومواد تشطيب",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Coordinating the high density of electromechanical services above the suspended ceilings",
        challenge:
          "The many pipes, air ducts, cables and hangers above the ceilings in a university and laboratory building demanded careful control of levels, avoiding clashes and keeping the services easy to maintain and reach.",
        solution:
          "Arranging the air duct, pipe and cable routes and fixing them firmly, and hanging the suspended ceiling grids at a suitable level that allows for all the runs and future openings.",
      },
      {
        title:
          "Carrying out high-quality finishes at height and across wide, open spaces",
        challenge:
          "Halls and structures with wide spans and large heights, painting, spotlight and A/C work at height, and an open exterior site called for accuracy in straightness, protecting work crews, and protecting the floors and openings.",
        solution:
          "Using secured fixed and mobile scaffolding and temporary work lighting, protecting floors and doors, and carrying out finishes and paints in organized phases while setting levels and axes.",
      },
      {
        title:
          "Meeting the engineering and functional standards of a pharmacy faculty and its laboratories",
        challenge:
          "Spaces, halls, laboratories and corridors were needed with good lighting, ventilation and controlled A/C, and with durable, easy-to-clean surfaces that meet the requirements of a university teaching and laboratory building.",
        solution:
          "Integrating the suspended ceilings, gypsum boards and partitions with the A/C outlets, spotlights, glazed facades and level floors, and handing over clean spaces ready for the specialist equipment.",
      },
    ],
    ar: [
      {
        title:
          "تنسيق الكثافة العالية للخدمات الكهروميكانيكية أعلى الأسقف المعلقة",
        challenge:
          "تعدد المواسير والمجاري الهوائية والكابلات والمعلقات أعلى الأسقف في مبنى جامعي ومعامل يتطلب ضبط المناسيب وتجنب التعارضات وضمان سهولة الصيانة والوصول للخدمات.",
        solution:
          "ترتيب مسارات المجاري الهوائية والمواسير والكابلات وتثبيتها بإحكام وتعليق شبكات الأسقف المعلقة على منسوب مناسب يراعي كافة التمديدات والفتحات المستقبلية.",
      },
      {
        title:
          "تنفيذ تشطيبات عالية الجودة على ارتفاعات وفي مساحات واسعة ومفتوحة",
        challenge:
          "وجود قاعات وهياكل ذات بحور واسعة وارتفاعات كبيرة، وأعمال دهان وسبوتات وتكييف على ارتفاعات، وموقع خارجي مفتوح يستلزم دقة في الاستقامة وتأمين فرق العمل وحماية الأرضيات والفتحات.",
        solution:
          "استخدام سقالات ثابتة ومتحركة مؤمنة وكشافات إضاءة مؤقتة، وحماية الأرضيات والأبواب، وتنفيذ التشطيبات والدهانات على مراحل منظمة مع ضبط المناسيب والمحاور.",
      },
      {
        title: "مواءمة المعايير الهندسية والوظيفية لكلية الصيدلة ومعاملها",
        challenge:
          "الحاجة لتوفير فراغات وقاعات ومعامل وممرات بإضاءة جيدة وتهوية وتكييف منضبط وأسطح سهلة التنظيف ومتينة تتوافق مع متطلبات مبنى جامعي تعليمي ومعملي.",
        solution:
          "دمج الأسقف المعلقة والجبس بورد والقواطع مع مخارج التكييف والسبوتات والواجهات الزجاجية والأرضيات المستوية وتسليم فراغات نظيفة ومهيأة للتجهيزات التخصصية.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Surveying, site preparation and core structures",
        points: [
          "Carrying out the leveling works and setting the levels and axes on site, and securing the work perimeter, fences and entrances.",
          "Preparing the steel and concrete structures and concrete floors, and laying the structural elements for the halls and spaces.",
        ],
      },
      {
        title:
          "Phase 2: Electromechanical runs, suspended ceilings and partitions",
        points: [
          "Installing the A/C networks, pipes, cables and hangers above the ceilings and coordinating the service routes.",
          "Fixing the suspended ceiling grids, gypsum boards and partitions, and preparing the lighting and A/C openings, glazed openings and doors.",
        ],
      },
      {
        title: "Phase 3: Final finishes, lighting and handover",
        points: [
          "Completing the paints for walls, beams and ceilings, installing the A/C outlets and preparing the spotlight points, facades and entrances.",
          "Removing scaffolding and equipment, cleaning the floors and spaces, and reviewing readiness for handover and operation.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: أعمال المساحة وتجهيز الموقع والهياكل الأساسية",
        points: [
          "إجراء أعمال الميزان وضبط المناسيب والمحاور في الموقع وتأمين محيط العمل والأسوار والمداخل.",
          "تجهيز الهياكل المعدنية والخرسانية والأرضيات الخرسانية وتأسيس العناصر الإنشائية للقاعات والمساحات.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تمديدات الكهروميكانيك والأسقف المعلقة والقواطع",
        points: [
          "تركيب شبكات التكييف والمواسير والكابلات والمعلقات أعلى الأسقف وتنسيق مسارات الخدمات.",
          "تثبيت شبكات الأسقف المعلقة وألواح الجبس بورد والقواطع وتجهيز فتحات الإضاءة والتكييف والفتحات الزجاجية والأبواب.",
        ],
      },
      {
        title: "المرحلة الثالثة: التشطيبات النهائية والإضاءة والتسليم",
        points: [
          "استكمال دهانات الحوائط والكمرات والأسقف وتركيب مخارج التكييف وتجهيز نقاط السبوتات والواجهات والمداخل.",
          "رفع السقالات والمعدات وتنظيف الأرضيات والفراغات ومراجعة الجاهزية للتسليم والتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/pharmacy-faculty-building-german-university-new-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 17), // TODO: image count was not given, set the real number
};
