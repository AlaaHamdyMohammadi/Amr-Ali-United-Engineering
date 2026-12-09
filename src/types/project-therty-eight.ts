import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "dice-underwear-facade-interiors-lagitta-street-alexandria";

export const diceUnderwearFacadeInteriorsLagittaStreetAlexandria: ProjectItem =
  {
    id: "project-38", // TODO: make sure this id is not already used
    slug,
    title: {
      en: "Facade Renovation and Interior Finishing for DICE Underwear Ready-Made Clothing Company - Al Lagitta Street Branch, Alexandria",
      ar: "تجديد وتجهيز واجهة وتشطيبات شركة دايس للملابس الجاهزة (DICE Underwear) فرع شارع اللاجتيه بمحافظة الإسكندرية",
    },
    sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
    section: {
      en: "Integrated Commercial Fit-out",
      ar: "تجهيزات تجارية متكاملة",
    },
    location: LOCATIONS.lagittaAlexandria, // add to shared.ts if it does not exist
    year: both("2022"),
    status: STATUS.completed,
    client: {
      en: "DICE Ready-Made Clothing Company / Retail commercial sector",
      ar: "شركة دايس للملابس الجاهزة / قطاع التجزئة التجاري",
    },
    area: 150, // TODO: the source says this figure can be adjusted to the plan, confirm it
    duration: { en: "1.5 months", ar: "شهر ونصف" }, // TODO: the source says the duration can be adjusted to the actual

    description: {
      en: "A complete project to deliver and renovate the facade and fit-out of the DICE ready-made clothing company branch on Al Lagitta Street in Alexandria Governorate in 2022, from preparing the facade and framing and erecting scaffolding through to final handover of the facade and interior space under a modern, coordinated commercial identity. The work covered cladding the facades, cornices and entrances in high-quality black cladding panels, fixing the illuminated raised letters (DICE UNDERWEAR) and the brand's signature color strip with recessed and overhead spotlights, preparing the glazed frontages and metal shutter doors, and building the cashier counter in the visual identity along with display units, flooring and lighting inside the branch, taking into account the heavy commercial traffic and Alexandria's coastal climate.",
      ar: "مشروع متكامل لتنفيذ وتجديد واجهة وتجهيزات فرع شركة دايس للملابس الجاهزة (DICE) في شارع اللاجتيه بمحافظة الإسكندرية عام 2022، بدءاً من تهيئة الواجهة والشاسيهات ونصب السقالات وحتى التسليم النهائي للواجهة والفراغ الداخلي بهوية تجارية عصرية ومتناسقة. اعتمد التنفيذ على تجليد الواجهات والكرانيش والمداخل بألواح الكلادينج الأسود عالية الجودة وتثبيت الحروف البارزة المضيئة (DICE UNDERWEAR) وشريط الألوان المميز للعلامة التجارية مع توزيع كشافات الإضاءة الغاطسة والعلوية، إلى جانب تجهيز الواجهات الزجاجية وأبواب الشتر المعدني، وتنفيذ كاونتر الكاشير بالهوية البصرية ووحدات العرض والأرضيات والإضاءة داخل الفرع مع مراعاة كثافة الحركة التجارية والمناخ الساحلي بالإسكندرية.",
    },

    materials: {
      en: [
        "Aluminium composite cladding panels: black exterior cladding panels for the facades, entrances and cornices, giving a modern look and resistance to weather and coastal humidity",
        "Illuminated raised letters and brand identity signage: raised letters (DICE), the wordmark and the brand's signature color strip, with clear LED lighting for the facade and entrance",
        "Recessed lighting units and exterior and interior spotlights: spotlights built into the facade and entrance ceiling and overhead lights to bring out the brand by night and day, with integrated interior lighting",
        "Tempered glass frontages and metal shutter doors: glass display frontages for mannequins and products, and metal shutter doors to protect and secure the showroom",
        "Cashier counter, fittings and interior finishes: a black sales counter carrying the DICE UNDERWEAR logo, wall display units and interior flooring finishes coordinated with the branch identity",
        "Metal scaffolding, installation equipment and electrical runs: metal scaffolding, fixing equipment, electrical runs and surveillance cameras to secure execution and operation",
      ],
      ar: [
        "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية سوداء للواجهات والمداخل والكرانيش تمنح مظهراً عصرياً ومقاومة للعوامل الجوية والرطوبة الساحلية",
        "حروف بارزة مضيئة ولافتات هوية العلامة التجارية: حروف بارزة (DICE) وكلمة وشريط الألوان المميز للعلامة التجارية بإضاءة LED واضحة للواجهة والمدخل",
        "وحدات إضاءة غاطسة وكشافات خارجية وداخلية: سبوتات مدمجة في سقف الواجهة والمدخل وكشافات علوية لإبراز العلامة التجارية ليلاً ونهاراً مع إضاءة داخلية متكاملة",
        "واجهات زجاجية سيكوريت وأبواب شتر معدني: واجهات عرض زجاجية للمانيكانات والمنتجات وأبواب شتر معدنية لحماية وتأمين المعرض",
        "تجهيزات وكاونتر كاشير وتشطيبات داخلية: كاونتر مبيعات باللون الأسود يحمل شعار (DICE UNDERWEAR) ووحدات عرض جدارية وأرضيات تشطيب داخلي متناسقة مع هوية الفرع",
        "سقالات معدنية ومعدات تركيب وتمديدات كهربائية: سقالات معدنية ومعدات تثبيت وتمديدات كهربائية وكاميرات مراقبة لتأمين التنفيذ والتشغيل",
      ],
    },

    challenges: {
      en: [
        {
          title: "Working on a busy commercial street in central Alexandria",
          challenge:
            "The branch's location on Al Lagitta Street, crowded with pedestrians, cars, adjoining shops and neighboring signs, demanded care in securing the work area and keeping the pavement and traffic flowing.",
          solution:
            "Erecting secured metal scaffolding right against the frontage, organizing the movement and storage routes, and carrying out installation and testing at suitable times to minimize obstruction and protect passers-by and workers.",
        },
        {
          title:
            "Integrating illuminated letters, spotlights, shutter and glass on facades of varied shapes",
          challenge:
            "The facades and openings vary in shape (wide facades, double facades and facades with a projecting canopy or corner), with metal shutters, glazed frontages and spotlights all requiring accurate control of straightness, fixing and connections.",
          solution:
            "Taking measurements and setting the axes and levels accurately before fixing, cutting the spotlight openings, running the cables and fixing the letters and color strip firmly, then testing the lighting and running the shutter and glass smoothly.",
        },
        {
          title:
            "Resisting coastal humidity and coordinating the facade with the interior fit-out",
          challenge:
            "Exterior materials and connections are affected by humidity and salinity in Alexandria, and the visual identity also had to be unified from the facade through to the cashier counter, display units and interior lighting.",
          solution:
            "Choosing weather-resistant materials and insulating the electrical connections well, and coordinating the design of the counter, panels and interior lighting with the branch facade to deliver a complete look ready to operate.",
        },
      ],
      ar: [
        {
          title: "العمل في شارع تجاري نشط ومزدحم بوسط الإسكندرية",
          challenge:
            "موقع الفرع في شارع اللاجتيه المزدحم بالمشاة والسيارات والمحلات التجارية المتلاصقة واللافتات المجاورة يستلزم دقة في تأمين منطقة العمل والحفاظ على انسيابية الرصيف وحركة المرور.",
          solution:
            "نصب سقالات معدنية ملاصقة ومؤمنة وتنظيم مسارات الحركة والتشوين، وتنفيذ التركيبات والاختبارات في أوقات مناسبة لتقليل الإعاقة وضمان سلامة المارة والعاملين.",
        },
        {
          title:
            "دمج الحروف المضيئة والسبوتات والشتر والزجاج على واجهات متعددة الأشكال",
          challenge:
            "تعدد أشكال الواجهات والفتحات (واجهات عريضة، واجهات مزدوجة، وواجهات ذات سقف بارز أو زاوية) مع وجود شتر معدني وواجهات زجاجية وكشافات يتطلب ضبطاً دقيقاً للاستقامة والتثبيت والتوصيلات.",
          solution:
            "أخذ المقاسات وضبط المحاور والمناسيب بدقة قبل التثبيت، وتفريغ فتحات الكشافات وتمرير الكابلات وتثبيت الحروف وشريط الألوان بإحكام واختبار الإضاءة وتشغيل الشتر والزجاج بسلاسة.",
        },
        {
          title: "مقاومة الرطوبة الساحلية وتنسيق الواجهة مع التجهيزات الداخلية",
          challenge:
            "تأثر الخامات والتوصيلات الخارجية بالرطوبة والملوحة في الإسكندرية إلى جانب ضرورة توحيد الهوية البصرية من الواجهة إلى كاونتر الكاشير ووحدات العرض والإضاءة الداخلية.",
          solution:
            "اختيار خامات مقاومة للعوامل الجوية وعزل التوصيلات الكهربائية جيداً، وتنسيق تصميم الكاونتر واللوحات والإضاءة الداخلية مع واجهة الفرع لتقديم مظهر متكامل وجاهز للتشغيل.",
        },
      ],
    },

    phases: {
      en: [
        {
          title:
            "Phase 1: Preparing the facade, erecting scaffolding and fabricating elements",
          points: [
            "Inspecting the existing facade, taking accurate measurements, erecting the metal scaffolding and preparing the fixing points and electrical runs.",
            "Fabricating and preparing the DICE letters, the color strip, the cladding panels, the cashier counter and the display elements.",
          ],
        },
        {
          title:
            "Phase 2: Cladding, installing signage and glass, and interior finishing",
          points: [
            "Fixing the black cladding panels and installing the raised letters, the color strip and the recessed and overhead spotlights, and setting the glass and shutter.",
            "Installing the cashier counter and the display units, and completing the lighting and interior finishes inside the branch.",
          ],
        },
        {
          title: "Phase 3: Testing, removing protection and final handover",
          points: [
            "Testing the lighting by night and day, and checking the straightness of the facade, letters, glass and interior fittings.",
            "Dismantling the scaffolding, removing the protective films, cleaning the site and handing over the branch ready to operate.",
          ],
        },
      ],
      ar: [
        {
          title: "المرحلة الأولى: تجهيز الواجهة ونصب السقالات وتصنيع العناصر",
          points: [
            "معاينة الواجهة القائمة وأخذ المقاسات الدقيقة ونصب السقالات المعدنية وتجهيز نقاط التثبيت والتمديدات الكهربائية.",
            "تصنيع وتجهيز حروف (DICE) وشريط الألوان وألواح الكلادينج وكاونتر الكاشير وعناصر العرض.",
          ],
        },
        {
          title:
            "المرحلة الثانية: تجليد الكلادينج وتركيب اللافتات والزجاج والتشطيب الداخلي",
          points: [
            "تثبيت ألواح الكلادينج السوداء وتركيب الحروف البارزة وشريط الألوان وكشافات الإضاءة الغاطسة والعلوية وضبط الزجاج والشتر.",
            "تركيب كاونتر الكاشير ووحدات العرض واستكمال الإضاءة والتشطيبات الداخلية داخل الفرع.",
          ],
        },
        {
          title: "المرحلة الثالثة: الاختبار وإزالة الحماية والتسليم النهائي",
          points: [
            "اختبار الإضاءة ليلاً ونهاراً ومراجعة استقامة الواجهة والحروف والزجاج والتجهيزات الداخلية.",
            "فك السقالات وإزالة طبقات الحماية وتنظيف الموقع وتسليم الفرع جاهزاً للتشغيل.",
          ],
        },
      ],
    },

    // put the photos in public/projects/dice-underwear-facade-interiors-lagitta-street-alexandria/1.jpg … N.jpg
    images: galleryOf(slug, 10), // TODO: image count was not given, set the real number
  };
