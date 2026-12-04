import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "super-lux-apartment-fifth-district-obour";

export const superLuxApartmentFifthDistrictObour: ProjectItem = {
  id: "project-16", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Super Lux Apartment Finishing - 5th District, Obour City",
    ar: "تشطيب شقة سكنية سوبر لوكس بالحي الخامس - مدينة العبور",
  },
  sector: SECTORS.residential,
  section: {
    en: "Integrated Residential Finishing",
    ar: "تشطيبات سكنية متكاملة",
  },
  location: LOCATIONS.obour, // add to shared.ts (see note below)
  year: both("2025"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 180, // TODO: the source says this figure can be adjusted to the actual area, confirm it
  duration: { en: "3 months", ar: "3 أشهر" },

  description: {
    en: "A complete project to finish and fit out a 180 m² apartment in the 5th District of Obour City in 2025, from the red-brick stage to final handover at a super lux finishing level. The scope covered the full groundwork for plumbing, electrical and A/C networks, suspended gypsum board ceilings with concealed LED lighting and spotlights, luxury porcelain flooring, and modern bathrooms with wall-hung units and shower cabins, plus finishing the facade and external entrance, landscaping and the external lighting around the unit.",
    ar: "مشروع متكامل لتشطيب وتجهيز وحدة سكنية بمساحة 180 م² بالحي الخامس في مدينة العبور عام 2025، بدءاً من مرحلة الطوب الأحمر وحتى التسليم النهائي بمستوى تشطيب سوبر لوكس. شمل نطاق العمل التأسيس الكامل لشبكات السباكة والكهرباء والتكييف، وتنفيذ أسقف الجبسوم بورد المعلقة المزودة بالإضاءة المخفية (LED) والسبوتات، وتركيب أرضيات البورسلين الفاخرة، وتجهيز الحمامات بوحدات عصرية معلقة وكبائن استحمام، بالإضافة إلى تشطيب الواجهة والمدخل الخارجي وتنسيق اللاندسكيب والإنارة الخارجية المحيطة بالوحدة.",
  },

  materials: {
    en: [
      "First-grade porcelain and ceramic floors and walls: glossy and matte porcelain in warm neutral colors for the rooms and reception, and modern-design bathroom ceramic with decorative skirting",
      "Gypsum boards for suspended ceilings: dropped ceilings and light coves fitted with concealed LED profiles and recessed spotlights, to spread the lighting in harmony",
      "Modern bathroom fittings and sets: wall-hung wooden basin units with LED mirrors, a bathtub and tempered glass shower cabin, and wall-hung toilets with concealed cisterns",
      "Insulated aluminum windows and balcony doors: sliding and hinged aluminum in dark brown with glass that insulates against heat and dust",
      "Weather-resistant interior and exterior paints: washable interior plastic paints in warm cream shades, and durable exterior facade paints with stone, interlock tiles and porcelain for the external paths and landscaping",
    ],
    ar: [
      "أرضيات وحوائط بورسلين وسيراميك فرز أول: بلاطات بورسلين لامعة ومطفية بألوان محايدة دافئة للغرف والريسبشن، وسيراميك حمامات بتصميمات مودرن مع وزرات ديكورية",
      "ألواح جبسوم بورد للأسقف المعلقة (Gypsum Board): تنفيذ أسقف ساقطة وبيوت نور مزودة بشرائط إضاءة مخفية (LED Profiles) ووحدات إضاءة غاطسة (Spotlights) لتوزيع الإضاءة بتناغم",
      "تجهيزات وأطقم حمامات عصرية (Sanitary Ware): وحدات أحواض خشبية معلقة مع مرايا مضيئة (LED Mirrors)، بانيو وكابينة زجاج سيكوريت، ومراحيض معلقة بصناديق دفن",
      "قطاعات ألوميتال عازلة (Alumetal Windows & Balcony Doors): أبواب وشبابيك ألوميتال منزلقة ومفصلية باللون البني الداكن مزودة بزجاج عازل للحرارة والأتربة",
      "دهانات داخلية وخارجية مقاومة للعوامل الجوية: دهانات بلاستيك داخلية قابلة للغسيل بدرجات الكريمي الدافئة، ودهانات واجهات خارجية متينة مع أحجار وبلاطات إنترلوك وبورسلين للممرات الخارجية واللاندسكيب",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Receiving the unit at red-brick stage and building every utility from scratch",
        challenge:
          "The apartment and the corridor structure were received with no groundwork and no plaster, which called for precise control of the engineering plumb, the squareness of corners and the levels in every room, bathroom and long corridor.",
        solution:
          "Carrying out the plaster guide-marks and engineering strings accurately to level the walls, and laying the supply, drainage and electrical networks to complete shop drawings before starting the plastering and ceramic works.",
      },
      {
        title:
          "Using the narrow, long bathroom space and arranging the elements flexibly",
        challenge:
          "The narrow rectangular layout of the main bathroom called for a smart arrangement of the sanitary units without blocking the walking path or making the room feel visually cramped.",
        solution:
          "Using a wall-hung basin unit and wall-hung toilets to free up open floor space, fitting a mirror with surround lighting and light, light-reflecting ceramic tiles, and placing the shower area at the end of the bathroom behind a clear glass partition.",
      },
      {
        title:
          "Blending the interior finishing with the external path and landscaping",
        challenge:
          "The need to tie the apartment's interior level of luxury to the external path and the side entrance of the building, and to provide night lighting and complete planting.",
        solution:
          "Unifying the exterior facade paint colors, paving the walkway with interlock tiles and weather-resistant porcelain, planting green areas and placing wall lights (Up/Down Lights) to show off the entrance by day and by night.",
      },
    ],
    ar: [
      {
        title: "استلام الوحدة على الطوب الأحمر وتأسيس كافة المرافق من الصفر",
        challenge:
          "استلام الشقة وهيكل الممرات بدون أي تأسيسات أو بياض محارة، مما تطلب ضبطاً دقيقاً للشرب الهندسي واستواء الزوايا والمناسيب في كافة الغرف والحمامات والممرات الطويلة.",
        solution:
          "تنفيذ أعمال البؤج والأوتار الهندسية بدقة لضبط استواء الحوائط، وتأسيس شبكات التغذية والصرف والكهرباء وفق مخططات تنفيذية متكاملة (Shop Drawings) قبل البدء في أعمال المحارة والسيراميك.",
      },
      {
        title: "استغلال مساحة الحمام الطولية الضيقة وتوزيع العناصر بمرونة",
        challenge:
          "التصميم المستطيل الضيق للحمام الرئيسي كان يتطلب توزيعاً ذكياً للوحدات الصحية دون إعاقة مسار الحركة أو الشعور بالضيق البصري.",
        solution:
          "اعتماد وحدة حوض معلقة ومراحيض معلقة لتوفير مساحة أرضية مفتوحة، مع تركيب مرآة بإضاءة محيطية وبلاطات سيراميك فاتحة عاكسة للضوء، وتحديد منطقة الاستحمام في نهاية الحمام بفاصل زجاجي شفاف.",
      },
      {
        title: "دمج وتنسيق التشطيب الداخلي مع تأهيل الممر الخارجي واللاندسكيب",
        challenge:
          "الحاجة لربط مستوى الفخامة الداخلي للشقة مع الممر الخارجي والمدخل الجانبي للعمارة وتوفير إضاءة ليلية وتنسيق نباتي متكامل.",
        solution:
          "توحيد ألوان دهانات الواجهة الخارجية، وتبليط الممشى ببلاطات الإنترلوك والبورسلين المقاوم للعوامل الجوية، مع زراعة مسطحات خضراء وتوزيع وحدات إضاءة جدارية (Up/Down Lights) لإبراز جمالية المدخل ليلاً ونهاراً.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Electromechanical groundwork, plastering and insulation",
        points: [
          "Running the electrical and lighting networks and laying the supply and drainage pipes for the bathrooms and kitchen, starting from the red brick.",
          "Applying chemical waterproofing to the bathrooms, completing the plaster and setting the corners and levels.",
        ],
      },
      {
        title: "Phase 2: Suspended ceilings, flooring and openings",
        points: [
          "Fixing the framing and gypsum boards and preparing the concealed lighting routes and spotlights.",
          "Laying the porcelain floors and bathroom ceramic, and fixing the aluminum window and balcony door sections.",
        ],
      },
      {
        title: "Phase 3: Final finishes, landscaping and handover",
        points: [
          "Applying the putty coats and final paints, and fitting the wall-hung bathroom sets, the LED mirrors and the lighting units.",
          "Completing the facade and external path finishes, the landscaping and the external lighting, then handing over the unit ready to live in.",
        ],
      },
    ],
    ar: [
      {
        title:
          "المرحلة الأولى: التأسيسات الكهروميكانيكية وأعمال المحارة والعزل",
        points: [
          "مد شبكات الكهرباء والإنارة وتأسيس مواسير التغذية والصرف للحمامات والمطبخ بدءاً من الطوب الأحمر.",
          "تنفيذ العزل المائي الكيميائي للحمامات، وإتمام أعمال بياض المحارة وضبط الزوايا والمناسيب.",
        ],
      },
      {
        title: "المرحلة الثانية: الأسقف المعلقة وتركيب الأرضيات والفتحات",
        points: [
          "تركيب شاسيهات وألواح الجبسوم بورد وتجهيز مسارات الإضاءة المخفية والسبوتات.",
          "تركيب أرضيات البورسلين وسيراميك الحمامات، وتثبيت قطاعات الألوميتال للنوافذ وأبواب البلكونة.",
        ],
      },
      {
        title: "المرحلة الثالثة: التشطيبات النهائية وتنسيق اللاندسكيب والتسليم",
        points: [
          "تطبيق طبقات المعجون والدهانات النهائية، وتركيب أطقم الحمامات المعلقة، المرايا المضيئة، ووحدات الإنارة.",
          "استكمال تشطيب الواجهة والممر الخارجي وأعمال اللاندسكيب والإنارة الخارجية، وتسليم الوحدة جاهزة للسكن.",
        ],
      },
    ],
  },

  // put the photos in public/projects/super-lux-apartment-fifth-district-obour/1.jpg … N.jpg
  images: galleryOf(slug, 13), // TODO: image count was not given, set the real number
};
