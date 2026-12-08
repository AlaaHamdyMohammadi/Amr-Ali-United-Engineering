import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "health-units-complex-structure-giza";

export const healthUnitsComplexStructureGiza: ProjectItem = {
  id: "project-26", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Building Construction for a Health Units Complex - Giza Governorate",
    ar: "إنشاءات مباني لمجمع وحدات صحية بمحافظة الجيزة",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Offices and Administrative Headquarters",
    ar: "مكاتب ومقرات ادارية",
  },
  location: LOCATIONS.giza, // add to shared.ts if it does not exist
  year: both("2019"),
  status: STATUS.completed,
  client: {
    en: "Property owner / Private sector",
    ar: "جهة مالكة / قطاع خاص",
  },
  area: 1200, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "8 months", ar: "8 أشهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to build a multi-floor health units complex in Giza Governorate in 2019, from site preparation and foundations through to handing over the building at red brick stage. The work relied on a reinforced concrete frame of columns, beams and slabs covering open spaces and wide circulation corridors, along with concrete stairs and interior and exterior red brick masonry, forming the door, window, balcony and architectural arch openings and preparing the roofs and rooftop service rooms, so the units are ready to receive the specialist groundwork and finishes that health facilities require.",
    ar: "مشروع متكامل لإنشاء مجمع وحدات صحية متعدد الأدوار بمحافظة الجيزة عام 2019، بدءاً من تجهيز الموقع وتنفيذ الأساسات وحتى تسليم المبنى على مرحلة الطوب الأحمر. اعتمد التنفيذ على هيكل خرساني مسلح من أعمدة وكمرات وبلاطات تغطي مساحات مفتوحة وممرات حركة واسعة، مع تنفيذ السلالم الخرسانية وأعمال المباني الداخلية والخارجية بالطوب الأحمر، وتشكيل فتحات الأبواب والنوافذ والبلكونات والأقواس المعمارية، وتجهيز الأسطح وغرف الخدمات العلوية، لتكون الوحدات جاهزة لاستقبال أعمال التأسيسات والتشطيبات التخصصية اللازمة للمنشآت الصحية.",
  },

  materials: {
    en: [
      "Reinforced concrete: columns, beams, slabs and stairs in reinforced concrete of strengths suited to the loads of multi-floor service buildings, with steel reinforcement to the approved structural drawings",
      "Reinforcing steel: high-strength steel bars and stirrups fixed accurately inside the formwork, with starter bars left for columns and future elements",
      "Timber and metal formwork and scaffolding: molds and shuttering for casting columns, roofs and beams, with metal scaffolding to secure work at height",
      "Solid and hollow red brick: red brick for the external walls, internal partitions, roof parapets and balcony balustrades, using hollow brick where lighter weight is needed",
      "Cement mortar and basic building materials: cement, sand, gravel and masonry mortar in studied mix ratios to ensure the masonry bonds well and the concrete is uniform",
      "Conduits and utility pipes: electrical conduits and utility pipes fixed inside the roofs and walls to prepare the building for the later groundwork",
    ],
    ar: [
      "خرسانة مسلحة: أعمدة وكمرات وبلاطات وسلالم من الخرسانة المسلحة بمقاومات مناسبة لأحمال المباني الخدمية متعددة الأدوار، مع تسليح حديدي وفق المخططات الإنشائية المعتمدة",
      "حديد تسليح: أسياخ حديد عالي المقاومة وكانات مثبتة بدقة داخل الشدات، مع ترك أسياخ انتظار للأعمدة والعناصر المستقبلية",
      "شدات خشبية ومعدنية وسقالات: قوالب وشدات لصب الأعمدة والأسقف والكمرات، مع سقالات معدنية لتأمين العمل على الارتفاعات",
      "طوب أحمر مصمت ومفرغ: طوب أحمر لبناء الحوائط الخارجية والقواطيع الداخلية وأسوار الأسطح وبرامق البلكونات، مع استخدام الطوب المفرغ في الأجزاء التي تتطلب خفة في الوزن",
      "مونة أسمنتية ومواد بناء أساسية: أسمنت ورمل وزلط ومونة بناء بنسب خلط مدروسة لضمان تماسك المباني وتجانس الخرسانات",
      "جرابات ومواسير التأسيسات: جرابات كهرباء ومواسير مرافق مثبتة داخل الأسقف والحوائط لتجهيز المبنى لأعمال التأسيسات اللاحقة",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Building a multi-floor concrete frame with open spaces and wide spans",
        challenge:
          "Health complexes need wide circulation corridors and flexible spaces, which called for large structural spans and precisely sized columns and beams while keeping the building structurally balanced.",
        solution:
          "Following the structural drawings fully, setting formwork and levels accurately before every pour, reinforcing columns and beams to code, and supervising the pouring and curing to ensure concrete quality.",
      },
      {
        title:
          "Accuracy of masonry, openings and curved architectural elements",
        challenge:
          "The design included openings of many sizes, arches on the facade and curved masonry in the balconies and parapets, all needing highly straight courses and accurate window and door levels.",
        solution:
          "Using string lines and spirit levels to build the walls, forming arches and curved masonry with guide templates, and fixing opening levels in advance to suit the later aluminium sections and doors.",
      },
      {
        title: "Site management, safety at height and storage of materials",
        challenge:
          "Works ran at the same time on several floors, with large quantities of brick and sand stored on site, while worker safety, smooth movement and the schedule all had to be maintained.",
        solution:
          "Dividing the site into organized storage and work zones, securing openings and roofs with scaffolding and barriers, requiring personal protective equipment (PPE) for workers, and distributing materials across floors gradually to avoid overloading the slabs.",
      },
    ],
    ar: [
      {
        title: "تنفيذ هيكل خرساني متعدد الأدوار بمساحات مفتوحة وبحور واسعة",
        challenge:
          "طبيعة المجمعات الصحية تتطلب ممرات حركة واسعة وفراغات مرنة، مما استلزم بحوراً إنشائية كبيرة وأعمدة وكمرات دقيقة الأبعاد مع الحفاظ على الاتزان الإنشائي للمبنى.",
        solution:
          "الالتزام الكامل بالمخططات الإنشائية، وضبط الشدات والمناسيب بدقة قبل كل صبة، وتنفيذ تسليح الأعمدة والكمرات وفق الأكواد، مع متابعة الصب والمعالجة لضمان جودة الخرسانة.",
      },
      {
        title: "دقة أعمال المباني والفتحات والعناصر المعمارية المنحنية",
        challenge:
          "تضمن التصميم فتحات متعددة الأحجام وأقواساً بالواجهة ومباني بشكل منحني في البلكونات والأسوار، وكلها تحتاج استقامة عالية في المداميك وضبطاً لمستويات الشبابيك والأبواب.",
        solution:
          "استخدام الخيوط الهندسية والميزان في بناء الحوائط، وتنفيذ الأقواس والمباني المنحنية بقوالب إرشادية، وتحديد مناسيب الفتحات مسبقاً بما يتوافق مع قطاعات الألوميتال والأبواب لاحقاً.",
      },
      {
        title: "إدارة الموقع وتأمين العمل على الارتفاعات وتشوين الخامات",
        challenge:
          "تنفيذ أعمال متزامنة على عدة أدوار مع تشوين كميات كبيرة من الطوب والرمل داخل الموقع، والحاجة إلى الحفاظ على سلامة العمالة وانسيابية الحركة والالتزام بالجدول الزمني.",
        solution:
          "تقسيم الموقع إلى مناطق تشوين وعمل منظمة، وتأمين الفتحات والأسطح بالسقالات والحواجز، وإلزام العمالة بمعدات الحماية الشخصية (PPE)، وتوزيع الخامات على الأدوار بالتدريج لتجنب تحميل البلاطات بأحمال زائدة.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Site preparation and foundations",
        points: [
          "Leveling the site and setting the levels and engineering dimensions accurately to the plan.",
          "Carrying out excavation, foundations and plain and reinforced concrete, and preparing the starter bars for the columns.",
        ],
      },
      {
        title: "Phase 2: Building the concrete frame",
        points: [
          "Installing formwork, reinforcing and pouring the columns, beams and slabs floor by floor.",
          "Building the concrete stairs, the roof slabs and the rooftop service rooms.",
        ],
      },
      {
        title: "Phase 3: Masonry, openings and handover",
        points: [
          "Building the external walls and internal partitions in red brick, and forming the door, window, arch and balcony openings and the roof parapets.",
          "Cleaning the site, checking straightness and levels, and handing over the building ready for the groundwork and finishing works.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الموقع والأساسات",
        points: [
          "تسوية الموقع وتحديد المناسيب والأبعاد الهندسية بدقة وفق المخطط.",
          "تنفيذ أعمال الحفر والأساسات والخرسانات العادية والمسلحة وتجهيز أسياخ الانتظار للأعمدة.",
        ],
      },
      {
        title: "المرحلة الثانية: تنفيذ الهيكل الخرساني",
        points: [
          "تركيب الشدات وتسليح وصب الأعمدة والكمرات والبلاطات دوراً بعد دور.",
          "تنفيذ السلالم الخرسانية وبلاطات الأسطح وغرف الخدمات العلوية.",
        ],
      },
      {
        title: "المرحلة الثالثة: أعمال المباني والفتحات والتسليم",
        points: [
          "بناء الحوائط الخارجية والقواطيع الداخلية بالطوب الأحمر وتشكيل فتحات الأبواب والنوافذ والأقواس والبلكونات وأسوار الأسطح.",
          "تنظيف الموقع ومراجعة الاستقامة والمناسيب، وتسليم المبنى جاهزاً لأعمال التأسيسات والتشطيبات.",
        ],
      },
    ],
  },

  // put the photos in public/projects/health-units-complex-structure-giza/1.jpg … N.jpg
  images: galleryOf(slug, 17), // TODO: image count was not given, set the real number
};
