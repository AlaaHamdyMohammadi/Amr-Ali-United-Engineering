import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "residential-building-facades-maamoura-compound-alexandria";

export const residentialBuildingFacadesMaamouraAlexandria: ProjectItem = {
  id: "project-20", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Residential Building Facade Finishing - Maamoura Compound, Alexandria",
    ar: "تشطيب واجهات عمارة سكنية بكمباوند المعمورة - الإسكندرية",
  },
  sector: SECTORS.residential,
  section: {
    en: "Integrated Residential Finishing",
    ar: "تشطيبات سكنية متكاملة",
  },
  location: LOCATIONS.maamoura, // add to shared.ts if it does not exist
  year: both("2023"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 450, // building and facade surface area in square meters
  duration: { en: "3 months", ar: "3 أشهر" },

  description: {
    en: "A complete turnkey project to finish and modernize the facades of a new residential building in Maamoura Compound, Alexandria Governorate, in 2023, from the concrete frame and red brick stage to final handover with a luxurious contemporary architectural character. The scope included a modern facade system combining stone and wood-look cladding, glazed curtain walls and tempered glass balcony railings, along with the groundwork for exterior architectural lighting and the landscaping of green areas and paths around the building to withstand coastal weather.",
    ar: "مشروع متكامل لتشطيب وتحديث واجهات عمارة سكنية حديثة في كمباوند المعمورة بمحافظة الإسكندرية عام 2023، بنظام تسليم المفتاح، بدءاً من مرحلة الهيكل الخرساني والطوب الأحمر وحتى التسليم النهائي بطابع معماري عصري فاخر. تضمن نطاق الأعمال تنفيذ منظومة واجهات حديثة تجمع بين التكسيات الحجرية والخشبية، والواجهات الزجاجية (Curtain Wall)، ودرابزينات الشرفات المصنوعة من الزجاج السيكوريت، بالإضافة إلى تأسيس الإضاءة المعمارية الخارجية وتنسيق المسطحات الخضراء والممرات المحيطة بالمبنى لمقاومة الظروف المناخية الساحلية.",
  },

  materials: {
    en: [
      "Exterior cladding panels and wood alternative (Exterior WPC & ACP Cladding): panels treated against moisture, salt and sunlight, fixed on galvanized metal framing to bring out the architectural projections of the facade",
      "Reflective glazed facades (Curtain Wall & Double Glazing): double tempered glass insulating against heat, noise and sea winds, in tightly sealed dark aluminium sections",
      "Glass balcony railings (Tempered Glass Handrails): thick tempered glass panels with grade 316 stainless steel fixings that resist rust and coastal corrosion",
      "Weather and moisture resistant exterior paints (Weather-Shield Textured Coatings): flexible acrylic coatings that block salt and rain, in warm beige and grey shades",
      "Natural stone cladding and interlock tiles (Natural Stone & Interlock): natural stone at the ground floor entrance, and interlock paving for the front pavements and paths with natural turf and decorative white gravel",
      "Exterior architectural light fittings (IP65 Architectural Lighting): Up/Down wall lights and concealed LED linear strips under the cornices to highlight the facade details at night",
    ],
    ar: [
      "ألواح كلادينج وتكسيات بديل الخشب الخارجي (Exterior WPC & ACP Cladding): ألواح تكسية معالجة ضد الرطوبة والأملاح وأشعة الشمس، مثبتة على شاسيهات معدنية مجلفنة لإبراز البروزات المعمارية للواجهة",
      "واجهات زجاجية عاكسة (Curtain Wall & Double Glazing): زجاج سيكوريت مزدوج عازل للحرارة والصوت والرياح البحرية مع قطاعات ألومنيوم داكنة محكمة الغلق",
      "درابزين شرفات زجاجي (Tempered Glass Handrails): ألواح زجاج سيكوريت سميك مع إكسسوارات تثبيت ستانلس ستيل (316) مقاوم للصدأ والتآكل الساحلي",
      "دهانات واجهات خارجية مقاومة للعوامل الجوية والرطوبة (Weather-Shield Textured Coatings): طلاءات أكريليكية مرنة عازلة للأملاح والأمطار بدرجات البيج والرمادي الدافئ",
      "تكسيات حجر طبيعي وبلاطات إنترلوك (Natural Stone & Interlock): تجليد مدخل الدور الأرضي بالحجر الطبيعي، ورصف الأرصفة والممرات الأمامية ببلاطات الإنترلوك مع مسطحات نجيل طبيعي وحصى أبيض ديكوري",
      "وحدات إنارة معمارية خارجية (IP65 Architectural Lighting): كشافات جدارية ثنائية الاتجاه (Up/Down Lights) وشرائط إضاءة خطية مخفية (LED Linear Lights) أسفل الكرانيش لإبراز تفاصيل الواجهة ليلاً",
    ],
  },

  challenges: {
    en: [
      {
        title: "High coastal humidity and salt-laden winds in Alexandria",
        challenge:
          "The coastal location exposes the facades, metals and paints to high humidity and sea salt, threatening corrosion of the framing and peeling of the paint over time.",
        solution:
          "Using materials suited to marine environments: galvanizing all metal fixing frames, using rust-resistant stainless steel to fix the balcony glass, and applying moisture and salt resistant paints while insulating the base of the facade.",
      },
      {
        title:
          "Combining glass, wood alternative, stone and paint in balanced facades",
        challenge:
          "The building was received as red brick and concrete, and needed a modern facade combining several materials without irregular joints or rainwater leaks where they meet.",
        solution:
          "Preparing accurate shop drawings to define the projection levels and laser-align the metal framing, and sealing all joints between the curtain wall and the wood and stone cladding with weather-resistant polyurethane (PU) sealant.",
      },
      {
        title:
          "Safe scaffolding and work at height while keeping the compound site clean",
        challenge:
          "Plastering, heavy glass installation and cladding at several heights inside a residential compound came with strict requirements for safety, cleanliness and material storage.",
        solution:
          "Erecting fully secured metal scaffolding, requiring personal protective equipment (PPE) for workers, organizing material storage areas and removing waste daily to keep the surrounding roads clear.",
      },
    ],
    ar: [
      {
        title:
          "الرطوبة الساحلية العالية والرياح المحملة بالأملاح في الإسكندرية",
        challenge:
          "موقع المبنى الساحلي يعرض الواجهات الخارجية والمعادن والدهانات لتأثير الرطوبة العالية والأملاح البحرية، مما يهدد بتآكل الشاسيهات وتقشير الدهانات بمرور الوقت.",
        solution:
          "اعتماد خامات مخصصة للبيئات البحرية، شملت جلفنة كافة شاسيهات التثبيت المعدنية، واستخدام ستانلس ستيل مقاوم للصدأ في تثبيت زجاج الشرفات، وتطبيق دهانات عازلة للرطوبة والأملاح مع عزل القواعد السفلية للواجهة.",
      },
      {
        title:
          "دمج الخامات المتنوعة (الزجاج وبديل الخشب والحجر والدهانات) بواجهات متزنة",
        challenge:
          "استلام المبنى على الطوب الأحمر والخرسانة، والحاجة لتنفيذ واجهة عصرية تجمع بين عدة خامات مختلفة دون حدوث فواصل غير منتظمة أو تسريب لمياه الأمطار بين نقاط الالتقاء.",
        solution:
          "إعداد مخططات تنفيذية دقيقة (Shop Drawings) لتحديد مناسيب البروزات وتثبيت الشاسيهات المعدنية بالليزر، مع عزل كافة الفواصل بين الواجهة الزجاجية (Curtain Wall) والتكسيات الخشبية والحجرية بسيليكون بولي يوريثان (PU) مقاوم للعوامل الجوية.",
      },
      {
        title:
          "تأمين السقالات وأعمال التركيبات المرتفعة مع الحفاظ على نظافة الموقع بالكمباوند",
        challenge:
          "تنفيذ أعمال المحارة والتركيبات الزجاجية الثقيلة والتكسيات على ارتفاعات متعددة داخل كمباوند سكني يفرض اشتراطات صارمة للسلامة والنظافة وتنظيم التشوينات.",
        solution:
          "تركيب سقالات معدنية مؤمنة بالكامل مع الالتزام بمعدات الحماية الشخصية (PPE) للعمالة، وتنظيم مناطق تشوين الخامات وتفريغ المخلفات يومياً للحفاظ على انسيابية الطرق المحيطة بالمبنى.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Base plastering, insulation and framing",
        points: [
          "Taking over the structural frame and applying exterior plaster with guide dots and screed rails to true up the facades and corners.",
          "Fixing the galvanized metal framing for the facade cladding, and laying the electrical routes for the exterior architectural lighting.",
        ],
      },
      {
        title: "Phase 2: Cladding, glazed facades and paints",
        points: [
          "Installing the wood alternative panels, cladding the ground floor entrance in natural stone and applying the weather-resistant facade paints.",
          "Installing the main curtain wall, the aluminium windows and the tempered glass balcony railings.",
        ],
      },
      {
        title: "Phase 3: Landscaping, night lighting and handover",
        points: [
          "Paving the front pavements with interlock tiles, and landscaping the planters with natural turf, white gravel and plants.",
          "Fitting and testing the wall and concealed linear lights, carrying out the final inspection of all joints and insulation and handing over the complete facades.",
        ],
      },
    ],
    ar: [
      {
        title:
          "المرحلة الأولى: أعمال المحارة التأسيسية والعزل وتثبيت الشاسيهات",
        points: [
          "استلام الهيكل الإنشائي، وتنفيذ بياض المحارة الخارجي بالبؤج والأوتار لضبط استواء الواجهات والزوايا.",
          "تثبيت الشاسيهات المعدنية المجلفنة لتكسيات الواجهة، وتأسيس مسارات الكهرباء الخاصة بالإنارة المعمارية الخارجية.",
        ],
      },
      {
        title: "المرحلة الثانية: تركيب التكسيات والواجهات الزجاجية والدهانات",
        points: [
          "تركيب ألواح بديل الخشب، وتجليد مدخل الدور الأرضي بالحجر الطبيعي، وتطبيق دهانات الواجهات المقاومة للعوامل الجوية.",
          "تركيب الواجهة الزجاجية الرئيسية (Curtain Wall) ونوافذ الألوميتال ودرابزينات الزجاج السيكوريت للشرفات.",
        ],
      },
      {
        title: "المرحلة الثالثة: أعمال اللاندسكيب والإنارة الليلية والتسليم",
        points: [
          "رصف الأرصفة الأمامية بالإنترلوك، وتنسيق أحواض الزراعة بالنجيل الطبيعي والحصى الأبيض والنباتات.",
          "تركيب وتجريب وحدات الإضاءة الجدارية والخطية المخفية، وإجراء الفحص النهائي لكافة الفواصل والعوازل وتسليم الواجهة بالكامل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/residential-building-facades-maamoura-compound-alexandria/1.jpg … N.jpg
  images: galleryOf(slug, 6), // TODO: image count was not given, set the real number
};
