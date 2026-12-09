import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "dice-underwear-facade-interiors-saad-zaghloul-alexandria";

export const diceUnderwearFacadeInteriorsSaadZaghloulAlexandria: ProjectItem = {
  id: "project-36", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facade Renovation and Interior Finishing for DICE Underwear Ready-Made Clothing Company - Saad Zaghloul Street Branch, Alexandria",
    ar: "تجديد وتجهيز واجهة وتشطيبات شركة دايس للملابس الجاهزة (DICE Underwear) فرع شارع سعد زغلول بمحافظة الإسكندرية",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Integrated Commercial Fit-out",
    ar: "تجهيزات تجارية متكاملة",
  },
  location: LOCATIONS.saadZaghloulAlexandria, // add to shared.ts if it does not exist
  year: both("2025"),
  status: STATUS.completed,
  client: {
    en: "DICE Ready-Made Clothing Company / Retail commercial sector",
    ar: "شركة دايس للملابس الجاهزة / قطاع التجزئة التجاري",
  },
  area: 160, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "2 months", ar: "شهران" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to deliver and renovate the facade and fit-out of the DICE ready-made clothing company branch on Saad Zaghloul Street in Alexandria Governorate in 2025, from preparing and fabricating the letters and signage and readying the frame through to final handover of the facade and interior space under one unified visual identity. The work covered fabricating and assembling the raised letters and the brand's color strip, then installing them on a multi-floor facade clad in black cladding, with a display glass frontage and recessed and overhead spotlights, along with suspended and gypsum ceilings, decor and wall graphics, and the display, lighting and A/C units inside the showroom, taking into account the busy street and Alexandria's coastal climate.",
    ar: "مشروع متكامل لتنفيذ وتجديد واجهة وتجهيزات فرع شركة دايس للملابس الجاهزة (DICE) في شارع سعد زغلول بمحافظة الإسكندرية عام 2025، بدءاً من تجهيز وتصنيع الحروف واللافتات وتهيئة الهيكل وحتى التسليم النهائي للواجهة والفراغ الداخلي بهوية بصرية موحدة. اعتمد التنفيذ على تصنيع وتجميع الحروف البارزة وشريط الألوان للهوية التجارية ثم تركيبها على واجهة مكسوة بالكلادينج الأسود متعدد الطوابق مع واجهة زجاجية للعرض وكشافات إضاءة غاطسة وعلوية، إلى جانب تنفيذ الأسقف المعلقة والجبسية والديكورات والملصقات الجدارية ووحدات العرض والإضاءة والتكييف داخل المعرض مع مراعاة طبيعة الشارع الحيوي والمناخ الساحلي بالإسكندرية.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: black exterior cladding panels for the facade, cornices and entrances, giving a modern look and resistance to the coastal weather",
      "Raised letters and brand identity signage: the DICE letters, wordmark and the brand's signature color strip, accurately fabricated and assembled for fixing on the facade and the interior entrance",
      "Recessed lighting units and exterior spotlights: spotlights in the facade and interior ceilings and exterior fittings to make the facade and products clearer by night and day",
      "Glass display frontages: wide glass frontages for showing mannequins and products outside, while keeping visibility and flow",
      "Suspended and gypsum ceilings and interior decor: suspended ceilings with square decor and black frames, wall graphics and interior display fronts integrated with the branch's identity",
      "Metal scaffolding, installation equipment and interior utilities: temporary metal scaffolding, fixing tools, electrical and interior A/C fittings, and securing the work areas in front of the showroom",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية سوداء للواجهة والكرانيش والمداخل تمنح مظهراً عصرياً ومقاومة للعوامل الجوية الساحلية",
      "حروف بارزة ولافتات هوية العلامة التجارية: حروف (DICE) وكلمة وشريط الألوان المميز للعلامة التجارية، المُصنّعة والمجمعة بدقة لتثبيتها على الواجهة والمدخل الداخلي",
      "وحدات إضاءة غاطسة وكشافات خارجية: إضاءات سبوتات في الواجهة والسقوف الداخلية وكشافات خارجية لتعزيز وضوح الواجهة والمنتجات ليلاً ونهاراً",
      "واجهات زجاجية للعرض: واجهات زجاجية واسعة للعرض الخارجي للمانيكانات والمنتجات مع الحفاظ على الرؤية والانسيابية",
      "أسقف معلقة وجبسية وديكورات داخلية: أسقف معلقة بديكورات مربعة وإطارات سوداء وملصقات وواجهات عرض داخلية متكاملة مع هوية الفرع",
      "سقالات معدنية ومعدات تركيب ومرافق داخلية: سقالات معدنية مؤقتة وأدوات تثبيت وكهرباء وتجهيزات التكييف الداخلية وتأمين مناطق العمل أمام المعرض",
    ],
  },

  challenges: {
    en: [
      {
        title: "Working on busy Saad Zaghloul Street in central Alexandria",
        challenge:
          "The branch's location in a commercial area and a busy street full of pedestrians, cars and neighboring shops required careful organization of the work and installation without blocking road traffic or putting passers-by at risk.",
        solution:
          "Preparing and assembling the signage and letter parts in advance, using light, secured metal scaffolding, carrying out installation and testing at suitable times, and organizing the work perimeter to keep the pavement flowing.",
      },
      {
        title:
          "Accurate fabrication and fixing of letters, signage and lighting on a multi-level facade",
        challenge:
          "The facade runs over more than one level with large glass display openings and many lighting, letter and signage points, which demanded accuracy in straightness, fixing and electrical connection with no visible wiring.",
        solution:
          "Setting the dimensions and axes accurately before fixing, securing the letters, color strip and spotlights firmly to the cladding, and testing the lighting and glass frontages to ensure consistent lighting and a good final look.",
      },
      {
        title:
          "Coordinating finishes, ceilings, lighting and A/C inside an active display space",
        challenge:
          "Integrating the suspended ceilings, gypsum decor, wall graphics, and lighting and A/C units with the display areas and stock storage inside the branch required careful coordination of levels and routes.",
        solution:
          "Coordinating the positions of openings, ceilings, spotlights and A/C with the layout of the display units and wall panels, and reviewing the interior finishes and doing a final clean to hand over the branch ready to operate.",
      },
    ],
    ar: [
      {
        title: "العمل في شارع سعد زغلول الحيوي المزدحم في وسط الإسكندرية",
        challenge:
          "موقع الفرع في منطقة تجارية وشارع حيوي مزدحم بالمشاة والسيارات والمحلات المجاورة يتطلب تنظيماً دقيقاً للعمل والتركيب دون إعاقة حركة الطريق أو تعريض المارة للخطر.",
        solution:
          "تجهيز وتجميع أجزاء اللافتات والحروف مسبقاً، واستخدام سقالات معدنية خفيفة ومؤمنة وتنفيذ أعمال التركيب والاختبار في أوقات مناسبة مع تنظيم محيط العمل والحفاظ على انسيابية الرصيف.",
      },
      {
        title:
          "دقة تصنيع وتثبيت الحروف واللافتات والإضاءة على واجهة متعددة المستويات",
        challenge:
          "الواجهة تمتد على أكثر من مستوى مع فتحات عرض زجاجية كبيرة وتعدد نقاط الإضاءة والحروف واللافتات، مما يستلزم دقة في الاستقامة والتثبيت والتوصيل الكهربائي دون أثر ظاهر للأسلاك.",
        solution:
          "ضبط المقاسات والمحاور بدقة قبل التثبيت، وتثبيت الحروف وشريط الألوان والسبوتات بإحكام على الكلادينج، واختبار الإضاءة والواجهات الزجاجية لضمان تناسق الإضاءة والمظهر النهائي.",
      },
      {
        title: "تنسيق التشطيبات والأسقف والإضاءة والتكييف داخل مساحة عرض نشطة",
        challenge:
          "دمج الأسقف المعلقة والديكورات الجبسية والملصقات الجدارية ووحدات الإضاءة والتكييف مع مساحات العرض وتخزين البضائع داخل الفرع يتطلب تنسيقاً دقيقاً للمناسيب والمسارات.",
        solution:
          "تنسيق أماكن الفتحات والأسقف والسبوتات والتكييف مع توزيع وحدات العرض واللوحات الجدارية، ومراجعة التشطيبات الداخلية والتنظيف النهائي لتسليم الفرع جاهزاً للتشغيل.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Fabricating the letters and preparing the facade and frame",
        points: [
          "Fabricating and assembling the DICE letters and the color strip, and preparing the facade materials and finishes.",
          "Erecting the scaffolding, checking the straightness of the facade and glass openings, and preparing the fixing points and runs.",
        ],
      },
      {
        title:
          "Phase 2: Facade cladding, signage installation and interior finishing",
        points: [
          "Fixing the cladding panels and glass frontages, and installing the raised letters, the color strip and the exterior and recessed spotlights.",
          "Building the suspended ceilings, decor and wall graphics, and preparing the lighting, A/C and display elements inside the branch.",
        ],
      },
      {
        title: "Phase 3: Testing, removing protection and final handover",
        points: [
          "Testing the lighting by night and day, and checking the straightness of the installations, glass and interior finishes.",
          "Removing the protective films, dismantling the scaffolding, cleaning the site and handing over the branch ready to operate.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تصنيع الحروف وتجهيز الواجهة والهيكل",
        points: [
          "تصنيع وتجميع حروف (DICE) وشريط الألوان وتجهيز خامات الواجهة والتشطيبات.",
          "نصب السقالات ومراجعة استقامة الواجهة والفتحات الزجاجية وتجهيز نقاط التثبيت والتمديدات.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تجليد الواجهة وتركيب اللافتات والتشطيبات الداخلية",
        points: [
          "تثبيت ألواح الكلادينج والواجهات الزجاجية وتركيب الحروف البارزة وشريط الألوان وكشافات الإضاءة الخارجية والغاطسة.",
          "تنفيذ الأسقف المعلقة والديكورات والملصقات الجدارية وتجهيز الإضاءة والتكييف وعناصر العرض داخل الفرع.",
        ],
      },
      {
        title: "المرحلة الثالثة: الاختبار وإزالة الحماية والتسليم النهائي",
        points: [
          "اختبار الإضاءة ليلاً ونهاراً ومراجعة استقامة التركيبات والزجاج والتشطيبات الداخلية.",
          "إزالة طبقات الحماية وفك السقالات وتنظيف الموقع وتسليم الفرع جاهزاً للتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/dice-underwear-facade-interiors-saad-zaghloul-alexandria/1.jpg … N.jpg
  images: galleryOf(slug, 8), // TODO: image count was not given, set the real number
};
