import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "medical-research-complex-nozha-city-center-new-cairo";

export const medicalResearchComplexNozhaCityCenterNewCairo: ProjectItem = {
  id: "project-27", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Construction and Finishing of the Medical Research Complex (Nozha City Center) - New Cairo",
    ar: "إنشاء وتشطيب مجمع البحوث الطبية (Nozha City Center) بالقاهرة الجديدة",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Offices and Administrative Headquarters",
    ar: "مكاتب ومقرات ادارية",
  },
  location: LOCATIONS.newCairo, // add to shared.ts if it does not exist
  year: both("2019"),
  status: STATUS.completed,
  client: {
    en: "Private sector / Investment entity",
    ar: "قطاع خاص / جهة استثمارية",
  },
  area: 2400, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "12 months", ar: "12 شهر" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to build and finish the multi-floor Medical Research and Services Complex (Nozha City Center) in New Cairo in 2019, from the structural concrete frame and red brick masonry stage through to final handover with contemporary architectural facades and landscaped general site works. The work covered erecting a reinforced concrete frame of columns, beams and slabs over wide areas and an open internal atrium, building the red brick masonry and preparing the openings, light wells, ramps and entrances. It then moved to the luxury exterior finishing: cladding the facades with two-tone grey cladding panels, installing reflective glazed facades, aluminium sections and glass doors, paving the surrounding courtyards with porcelain and interlock tiles, and building planters and architectural night lighting.",
    ar: "مشروع متكامل لإنشاء وتشطيب مجمع البحوث الطبية والخدمات (Nozha City Center) متعدد الأدوار بالقاهرة الجديدة عام 2019، بدءاً من مرحلة الهيكل الإنشائي الخرساني وأعمال المباني على الطوب الأحمر وحتى التسليم النهائي بواجهات معمارية عصرية وتنسيق الموقع العام. اعتمد التنفيذ على تشييد هيكل خرساني مسلح من أعمدة وكمرات وبلاطات تغطي مساحات واسعة وبهو داخلي مفتوح، وتنفيذ أعمال المباني بالطوب الأحمر وتجهيز الفتحات والمناور والرامبات والمداخل، ثم الانتقال إلى مرحلة التشطيب الخارجي الفاخر بتجليد الواجهات بألواح الكلادينج الرمادية ثنائية الدرجة وتركيب الواجهات الزجاجية العاكسة وقطاعات الألوميتال والأبواب الزجاجية، إلى جانب رصف الساحات المحيطة ببلاطات البورسلين والإنترلوك وتنفيذ أحواض الزراعة والإضاءة الليلية المعمارية.",
  },

  materials: {
    en: [
      "Reinforced concrete and reinforcing steel: columns, beams, slabs and concrete stairs designed to carry the loads of multi-floor service and medical buildings, in full compliance with the structural specifications",
      "Red brick and cement mortar: building the external walls, internal partitions and roof parapets, and forming the long facade openings with high engineering accuracy",
      "Aluminium composite cladding panels: exterior cladding in light grey for the horizontal cornices and dark grey for the columns and entrances, fixed on galvanized metal framing for durability and weather resistance",
      "Reflective glazed facades and aluminium sections: blue reflective double tempered glass insulating against heat and noise, with dark aluminium sections and glass doors for the entrances, shops and ground floor units",
      "Galvanized sheet steel doors for service and transformer rooms: metal doors for the electrical, transformer and utility rooms, fitted with ventilation openings and treated against rust",
      "Exterior porcelain, interlock tiles and linear lighting: paving the courtyards, pavements and ramps with slip and wear resistant tiles, with marble planters, ornamental plants and recessed linear lights on the walls and entrances",
    ],
    ar: [
      "خرسانة مسلحة وحديد تسليح: أعمدة وكمرات وبلاطات وسلالم خرسانية مصممة لتحمل أحمال المباني الخدمية والطبية متعددة الأدوار مع الالتزام الكامل بالمواصفات الإنشائية",
      "طوب أحمر ومونة أسمنتية: بناء الحوائط الخارجية والقواطيع الداخلية وأسوار السطح وتشكيل الفتحات الطولية للواجهات بدقة هندسية عالية",
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللونين الرمادي الفاتح للكرانيش الأفقية والرمادي الداكن للأعمدة والمداخل، مثبتة على شاسيهات معدنية مجلفنة لضمان المتانة ومقاومة العوامل الجوية",
      "واجهات زجاجية عاكسة وقطاعات ألوميتال: زجاج سيكوريت أزرق عاكس ومزدوج عازل للحرارة والضوضاء، مع قطاعات ألوميتال داكنة وأبواب زجاجية للمداخل والمحلات والوحدات الأرضية",
      "أبواب صاج مجلفن لغرف الخدمات والمحولات: أبواب معدنية مخصصة لغرف الكهرباء والمحولات والمرافق الخدمية مزودة بفتحات تهوية ومعالجة ضد الصدأ",
      "بلاطات بورسلين خارجي وإنترلوك وإضاءة خطية: تبليط الساحات والأرصفة والمنحدرات ببلاطات مقاومة للانزلاق والاحتكاك، مع أحواض زراعة رخامية ونباتات زينة ووحدات إضاءة خطية غاطسة بالأسوار والمداخل",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Full transformation from structural frame and red brick to modern multi-material facades",
        challenge:
          "The building has several wings (U shape) and many concrete projections and long openings, which demands high accuracy in fixing the cladding framing and matching the glazed facade dimensions, with no straightness differences or rainwater leaks.",
        solution:
          "Carrying out a laser survey of all facades after the masonry was complete, fixing precisely leveled galvanized metal framing to receive the cladding panels, and sealing all joints and meeting points between glass and cladding with weather-resistant polyurethane sealant.",
      },
      {
        title:
          "Exterior finishing in the inner courtyard and on the facades at several heights at the same time",
        challenge:
          "Installing cladding and heavy glass in the inner courtyard and on the outer facades at once, with materials and equipment stored in the courtyard, called for strict safety and organization measures.",
        solution:
          "Erecting fully secured metal scaffolding with protective netting and timber walkway boards, requiring technicians to use personal protective equipment (PPE), and dividing the courtyard into organized storage zones away from the movement routes.",
      },
      {
        title:
          "Securing the service entrances, ramps and electrical facilities and integrating them with the general site",
        challenge:
          "A main electrical transformer room, lower entrances and traffic ramps around the building needed to be integrated visually and functionally with the surrounding courtyards without affecting the complex's main facade.",
        solution:
          "Separating the service entrance and transformer room with secured metal walls and gates marked by signage, and building traffic ramps and stairs clad in anti-slip tiles with concealed linear lighting and neat planters that give the building a complete contemporary look.",
      },
    ],
    ar: [
      {
        title:
          "التحول الكامل من الهيكل الإنشائي والطوب الأحمر إلى واجهات حديثة متعددة الخامات",
        challenge:
          "طبيعة المبنى متعدد الأجنحة (حرف U) وتعدد البروزات الخرسانية والفتحات الطولية يتطلب دقة عالية في تثبيت شاسيهات الكلادينج ومطابقة مقاسات الواجهات الزجاجية دون وجود فروق في الاستقامة أو تسرب لمياه الأمطار.",
        solution:
          "إجراء رفع مساحي بالليزر لكامل الواجهات بعد إتمام أعمال المباني، وتثبيت شاسيهات معدنية مجلفنة موزونة بدقة لاستقبال ألواح الكلادينج، مع عزل جميع الفواصل ونقاط الالتقاء بين الزجاج والكلادينج بسيليكون بولي يوريثان مقاوم للعوامل الجوية.",
      },
      {
        title:
          "تزامن أعمال التشطيب الخارجي في الفناء الداخلي والواجهات على ارتفاعات متعددة",
        challenge:
          "تنفيذ تركيبات الكلادينج والزجاج الثقيل في الفناء الداخلي والواجهات الخارجية في وقت واحد مع تشوين الخامات والمعدات داخل الساحة، مما استدعى إجراءات سلامة وتنظيم صارمة.",
        solution:
          "نصب سقالات معدنية مؤمنة بالكامل مزودة بشبك حماية وألواح مشي خشبية، وإلزام الفنيين بمعدات الحماية الشخصية (PPE)، وتقسيم الساحة إلى مناطق تشوين منظمة بعيداً عن مسارات الحركة.",
      },
      {
        title:
          "تأمين المداخل الخدمية والمنحدرات ومرافق الكهرباء وتكاملها مع الموقع العام",
        challenge:
          "وجود غرفة محولات كهرباء رئيسية ومداخل سفلية ومنحدرات حركة حول المبنى، والحاجة لدمجها بصرياً ووظيفياً مع الساحات المحيطة دون التأثير على الواجهة الرئيسية للمجمع.",
        solution:
          "فصل المدخل الخدمي وغرفة المحولات بأسوار وبوابات معدنية مؤمنة ومحددة بلوحات إرشادية، وتنفيذ منحدرات حركة وسلالم مكسوة بالبلاطات المانعة للانزلاق مع إضاءة خطية مخفية وأحواض زراعة منسقة تمنح المبنى مظهراً عصرياً متكاملاً.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Concrete frame and masonry works",
        points: [
          "Building the foundations, columns, beams and concrete roofs for all wings of the building, together with the stairs and entrances.",
          "Building the external and internal walls in red brick and preparing the facade, roof and service room openings.",
        ],
      },
      {
        title: "Phase 2: Framing, facade cladding and glazing",
        points: [
          "Installing the metal framing and cladding the exterior facades and inner courtyard with light and dark grey cladding panels.",
          "Installing the glazed facades, aluminium sections and glass doors for the ground floor and the repeated floors.",
        ],
      },
      {
        title: "Phase 3: General site works, utilities and handover",
        points: [
          "Finishing the surrounding courtyards, pavements and ramps with exterior tiles and interlock, and preparing the service and transformer rooms.",
          "Building the planters and arranging the exterior architectural lighting, then carrying out the final inspection and handing over the complete complex.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تنفيذ الهيكل الخرساني وأعمال المباني",
        points: [
          "تنفيذ الأساسات والأعمدة والكمرات والأسقف الخرسانية لكافة أجنحة المبنى والسلالم والمداخل.",
          "بناء الحوائط الخارجية والداخلية بالطوب الأحمر وتجهيز فتحات الواجهات والأسطح وغرف الخدمات.",
        ],
      },
      {
        title: "المرحلة الثانية: تركيب الشاسيهات وتجليد الواجهات والزجاج",
        points: [
          "تركيب الشاسيهات المعدنية وتجليد الواجهات الخارجية والفناء الداخلي بألواح الكلادينج الرمادية الفاتحة والداكنة.",
          "تركيب الواجهات الزجاجية وقطاعات الألوميتال والأبواب الزجاجية للدور الأرضي والأدوار المتكررة.",
        ],
      },
      {
        title: "المرحلة الثالثة: أعمال الموقع العام والمرافق والتسليم",
        points: [
          "تشطيب الساحات المحيطة والأرصفة والمنحدرات بالبلاطات الخارجية والإنترلوك، وتجهيز غرف الخدمات والمحولات.",
          "تنفيذ أحواض الزراعة وتوزيع الإضاءة المعمارية الخارجية، وإجراء الفحص النهائي وتسليم المجمع بالكامل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/medical-research-complex-nozha-city-center-new-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 14), // TODO: image count was not given, set the real number
};
