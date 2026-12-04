import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "ultra-super-lux-apartment-sixth-district-obour";

export const ultraSuperLuxApartmentSixthDistrictObour: ProjectItem = {
  id: "project-17", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Ultra Super Lux Apartment Finishing - 6th District, Obour City",
    ar: "تشطيب شقة سكنية ألترا سوبر لوكس بالحي السادس - مدينة العبور",
  },
  sector: SECTORS.residential,
  section: {
    en: "Integrated Residential Finishing",
    ar: "تشطيبات سكنية متكاملة",
  },
  location: LOCATIONS.obour6, // add to shared.ts (see note below)
  year: both("2024"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 200, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "3 months", ar: "3 أشهر" },

  description: {
    en: "A complete project to finish and fit out an ultra super lux apartment in the 6th District of Obour City, Qalyubia, in 2024, from receiving the unit at plaster and sand-fill stage to a full final handover. The scope included the plumbing, electrical and A/C groundwork, luxury interior finishes (flooring, suspended ceilings and paints), and a full upgrade of the surrounding outdoor areas with landscaping, interlock paving, and wall seating and gardens fitted with integrated decorative night lighting.",
    ar: "مشروع متكامل لتشطيب وتجهيز وحدة سكنية بمستوى ألترا سوبر لوكس في الحي السادس بمدينة العبور بمحافظة القليوبية عام 2024، بدءاً من استلام الوحدة على المحارة والردم الرملي وحتى التسليم النهائي الشامل. تضمن نطاق الأعمال تأسيس شبكات السباكة والكهرباء والتكييف، وتنفيذ التشطيبات الداخلية الفاخرة من أرضيات وأسقف معلقة ودهانات، بالإضافة إلى التطوير الشامل للمساحات الخارجية المحيطة وتنسيق اللاندسكيب، وتركيب بلاطات الإنترلوك، وتصميم جلسات وحدائق جدارية مزودة بإضاءة ديكورية ليلية متكاملة.",
  },

  materials: {
    en: [
      "First-grade porcelain and ceramic floors: luxury floor and wall tiles with polymer tile adhesive and treated fill and leveling materials",
      "Gypsum boards for suspended ceilings: dropped ceilings and light coves fitted with concealed LED profiles and recessed spotlights",
      "Interlock paving tiles and treated concrete kerbs: paving the external paths and courtyards in interlocking colors that stand up to weather and wear",
      "Natural stone cladding for facades and landscaping: cladding the external walls and planters with decorative natural stone that resists moisture and heat",
      "Luxury interior and exterior paints: washable acrylic interior paints, and exterior coatings that resist dust and sunlight in warm beige and cream shades",
      "Outdoor Up/Down wall lights and green areas: insulated (IP65) outdoor light fittings with natural turf, ornamental planting and decorative white gravel",
    ],
    ar: [
      "أرضيات بورسلين وسيراميك فرز أول: بلاطات أرضيات وحوائط فاخرة مع مونة لصق بوليمرية ومواد ردم وتسوية معالجة",
      "ألواح جبسوم بورد للأسقف المعلقة (Gypsum Board): تنفيذ أسقف ساقطة وبيوت نور مزودة بشرائط إضاءة مخفية (LED Profiles) ووحدات إضاءة غاطسة (Spotlights)",
      "بلاطات إنترلوك وبردورات خرسانية معالجة (Interlock Paving): رصف الممرات والساحات الخارجية بألوان متداخلة عالية التحمل للعوامل الجوية والاحتكاك",
      "تكسيات حجرية طبيعية للواجهات واللاندسكيب: تجليد الجدران الخارجية وأحواض الزراعة بأحجار طبيعية ديكورية مقاومة للرطوبة والحرارة",
      "دهانات داخلية وخارجية فاخرة: دهانات أكريليكية داخلية قابلة للغسيل، وطلاءات خارجية مقاومة للأتربة وأشعة الشمس بدرجات البيج والكريمي الدافئة",
      "وحدات إنارة جدارية خارجية (Outdoor Up/Down Lights) ومسطحات خضراء: كشافات إضاءة خارجية معزولة (IP65) مع نجيل طبيعي وزراعات زينة وحصى أبيض ديكوري",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Receiving the unit at half-finish stage with uneven floor levels",
        challenge:
          "The apartment was received on old plaster, with piles of fill and debris and uneven concrete slab levels, which called for full treatment before the groundwork.",
        solution:
          "Clearing the debris and clearing the floors completely, setting one engineering plumb for every room using laser levels, and laying the electrical and plumbing networks accurately before starting the porcelain and gypsum board works.",
      },
      {
        title: "Turning the narrow external paths into an attractive frontage",
        challenge:
          "The side path around the unit was narrow, and the external entrance had to be tied to the interior level of luxury without blocking traffic or water drainage.",
        solution:
          "Smartly splitting the path lengthwise between an interlock paving walkway with studied slopes to drain water, and a strip of natural turf with raised planters clad in natural stone and fitted with evenly spaced wall lighting.",
      },
      {
        title:
          "Hiding the external utilities and matching them to the garden design",
        challenge:
          "Utility pipes and valves showing on the entrance walls hurt the overall look of the courtyard and garden.",
        solution:
          "Integrating the routes inside protected architectural recesses, arranging planters and dense planting in front of them, and spreading warm light that brings out the stone cladding and hides any service details.",
      },
    ],
    ar: [
      {
        title: "استلام الوحدة في مرحلة نصف التشطيب مع تباين مناسيب الأرضيات",
        challenge:
          "استلام الشقة على بياض المحارة القديم مع وجود كميات ردم ومخلفات وتفاوت في مناسيب البلاطات الخرسانية، مما تطلب معالجة شاملة قبل التأسيس.",
        solution:
          "رفع المخلفات وتصفية الأرضيات بالكامل، وضبط الشرب الهندسي الموحد لكافة الغرف باستخدام موازين الليزر، وتأسيس شبكات الكهرباء والسباكة بدقة قبل البدء في أعمال البورسلين والجبسوم بورد.",
      },
      {
        title: "استغلال الممرات الخارجية الضيقة وتحويلها إلى واجهة جمالية",
        challenge:
          "ضيق الممر الجانبي المحيط بالوحدة والحاجة لربط المدخل الخارجي بمستوى الفخامة الداخلي دون إعاقة حركة المرور أو تصريف المياه.",
        solution:
          "تقسيم الممر طولياً بذكاء بين ممشى من بلاطات الإنترلوك بميول مدروسة لتصريف المياه، وشريط من النجيل الطبيعي وأحواض زراعة مرتفعة مكسوة بالحجر الطبيعي ومزودة بإضاءة جدارية موزعة بانتظام.",
      },
      {
        title: "تأمين وتوافق التمديدات الخارجية مع التصميم المعماري للحديقة",
        challenge:
          "وجود مواسير ومحابس مرافق ظاهرة على أسوار المدخل الخارجي كانت تؤثر على المظهر الجمالي العام للساحة والحديقة.",
        solution:
          "دمج المسارات داخل تجاويف معمارية محمية وتنسيق أحواض الزراعة والنباتات الكثيفة أمامها مع توزيع إضاءة دافئة (Warm Light) تبرز التكسيات الحجرية وتخفي أي تفاصيل خدمية.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Site clearing and electromechanical groundwork",
        points: [
          "Removing debris and preparing the floor surfaces, then running the electrical and lighting routes and the supply, drainage and A/C networks to the approved drawings.",
          "Treating the old plaster and preparing the walls to receive the putty and base coats.",
        ],
      },
      {
        title: "Phase 2: Interior finishing (ceilings, flooring and paints)",
        points: [
          "Fixing the suspended gypsum board ceilings and preparing the concealed lighting outlets and spotlights.",
          "Laying the porcelain floors and the bathroom and kitchen ceramic, and carrying out the putty stages and the final ultra super lux paints.",
        ],
      },
      {
        title: "Phase 3: General site works, landscaping and handover",
        points: [
          "Paving the external paths and courtyards with interlock tiles, and cladding the walls and planters in natural stone.",
          "Planting the natural turf and plants, fitting the outdoor lights and testing every system, then handing over the whole project.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تصفية الموقع والتأسيسات الكهروميكانيكية",
        points: [
          "إزالة المخلفات وتجهيز سطح الأرضيات، وتنفيذ مسارات الكهرباء والإنارة وشبكات التغذية والصرف والتكييف وفق المخططات المعتمدة.",
          "معالجة بياض المحارة القديم وتجهيز الحوائط لاستقبال طبقات المعجون والتأسيس.",
        ],
      },
      {
        title:
          "المرحلة الثانية: التشطيبات الداخلية (الأسقف والأرضيات والدهانات)",
        points: [
          "تركيب أسقف الجبسوم بورد المعلقة وتجهيز مخارج الإضاءة المخفية والسبوتات.",
          "تركيب أرضيات البورسلين وسيراميك الحمامات والمطبخ، وتنفيذ مراحل المعجون والدهانات النهائية ألترا سوبر لوكس.",
        ],
      },
      {
        title: "المرحلة الثالثة: أعمال الموقع العام واللاندسكيب والتسليم",
        points: [
          "رصف الممرات والساحات الخارجية ببلاطات الإنترلوك، وتجليد الجدران وأحواض الزراعة بالأحجار الطبيعية.",
          "زراعة النجيل الطبيعي والنباتات، وتركيب وحدات الإضاءة الخارجية واختبار كافة الأنظمة، وتسليم المشروع بالكامل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/ultra-super-lux-apartment-sixth-district-obour/1.jpg … N.jpg
  images: galleryOf(slug, 14), // TODO: image count was not given, set the real number
};
