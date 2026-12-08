import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "facades-interiors-general-admin-complex-nasr-city";

export const facadesInteriorsGeneralAdminComplexNasrCity: ProjectItem = {
  id: "project-32", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facades and Interior Finishing for the General Administrative Complex - Nasr City",
    ar: "واجهات وتشطيبات داخلية للمجمع الإداري العام بمدينة نصر",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Premium Administrative Finishing",
    ar: "تشطيبات ادارية مميزة",
  },
  location: LOCATIONS.nasrCity, // add to shared.ts if it does not exist
  year: both("2019"),
  status: STATUS.completed,
  client: {
    en: "Administrative sector / Property owner",
    ar: "قطاع إداري / جهة مالكة",
  },
  area: 6500, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "14 months", ar: "14 شهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to deliver the facades and interior finishing of a multi-floor, multi-facade general administrative complex in Nasr City, Cairo Governorate, in 2019, from the concrete frame, block and red brick stages through to finishing the facades and preparing the openings and interior spaces. The work covered completing the block and red brick masonry and forming the long openings, mashrabiya screens and entrances, then carrying out exterior plaster and paints in shades of grey, off-white and dark grey with decorative cladding on parts of the facade, and installing window and aluminium sections, along with organizing timber scaffolding, securing the work areas and storing materials around the administrative complex.",
    ar: "مشروع متكامل لتنفيذ واجهات وتشطيبات داخلية لمجمع إداري عام متعدد الأدوار والواجهات بمدينة نصر بمحافظة القاهرة عام 2019، بدءاً من مراحل الهيكل الخرساني وأعمال البلوك والطوب الأحمر وحتى تشطيب الواجهات وتجهيز الفتحات والمساحات الداخلية. اعتمد التنفيذ على استكمال أعمال المباني والبلوك والطوب الأحمر وتشكيل الفتحات الطولية والمشربيات والمداخل، ثم تنفيذ بياض المحارة والدهانات الخارجية بدرجات الرمادي والأوف وايت والرمادي الداكن مع تكسيات ديكورية في بعض أجزاء الواجهة وتركيب قطاعات النوافذ والألوميتال، إلى جانب تنظيم السقالات الخشبية وتأمين مناطق العمل وتشوين الخامات في محيط المجمع الإداري.",
  },

  materials: {
    en: [
      "Reinforced concrete, cement block and red brick: structural elements, blocks and red brick for building the walls, facades, openings, mashrabiya screens and the separations between floors",
      "Plaster and exterior facade paints: exterior plaster layers and weather-resistant paints in coordinated colors (off-white and light and dark grey) to bring out the architectural masses and cornices",
      "Decorative facade cladding and aluminium sections: cladding sections with a geometric and ornamental pattern on the facade, with windows and glazed aluminium sections installed in the openings",
      "Timber scaffolding and work equipment: timber scaffolding running to great heights to secure the finishing, painting and installation work across all the facades",
      "Storage materials, transport equipment and site materials: stockpiles of sand, block, brick and building materials, along with transport equipment inside the project perimeter to keep execution continuous",
    ],
    ar: [
      "خرسانة مسلحة وبلوك أسمنتي وطوب أحمر: عناصر إنشائية وبلوكات وطوب أحمر لبناء الحوائط والواجهات والفتحات والمشربيات والفواصل بين الأدوار",
      "بياض محارة ودهانات واجهات خارجية: طبقات محارة خارجية ودهانات مقاومة للعوامل الجوية بألوان متناسقة (أوف وايت ورمادي فاتح وداكن) لإبراز الكتل والكرانيش المعمارية",
      "تكسيات واجهات ديكورية وقطاعات ألوميتال: أجزاء تكسيات ذات نمط هندسي وزخرفي في الواجهة مع تركيب نوافذ وقطاعات ألوميتال زجاجية للفتحات",
      "سقالات خشبية ومعدات عمل: سقالات خشبية ممتدة على ارتفاعات عالية لتأمين أعمال التشطيب والدهانات والتركيبات على كامل الواجهات",
      "مواد تشوين ومعدات نقل وموقع: تشوينات رمل وبلوك وطوب ومواد بناء ومعدات نقل داخل محيط المشروع لدعم استمرارية التنفيذ",
    ],
  },

  challenges: {
    en: [
      {
        title: "Working on very tall multi-floor, multi-block facades",
        challenge:
          "The building's height, its many floors and long facades, and the density of scaffolding and openings made it harder to keep straightness, finishing, painting and installation accurate at the upper levels.",
        solution:
          "Erecting interlinked, secured timber scaffolding at the various heights, and setting the levels and the horizontal and vertical lines of the facades, cornices and openings before and after the painting and installation works.",
      },
      {
        title:
          "Variety of architectural masses, openings and corners in the facades and corridors",
        challenge:
          "Projecting and recessed masses, openings of many sizes, mashrabiya screens, light wells and adjoining facades demanded accurate surface treatment and consistent colors and cladding with no overlaps or defects.",
        solution:
          "Dividing the facades into work sections according to the architectural plan, carrying out the plaster, paints and cladding carefully around the openings and corners, and checking finishing quality at each stage.",
      },
      {
        title:
          "Managing the site and organizing storage and waste amid active movement",
        challenge:
          "Finishing and facade works ran alongside fill, construction waste, stored materials and vehicle and equipment movement around the complex, which needed continuous organization to maintain safety and flow.",
        solution:
          "Allocating areas for storing materials and removing waste and fill in an organized way, and securing the routes and entrances to reduce obstruction and keep work going safely.",
      },
    ],
    ar: [
      {
        title: "العمل على واجهات شاهقة الارتفاع متعددة الأدوار والكتل",
        challenge:
          "ارتفاع المبنى وتعدد أدواره وواجهاته الممتدة وكثافة السقالات والفتحات يرفع من صعوبة ضبط الاستقامة والتشطيب والدهانات والتركيبات في المستويات العلوية.",
        solution:
          "نصب سقالات خشبية مترابطة ومؤمنة على مختلف الارتفاعات، وضبط المناسيب والخطوط الأفقية والرأسية للواجهات والكرانيش والفتحات قبل وبعد أعمال الدهان والتركيب.",
      },
      {
        title: "تنوع الكتل المعمارية والفتحات والزوايا في الواجهات والممرات",
        challenge:
          "وجود كتل بارزة وغائرة وفتحات متعددة الأحجام ومشربيات ومناور وواجهات متجاورة يتطلب دقة في معالجة الأسطح وتناسق الألوان والتكسيات دون تداخل أو عيوب.",
        solution:
          "تقسيم الواجهات إلى قطاعات عمل وفق المخطط المعماري، وتنفيذ المحارة والدهانات والتكسيات بعناية حول الفتحات والزوايا مع متابعة جودة التشطيب في كل مرحلة.",
      },
      {
        title: "إدارة الموقع وتنظيم التشوينات والمخلفات وسط حركة نشطة",
        challenge:
          "تزامن أعمال التشطيب والواجهات مع وجود ردم ومخلفات بناء وتشوينات وخامات وحركة مركبات ومعدات في محيط المجمع يتطلب تنظيماً مستمراً للحفاظ على السلامة والانسيابية.",
        solution:
          "تخصيص مناطق لتشوين الخامات ورفع المخلفات والردم بشكل منظم، وتأمين المسارات والمداخل لتقليل الإعاقة وضمان استمرار العمل بأمان.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Masonry works and preparing openings",
        points: [
          "Completing the cement block and red brick works and forming the window, facade, mashrabiya and entrance openings.",
          "Preparing the interior spaces and organizing the scaffolding and material storage areas on site.",
        ],
      },
      {
        title: "Phase 2: Facade finishing, paints and window installation",
        points: [
          "Carrying out the exterior plaster and paints in the specified colors, and the decorative cladding on the facades.",
          "Installing the aluminium sections and windows and checking the straightness of the details and cornices on the various floors.",
        ],
      },
      {
        title: "Phase 3: Interior finishing, treatment and handover",
        points: [
          "Completing the interior finishes and resolving remarks on surfaces and openings across the floors and corridors.",
          "Removing waste and dismantling the scaffolding gradually, and handing over the facades and finishes to the approved plan.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: أعمال المباني والبلوك وتجهيز الفتحات",
        points: [
          "استكمال أعمال البلوك الأسمنتي والطوب الأحمر وتشكيل فتحات النوافذ والواجهات والمشربيات والمداخل.",
          "تجهيز المساحات الداخلية وتنظيم السقالات ومناطق تشوين المواد في الموقع.",
        ],
      },
      {
        title: "المرحلة الثانية: تشطيب الواجهات والدهانات وتركيب النوافذ",
        points: [
          "تنفيذ بياض المحارة والدهانات الخارجية بألوانها المحددة والتكسيات الديكورية على الواجهات.",
          "تركيب قطاعات الألوميتال والنوافذ ومتابعة استقامة التفاصيل والكرانيش على مختلف الأدوار.",
        ],
      },
      {
        title: "المرحلة الثالثة: التشطيبات الداخلية والمعالجة والتسليم",
        points: [
          "استكمال التشطيبات الداخلية ومعالجة الملاحظات والأسطح والفتحات في الأدوار والممرات.",
          "رفع المخلفات وفك السقالات تدريجياً وتسليم الواجهات والتشطيبات وفق المخطط المعتمد.",
        ],
      },
    ],
  },

  // put the photos in public/projects/facades-interiors-general-admin-complex-nasr-city/1.jpg … N.jpg
  images: galleryOf(slug, 6), // TODO: image count was not given, set the real number
};
