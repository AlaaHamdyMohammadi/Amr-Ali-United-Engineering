import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "dice-underwear-facade-interiors-heliopolis-cairo";

export const diceUnderwearFacadeInteriorsHeliopolisCairo: ProjectItem = {
  id: "project-37", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Facade Renovation and Interior Finishing for DICE Underwear Ready-Made Clothing Company - Heliopolis Branch, Cairo",
    ar: "تجديد وتجهيز واجهة وتشطيبات شركة دايس للملابس الجاهزة (DICE Underwear) فرع مصر الجديدة بمحافظة القاهرة",
  },
  sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
  section: {
    en: "Integrated Commercial Fit-out",
    ar: "تجهيزات تجارية متكاملة",
  },
  location: LOCATIONS.heliopolisCairo, // add to shared.ts if it does not exist
  year: both("2024"),
  status: STATUS.completed,
  client: {
    en: "DICE Ready-Made Clothing Company / Retail commercial sector",
    ar: "شركة دايس للملابس الجاهزة / قطاع التجزئة التجاري",
  },
  area: 140, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "1.5 months", ar: "شهر ونصف" }, // TODO: the source says the duration can be adjusted to the actual

  description: {
    en: "A complete project to renovate and upgrade the facade and fit-out of the DICE ready-made clothing company branch in Heliopolis, Cairo Governorate, in 2024, from refreshing the existing facade and renewing the cladding and main sign through to fitting out the interior space and the sales counter. The work covered removing the old sign and upgrading the facade with high-quality glossy black cladding panels and an upper projecting canopy fitted with recessed and overhead spotlights, fixing the illuminated raised letters (DICE UNDERWEAR) and the brand's signature color strip, installing a tempered glass frontage and doors, and building and fitting out the cashier counter in the brand's visual identity along with the wall display units, ceilings, lighting and A/C inside the showroom.",
    ar: "مشروع متكامل لتجديد وتطوير واجهة وتجهيزات فرع شركة دايس للملابس الجاهزة (DICE) في مصر الجديدة بمحافظة القاهرة عام 2024، بدءاً من تحديث الواجهة القائمة وتجديد الكلادينج واللافتة الرئيسية وحتى تجهيز الفراغ الداخلي وكاونتر المبيعات. اعتمد التنفيذ على إزالة اللافتة القديمة وتطوير الواجهة بألواح كلادينج سوداء لامعة عالية الجودة مع سقف بروز علوي مزود بكشافات إضاءة غاطسة وعلوية، وتثبيت الحروف البارزة المضيئة (DICE UNDERWEAR) وشريط الألوان المميز للعلامة التجارية، إلى جانب تركيب واجهة وأبواب زجاجية سيكوريت، وتنفيذ وتجهيز كاونتر الكاشير بالهوية البصرية للعلامة ووحدات العرض الجدارية والأسقف والإضاءة والتكييف داخل المعرض.",
  },

  materials: {
    en: [
      "Aluminium composite cladding panels: glossy black exterior cladding panels for the main facade, the side columns and the upper projecting canopy, giving a modern look consistent with the brand's identity",
      "Illuminated raised letters and color strip: raised letters (DICE), the wordmark and the brand's signature color strip, with internal LED lighting and high-precision concealed fixing",
      "Recessed lighting units and facade spotlights: spotlights built into the facade and entrance ceiling and directional overhead lights to bring out the showroom's visual identity by night and day",
      "Tempered glass frontage and doors: a full glass display frontage and clear double glass doors giving a clear view of the mannequins and products inside the showroom",
      "Timber and metal sales counter and fittings: a reception and cashier counter in black with the brand's raised logo panel, along with wall display units and shelves, porcelain flooring and illuminated ceilings",
      "Scaffolding, ladders, installation equipment and electrical runs: aluminium ladders, fixing equipment and insulated electrical runs for lighting, A/C and the entrance surveillance cameras",
    ],
    ar: [
      "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية باللون الأسود اللامع للواجهة الرئيسية والأعمدة الجانبية وسقف البروز العلوي، تمنح مظهراً عصرياً متناسقاً مع هوية العلامة التجارية",
      "حروف بارزة مضيئة وشريط الألوان: حروف بارزة (DICE) وكلمة وشريط الألوان المميز للعلامة، مزودة بإضاءة LED داخلية وتثبيت مخفي عالي الدقة",
      "وحدات إضاءة غاطسة وكشافات واجهة: كشافات سبوتات مدمجة في سقف الواجهة والمدخل وكشافات علوية موجهة لإبراز الهوية البصرية للمعرض ليلاً ونهاراً",
      "واجهات وأبواب زجاجية سيكوريت: واجهة عرض زجاجية كاملة وأبواب زجاجية مزدوجة شفافة تسمح برؤية واضحة للمانيكانات والمنتجات داخل المعرض",
      "تجهيزات وكاونتر مبيعات خشبي ومعدني: كاونتر استقبال وكاشير مصمم باللون الأسود ومزود بلوحة شعار العلامة التجارية البارزة، مع وحدات وأرفف عرض جدارية وأرضيات بورسلين وأسقف مضاءة",
      "سقالات وسلالم ومعدات تركيب وتمديدات كهربائية: سلالم ألومنيوم ومعدات تثبيت وتمديدات كهربائية معزولة للإضاءة والتكييف وكاميرات المراقبة بالمدخل",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Upgrading the facade of an existing branch in Heliopolis without disrupting operations",
        challenge:
          "The branch sits in an existing building with a tiled entrance surrounded by planters and neighboring shops, which demanded care in stripping out and upgrading without damaging the flooring or blocking visitors and passers-by.",
        solution:
          "Organizing the work area in the entrance passage using light, secured ladders and equipment, and preparing the letters, signage and cladding panels in advance to shorten on-site installation time, with lighting tests carried out in the evening.",
      },
      {
        title:
          "Integrating the spotlights and illuminated sign while keeping the runs tidy",
        challenge:
          "An outdoor A/C unit and earlier cables on the old facade meant the electrical routes had to be reorganized and the connections hidden behind the new cladding.",
        solution:
          "Laying insulated electrical routes behind the cladding panels and cutting the recessed spotlight openings accurately in the projecting canopy, then fixing the overhead lights and illuminated letters in a balanced layout that brings out the facade clearly.",
      },
      {
        title:
          "Achieving full visual harmony between the exterior facade and the interior fit-out",
        challenge:
          "The brand's visual identity had to be unified from outside to inside, including the glass display frontage, the cashier counter, the display units and the interior lighting.",
        solution:
          "Building a custom cashier counter carrying the raised DICE UNDERWEAR logo in the same colors and materials as the exterior facade, and coordinating the white interior lighting with the wall display units and mannequins behind the glass frontage.",
      },
    ],
    ar: [
      {
        title: "تحديث وتطوير واجهة فرع قائم في منطقة مصر الجديدة دون تعطيل التشغيل",
        challenge:
          "موقع الفرع في عقار قائم بمدخل مبلط تحيط به أحواض زراعة ومحلات مجاورة يتطلب دقة في تنفيذ أعمال الفك والتحديث دون إتلاف الأرضيات أو إعاقة حركة الزوار والمارة.",
        solution:
          "تنظيم منطقة العمل في ممر المدخل واستخدام سلالم ومعدات خفيفة مؤمنة، وتجهيز الحروف واللافتات وألواح الكلادينج مسبقاً لاختصار مدة التركيب الميداني وتنفيذ اختبارات الإضاءة في الفترة المسائية.",
      },
      {
        title: "دمج كشافات الإضاءة واللافتة المضيئة مع الحفاظ على نظافة التمديدات",
        challenge:
          "وجود وحدة تكييف خارجية وكابلات سابقة على الواجهة القديمة يتطلب إعادة تنظيم المسارات الكهربائية وإخفاء التوصيلات خلف الكلادينج الجديد.",
        solution:
          "تأسيس مسارات كهربائية معزولة خلف ألواح الكلادينج وتفريغ أماكن الكشافات الغاطسة بدقة في السقف البارز، وتثبيت الكشافات العلوية والحروف المضيئة بتوزيع متوازن يبرز الواجهة بوضوح تام.",
      },
      {
        title: "تحقيق التناغم البصري الكامل بين الواجهة الخارجية والتجهيزات الداخلية",
        challenge:
          "الحاجة لتوحيد الهوية البصرية للعلامة التجارية من الخارج إلى الداخل، بما يشمل واجهة العرض الزجاجية وكاونتر الكاشير ووحدات العرض والإضاءة الداخلية.",
        solution:
          "تنفيذ كاونتر كاشير مخصص يحمل شعار (DICE UNDERWEAR) البارز بنفس ألوان وخامات الواجهة الخارجية، وتنسيق الإضاءة الداخلية البيضاء مع وحدات العرض الجدارية والمانيكانات خلف الواجهة الزجاجية.",
      },
    ],
  },

  phases: {
    en: [
      {
        title: "Phase 1: Removing the old sign and preparing the facade and frame",
        points: [
          "Removing the old sign and elements from the facade, and checking the straightness of the metal frame and the fixing points.",
          "Preparing and assembling the raised letters and color strip, and running the electrical groundwork for the exterior lighting.",
        ],
      },
      {
        title: "Phase 2: Cladding, installing the illuminated sign and the glass",
        points: [
          "Fixing the black cladding panels to the facade, columns and projecting canopy, and installing the recessed and overhead spotlights.",
          "Installing the illuminated raised letters and the color strip, and setting the facade and the tempered glass doors.",
        ],
      },
      {
        title: "Phase 3: Interior finishing, installing the counter and handover",
        points: [
          "Supplying and fixing the cashier counter with the brand logo, and completing the display units and the interior lighting.",
          "Testing the lighting by night and day, cleaning the facade, entrance and glass, and handing over the branch ready to operate.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: فك اللافتة القديمة وتجهيز الواجهة والهيكل",
        points: [
          "إزالة اللافتة والعناصر القديمة من الواجهة ومراجعة استقامة الشاسيه المعدني ونقاط التثبيت.",
          "تجهيز وتجميع الحروف البارزة وشريط الألوان وتأسيس التمديدات الكهربائية للإضاءة الخارجية.",
        ],
      },
      {
        title: "المرحلة الثانية: تجليد الكلادينج وتركيب اللافتة المضيئة والزجاج",
        points: [
          "تثبيت ألواح الكلادينج السوداء على الواجهة والأعمدة وسقف البروز وتركيب الكشافات الغاطسة والعلوية.",
          "تركيب الحروف البارزة المضيئة وشريط الألوان وضبط الواجهة والأبواب الزجاجية السيكوريت.",
        ],
      },
      {
        title: "المرحلة الثالثة: التشطيبات الداخلية وتركيب الكاونتر والتسليم",
        points: [
          "توريد وتثبيت كاونتر الكاشير المزود بشعار العلامة التجارية واستكمال وحدات العرض والإضاءة الداخلية.",
          "اختبار الإضاءة ليلاً ونهاراً وتنظيف الواجهة والمدخل والزجاج وتسليم الفرع جاهزاً للتشغيل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/dice-underwear-facade-interiors-heliopolis-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 5), // TODO: image count was not given, set the real number
};