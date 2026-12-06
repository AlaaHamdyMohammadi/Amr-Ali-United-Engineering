import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "landscape-site-works-lagoon-village-suez";

export const landscapeSiteWorksLagoonVillageSuez: ProjectItem = {
  id: "project-21", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Landscape and General Site Development - Lagoon Village, Suez",
    ar: "لاندسكيب وتنسيق الموقع العام بقرية لاجون - محافظة السويس",
  },
  sector: SECTORS.residential,
  section: {
    en: "Luxury Compound Design",
    ar: "تصميم مجمعات فاخرة",
  },
  location: LOCATIONS.lagoonSuez, // add to shared.ts if it does not exist
  year: both("2023"),
  status: STATUS.completed,
  client: {
    en: "Lagoon Village Management / Real Estate Development Division",
    ar: "إدارة قرية لاجون / قطاع التطوير العقاري",
  },
  area: 4500, // TODO: the source says to confirm the exact figure from the plan
  duration: { en: "4 months", ar: "4 أشهر" },

  description: {
    en: "A complete turnkey project delivering the landscaping and general site development between the residential units of Lagoon Village in Suez Governorate in 2023. The scope included designing and creating wide green areas, laying out and building walking, running and cycling tracks with colored rubber and acrylic surfaces, installing pergolas and architectural sail shades, and delivering an advanced night lighting system and automatic irrigation networks suited to the soil and coastal climate of Suez.",
    ar: "مشروع متكامل لتنفيذ أعمال اللاندسكيب وتنسيق الموقع العام بين الوحدات السكنية بقرية لاجون في محافظة السويس عام 2023، بنظام تسليم المفتاح. شمل نطاق الأعمال تصميم وتنفيذ المسطحات الخضراء الواسعة، وتأسيس وتخطيط مسارات المشي والجري والدرّاجات (Tracks) بأرضيات مطاطية وأكريليكية ملونة، وتركيب البرجولات والمظلات المعمارية الشراعية، وتنفيذ منظومة إنارة ليلية متطورة وشبكات ري أوتوماتيكية متوافقة مع طبيعة التربة والمناخ الساحلي لمحافظة السويس.",
  },

  materials: {
    en: [
      "Acrylic and rubber sports track flooring (Acrylic & EPDM Track Flooring): flexible turquoise green coatings and surfacing that resist UV and wear, with running and cycling lane markings",
      "Natural turf and coastal planting (Salt-Tolerant Turf & Ornamental Plants): high density natural turf, flowering shade trees, ornamental shrubs and lavender that tolerate salinity and high heat",
      "Tensile membrane shades and pergolas (Tensile Membrane Structures): conical and sail shaped shades of PVC / PTFE membranes stretched over galvanized, electrostatically painted steel structures to create shaded seating areas",
      "Decorative light posts (Bollard & Pathway Lights): short and tall insulated (IP65) dark posts that resist coastal corrosion and light the walking paths at night",
      "Concrete kerbs and steel railings (Concrete Curbs & Steel Railings): kerbs separating the tracks from the green areas, and rust-treated steel fencing securing the edges of gardens and paths",
      "Automated irrigation network and underground control valves (Automated Irrigation Network): polyethylene pipes, pop-up sprinklers and in-ground valve boxes for efficient water use",
    ],
    ar: [
      "أرضيات أكريليكية ومطاطية للتراكات الرياضية (Acrylic & EPDM Track Flooring): طلاءات وتكسيات مرنة مقاومة للأشعة فوق البنفسجية والاحتكاك باللون الأخضر الفيروزي، مزودة بخطوط تحديد مسارات الجري والدرّاجات",
      "مسطحات نجيل طبيعي وزراعات ساحلية (Salt-Tolerant Turf & Ornamental Plants): نجيل طبيعي عالي الكثافة، وأشجار ظل مزهرة، وشجيرات زينة ونباتات اللافندر المقاومة للملوحة والحرارة العالية",
      "مظلات وبرجولات شد إنشائي (Tensile Membrane Structures): مظلات مخروطية وشراعية من أغشية (PVC / PTFE) مشدودة على هياكل معدنية مجلفنة ومدهونة إلكتروستاتيك لتوفير مناطق جلوس مظللة",
      "أعمدة إنارة ديكورية (Bollard & Pathway Lights): أعمدة إنارة قصيرة وطويلة معزولة (IP65) باللون الداكن ومقاومة للتآكل الساحلي لتأمين مسارات المشي ليلاً",
      "بردورات خرسانية وأسوار حماية معدنية (Concrete Curbs & Steel Railings): بردورات لفصل المسارات عن المسطحات الخضراء، وأسوار حديدية معالجة ضد الصدأ لتأمين حدود الحدائق والممرات",
      "شبكات ري حديثة ومحابس تحكم أرضية (Automated Irrigation Network): مواسير بولي إيثيلين، ورشاشات مخفية (Pop-up Sprinklers)، وصناديق محابس أرضية لتنظيم استهلاك المياه بكفاءة",
    ],
  },

  challenges: {
    en: [
      {
        title: "Coastal soil, high temperatures and salinity in Suez",
        challenge:
          "High salinity in the soil and irrigation water, with direct exposure to hot sun, threatened to dry out the green areas and corrode the metal elements.",
        solution:
          "Treating and replacing the planting soil with improved loam layers, choosing salt and heat tolerant turf and trees, and galvanizing all metal structures and light posts and coating them with protective electrostatic paint.",
      },
      {
        title:
          "Sports tracks crossing the irrigation, lighting and drainage networks",
        challenge:
          "The long winding running and cycling tracks between the residential buildings required preventing rain or irrigation water from pooling on the sports surfaces and protecting the lighting cables from damage.",
        solution:
          "Forming accurate cross and longitudinal falls in the asphalt and concrete layer under the track for self-drainage, and running the electrical and irrigation networks in insulated protective sleeves under the kerbs, away from the movement routes.",
      },
      {
        title:
          "Providing open shaded rest areas without blocking views from the homes",
        challenge:
          "Residents needed gathering and seating areas within the open spaces, while keeping a luxurious visual character and not obstructing the building facades.",
        solution:
          "Designing and installing raised tensile structures in flowing geometric shapes that follow the lines of the paths and provide wide shade and excellent natural ventilation.",
      },
    ],
    ar: [
      {
        title: "طبيعة التربة الساحلية وارتفاع درجات الحرارة والملوحة في السويس",
        challenge:
          "ارتفاع نسب الملوحة في التربة ومياه الري مع التعرض المباشر لأشعة الشمس الحارة، مما يهدد بجفاف المسطحات الخضراء وتآكل العناصر المعدنية.",
        solution:
          "إجراء معالجة وإحلال للتربة الزراعية بطبقات طميية محسنة، واختيار أنواع نجيل وأشجار مقاومة للملوحة والحرارة، مع جلفنة وطلاء كافة الهياكل المعدنية وأعمدة الإنارة بدهانات إلكتروستاتيك عازلة.",
      },
      {
        title: "تداخل مسارات التراكات الرياضية مع شبكات الري والإنارة والصرف",
        challenge:
          "طول امتداد مسارات الجري والدرّاجات المتعرجة بين العمارات السكنية، والحاجة لمنع تجمع مياه الأمطار أو مياه الري فوق الأرضيات الرياضية أو تلف كابلات الإنارة.",
        solution:
          "تنفيذ ميول عرضية وطولية دقيقة لطبقة الأسفلت والخرسانة أسفل التراك لتصريف المياه تلقائياً، وتمديد شبكات الكهرباء والري داخل جرابات حماية معزولة أسفل البردورات بعيداً عن مسارات الحركة.",
      },
      {
        title:
          "توفير مناطق تظليل واستراحة مفتوحة دون حجب الرؤية عن الوحدات السكنية",
        challenge:
          "الحاجة لإنشاء مناطق تجمع وجلوس تخدم سكان القرية وسط المساحات المفتوحة مع الحفاظ على الطابع البصري الفاخر وعدم إعاقة واجهات العمارات.",
        solution:
          "تصميم وتركيب مظلات الشد الإنشائي (Tensile Structures) بأشكال هندسية انسيابية مرتفعة تتناغم مع خطوط الممرات وتوفر ظلاً واسعاً وتهوية طبيعية ممتازة.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Grading and landscape infrastructure networks",
        points: [
          "Surveying the site and setting out the winding tracks and planting beds between the residential buildings.",
          "Laying the automatic irrigation networks, drainage lines and underground lighting cables, and installing the valve boxes.",
        ],
      },
      {
        title: "Phase 2: Civil works, sports tracks and pergolas",
        points: [
          "Fixing the concrete kerbs, casting the concrete layer for the tracks, applying the acrylic coats and marking the running and cycling lanes.",
          "Assembling and erecting the steel structures, tensile shade membranes and protective fencing.",
        ],
      },
      {
        title: "Phase 3: Planting, night lighting and handover",
        points: [
          "Spreading the improved planting soil, and planting the natural turf, trees and flowering shrubs.",
          "Installing the light posts along both sides of the track, fully testing the irrigation and lighting systems and handing over the project to the highest quality.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: التسوية وتأسيس شبكات البنية التحتية للاندسكيب",
        points: [
          "إجراء الرفع المساحي وتخطيط مسارات التراكات المتعرجة وأحواض الزراعة بين المباني السكنية.",
          "مد شبكات الري الأوتوماتيكية وخطوط الصرف وكابلات الإنارة الأرضية، وتركيب صناديق المحابس.",
        ],
      },
      {
        title: "المرحلة الثانية: الأعمال المدنية والتراكات الرياضية والبرجولات",
        points: [
          "تركيب البردورات الخرسانية، وصب الطبقة الخرسانية للتراكات، وتطبيق الطبقات الأكريليكية وتخطيط مسارات الجري والدرّاجات.",
          "تجميع وتركيب الهياكل المعدنية وأغشية المظلات الشراعية (Tensile Structures) وأسوار الحماية.",
        ],
      },
      {
        title: "المرحلة الثالثة: أعمال الزراعة والإنارة الليلية والتسليم",
        points: [
          "فرد التربة الزراعية المحسنة، وزراعة النجيل الطبيعي والأشجار والشجيرات المزهرة.",
          "تركيب أعمدة الإنارة على جانبي التراك، واختبار منظومة الري والإضاءة بالكامل، وتسليم المشروع بأعلى جودة.",
        ],
      },
    ],
  },

  // put the photos in public/projects/landscape-site-works-lagoon-village-suez/1.jpg … N.jpg
  images: galleryOf(slug, 6), // TODO: image count was not given, set the real number
};
