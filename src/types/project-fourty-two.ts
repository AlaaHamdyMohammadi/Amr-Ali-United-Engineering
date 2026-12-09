import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "facades-old-katameya-mall-cairo";

export const facadesOldKatameyaMallCairo: ProjectItem = {
  id: "project-42", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facades of the Old Katameya Mall - Cairo Governorate",
    ar: "واجهات مول القطامية القديمة بمحافظة القاهرة",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Shared Workspaces",
    ar: "بيئات عمل مشتركة",
  },
  location: LOCATIONS.oldKatameya, // add to shared.ts if it does not exist
  year: both("2015"),
  status: STATUS.completed,
  client: {
    en: "Commercial and administrative mall project / Commercial development sector",
    ar: "مشروع مول تجاري وإداري / قطاع التطوير التجاري",
  },
  area: 4500, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "12 months", ar: "12 شهراً" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to deliver and upgrade the facades of the Old Katameya Mall in Cairo Governorate in 2015, from the concrete frame, brickwork, formwork, scaffolding and site securing through to completing the exterior cladding, the glazed facades and the surrounding pavements. The work covered preparing the structure and walls, erecting timber and metal scaffolding and installing site fences with safety and advertising signage, then cladding the multi-floor facades in color-coordinated cladding panels with regular architectural joints, and installing wide glazed facades, doors and dark frames on the commercial floors and the upper glazed facades, along with building the pavements, kerbs, planters and exterior planting in front of the facades.",
    ar: "مشروع متكامل لتنفيذ وتطوير واجهات مول القطامية القديمة بمحافظة القاهرة عام 2015، بدءاً من أعمال الهيكل الخرساني والطوب والشدات ونصب السقالات وتأمين الموقع وحتى استكمال الكسوة الخارجية والواجهات الزجاجية والأرصفة المحيطة. اعتمد التنفيذ على تجهيز الهيكل الإنشائي والحوائط ونصب السقالات الخشبية والمعدنية مع تركيب أسوار ولوحات إرشادية وإعلانية للمشروع، ثم تجليد الواجهات متعددة الأدوار بألواح كلادينج متناسقة اللون مع فواصل معمارية منتظمة، وتركيب واجهات وأبواب زجاجية واسعة وإطارات داكنة في الأدوار التجارية والواجهات الزجاجية العلوية، إلى جانب تنفيذ الأرصفة والبردورات وأحواض الزراعة والنباتات الخارجية أمام الواجهات.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: exterior cladding panels in grey, silver and dark blue to clad the facades, columns, cornices and projecting canopies with regular joints",
      "Glazed facades, doors and metal frames: large blue and clear glass panels and double glass doors on the lower and upper floors, with dark and grey metal sections and frames",
      "Concrete, building brick, formwork and scaffolding: concrete columns, beams and slabs and red brick walls, with timber formwork and metal scaffolding for work at various heights",
      "Site fences and safety and advertising signage: metal and blue fences and canopies around the site, safety signage, and identification and advertising boards for the project and the administrative and commercial units",
      "Exterior and interior lighting: linear and ceiling lighting units inside the spaces facing the facades, and exterior lighting to bring out the building and its entrances",
      "Pavements, kerbs and planting: pavement tiles, kerbs and planters with plants, shrubs and trees around the entrances and pavements",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية بألوان رمادية وفضية وزرقاء داكنة لتجليد الواجهات والأعمدة والكرانيش والأسقف البارزة بفواصل منتظمة",
      "واجهات وأبواب زجاجية وإطارات معدنية: ألواح زجاجية كبيرة زرقاء وشفافة وأبواب زجاجية مزدوجة في الأدوار السفلية والعلوية مع قطاعات وإطارات معدنية داكنة ورمادية",
      "خرسانة وطوب بناء وشدات وسقالات: أعمدة وكمرات وأسقف خرسانية وحوائط طوب أحمر مع شدات خشبية وسقالات معدنية للعمل على مختلف الارتفاعات",
      "أسوار موقع ولوحات إرشادية وإعلانية: أسوار معدنية وزرقاء ومظلات حول الموقع ولوحات إرشادية للسلامة ولوحات تعريفية وإعلانية للمشروع والوحدات الإدارية والتجارية",
      "إضاءات خارجية وداخلية: وحدات إضاءة خطية وسقفية داخل الفراغات المطلة على الواجهات وإضاءات خارجية لتوضيح المبنى والمداخل",
      "أرصفة وبردورات وتنسيق نباتي: بلاط أرصفة وبردورات وأحواض زراعة بنباتات وشجيرات وأشجار محيطة بالمداخل والأرصفة",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Building wide, tall, multi-floor facades on an active construction site",
        challenge:
          "The size of the building and its many floors and heights, with construction work, equipment, stockpiles, and vehicle and pedestrian movement around the site, demanded careful organization of the work, strict control of straightness and angles, and protection of workers and the surroundings.",
        solution:
          "Putting up perimeter fences and signage, erecting tight scaffolding on the facades, organizing movement and storage routes, and carrying out installations and tests to a clear phased plan.",
      },
      {
        title:
          "Integrating the cladding with the glazed openings, doors and parts still under completion",
        challenge:
          "The facade areas ranged from parts fully clad in cladding and glass to others still in the building or installation stages, which demanded accuracy in setting levels and joints, forming openings, and protecting the glass and cladding from dust and damage.",
        solution:
          "Setting the axes and the horizontal and vertical joints of the panels, glass and frames, carrying out the cladding, installations and openings accurately, and keeping surfaces clean and protected throughout the work.",
      },
      {
        title:
          "Balancing the commercial and administrative character and organizing the entrances and exterior pavements",
        challenge:
          "The mall's commercial and administrative identity had to be brought out, with clear and safe entrances and pavements, kerbs and planting suited to the surroundings in Katameya, Cairo.",
        solution:
          "Coordinating the glazed facades, cladding, entrances and signage while building the pavements, kerbs, planters, plants and lighting, to deliver coordinated facades ready to operate.",
      },
    ],
    ar: [
      {
        title: "تنفيذ واجهات واسعة ومرتفعة متعددة الأدوار في موقع إنشائي نشط",
        challenge:
          "كبر حجم المبنى وتعدد أدواره وارتفاعاته ووجود أعمال إنشائية ومعدات وتشوينات وحركة سيارات ومارة في محيط الموقع يتطلب تنظيماً دقيقاً للعمل وضبطاً صارماً للاستقامة والزوايا وتأمين العاملين والمحيط.",
        solution:
          "إقامة أسوار محيطة ولوحات إرشادية ونصب سقالات محكمة على الواجهات، مع تنظيم مسارات الحركة والتشوين وتنفيذ التركيبات والاختبارات وفق خطة مرحلية واضحة.",
      },
      {
        title:
          "دمج الكلادينج مع الفتحات الزجاجية والأبواب والأجزاء قيد الاستكمال",
        challenge:
          "تنوع مساحات الواجهات بين أجزاء مكتملة التكسية بالكلادينج والزجاج وأجزاء أخرى في مراحل البناء أو التركيب يستلزم دقة في ضبط المناسيب والفواصل وتفريغ الفتحات وحماية الزجاج والكلادينج من الأتربة والتلف.",
        solution:
          "ضبط المحاور والفواصل الأفقية والرأسية للألواح والزجاج والإطارات، وتنفيذ التجليد والتركيبات والفتحات بدقة مع الحفاظ على نظافة وحماية الأسطح خلال مراحل العمل.",
      },
      {
        title:
          "مواءمة الطابع التجاري والإداري وتنسيق المداخل والأرصفة الخارجية",
        challenge:
          "الحاجة لإبراز الهوية التجارية والإدارية للمول وتوفير مداخل واضحة وآمنة مع أرصفة وبردورات ومساحات تشجير ملائمة للبيئة المحيطة في القطامية بالقاهرة.",
        solution:
          "تنسيق الواجهات الزجاجية والكلادينج والمداخل واللافتات مع تنفيذ الأرصفة والبردورات وأحواض الزراعة والنباتات والإنارة لتقديم واجهات متناسقة وجاهزة للتشغيل.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Site preparation, structure, and erecting scaffolding and fences",
        points: [
          "Securing the site perimeter with fences and signage, organizing storage, and completing the structure, walls and formwork and erecting scaffolding on the facades.",
          "Preparing the fixing points and setting the axes, levels and openings for the facades and the different floors.",
        ],
      },
      {
        title: "Phase 2: Cladding and installing the facades and glass doors",
        points: [
          "Cutting and fixing the cladding panels and their architectural joints to the facades, columns and projecting canopies, and installing the glazed facades, glass doors and frames.",
          "Checking the straightness of the panels and glass and the integration of the lighting tied to the facades and entrances.",
        ],
      },
      {
        title: "Phase 3: Pavements, landscaping and final handover",
        points: [
          "Building the pavements and kerbs and preparing the entrances, planters, plants and boards around the facade.",
          "Dismantling surplus scaffolding, cleaning the facades, glass and pavements, and reviewing readiness for handover and operation.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الموقع والهيكل ونصب السقالات والأسوار",
        points: [
          "تأمين محيط الموقع بالأسوار واللوحات الإرشادية، وتنظيم التشوينات، واستكمال عناصر الهيكل والحوائط والشدات ونصب السقالات على الواجهات.",
          "تجهيز نقاط التثبيت وضبط المحاور والمناسيب والفتحات للواجهات والأدوار المختلفة.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تجليد الكلادينج وتركيب الواجهات والأبواب الزجاجية",
        points: [
          "تقطيع وتثبيت ألواح الكلادينج وفواصلها المعمارية على الواجهات والأعمدة والأسقف البارزة، وتركيب الواجهات والأبواب الزجاجية والإطارات.",
          "متابعة استقامة الألواح والزجاج وتكامل الإضاءات المرتبطة بالواجهات والمداخل.",
        ],
      },
      {
        title: "المرحلة الثالثة: الأرصفة وتنسيق الموقع والتسليم النهائي",
        points: [
          "تنفيذ الأرصفة والبردورات وتجهيز المداخل وأحواض الزراعة والنباتات واللوحات المحيطة بالواجهة.",
          "فك السقالات الزائدة وتنظيف الواجهات والزجاج والأرصفة ومراجعة الجاهزية للتسليم والتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/facades-old-katameya-mall-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 10), // TODO: image count was not given, set the real number
};
