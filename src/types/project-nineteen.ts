import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "super-lux-apartment-new-nozha-cairo";

export const superLuxApartmentNewNozhaCairo: ProjectItem = {
  id: "project-19", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Super Lux Apartment Finishing - New Nozha, Cairo",
    ar: "تشطيب شقة سكنية سوبر لوكس بالنزهة الجديدة - القاهرة",
  },
  sector: SECTORS.residential,
  section: {
    en: "Integrated Residential Finishing",
    ar: "تشطيبات سكنية متكاملة",
  },
  location: LOCATIONS.newNozha, // add to shared.ts if it does not exist
  year: both("2025"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 190,
  duration: { en: "3 months", ar: "3 أشهر" },

  description: {
    en: "A complete turnkey project to finish and fit out a 190 m² residential unit in the New Nozha district of Cairo Governorate in 2025, from receiving the unit at bare red brick stage to final handover at a super lux finishing level. The scope included the groundwork for all electromechanical networks, installation of a concealed ducted A/C system, and suspended gypsum board ceilings with concealed lighting and spotlights. It combined luxury porcelain floors in the reception with warm parquet in the rooms, along with decorative wood and marble alternative wall cladding and a full renovation of the balconies.",
    ar: "مشروع متكامل لتشطيب وتجهيز وحدة سكنية بمساحة 190 م² في حي النزهة الجديدة بمحافظة القاهرة عام 2025، بنظام تسليم المفتاح، بدءاً من استلام الوحدة على الطوب الأحمر وحتى التسليم النهائي بمستوى تشطيب سوبر لوكس. تضمن نطاق الأعمال تأسيس كافة الشبكات الكهروميكانيكية، وتركيب منظومة التكييف المركزي المخفي (Concealed)، وتنفيذ أسقف الجبسوم بورد المعلقة المزودة بالإضاءة المخفية والسبوتات، مع الدمج بين أرضيات البورسلين الفاخرة في الريسبشن وأرضيات الباركيه الدافئة في الغرف، بالإضافة إلى تنفيذ تجاليد بديل الخشب والرخام الديكورية وتجديد الشرفات الخارجية بالكامل.",
  },

  materials: {
    en: [
      "Porcelain and parquet flooring (HDF / Parquet): glossy warm beige porcelain tiles for the reception and corridors, with highly resistant wooden parquet in the main rooms for warmth and comfort",
      "Gypsum board suspended ceilings and decorative cladding (WPC & marble alternatives): dropped ceilings with concealed LED strips and spotlights, and wall cladding combining wood alternative and illuminated marble alternative",
      "Concealed A/C outlets and ducting (linear slot diffusers): hidden linear grilles blended smoothly into the gypsum ceilings for efficient air distribution",
      "Insulated black aluminium sections and modern wooden doors: dark black aluminium windows with double glazing against noise and dust, and contemporary interior doors in natural wood and white",
      "Exterior ceramic tiles and wrought iron for balconies (wrought iron & marble coping): weather-resistant balcony floors with a rust-proof coated wrought iron railing and marble coping",
    ],
    ar: [
      "أرضيات بورسلين وأخشاب باركيه (HDF / Parquet): بلاطات بورسلين لامعة باللون البيج الدافئ لمنطقة الاستقبال والممرات، مع أرضيات باركيه خشبية عالية المقاومة للغرف الرئيسية لمنح الدفء والرفاهية",
      "ألواح جبسوم بورد للأسقف المعلقة وتجاليد ديكورية (WPC & Marble Alternatives): أسقف ساقطة مزودة بشرائط إضاءة مخفية (LED) وسبوتات، وتجاليد حائطية تجمع بين بديل الخشب وبديل الرخام المضيء",
      "مخارج هواء وتمديدات التكييف الكونسيلد (Linear Slot Diffusers): جريلات طولية مخفية مدمجة بانسيابية داخل الأسقف الجبسية لتوزيع الهواء بكفاءة",
      "قطاعات ألوميتال سوداء عازلة وأبواب خشبية مودرن: نوافذ ألومنيوم باللون الأسود الداكن بزجاج مزدوج عازل للضوضاء والأتربة، وأبواب داخلية بتصميمات عصرية بلون الخشب الطبيعي والأبيض",
      "بلاطات سيراميك خارجية وحديد مشغول للشرفات (Wrought Iron & Marble Coping): أرضيات شرفات مقاومة للعوامل الجوية مع درابزين حديد مشغول مطلي بمواد مقاومة للصدأ وكوبستة رخامية",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Starting from red brick: all utilities and A/C routes from scratch",
        challenge:
          "The apartment was received as a structural frame and red brick with no plaster or services, which required careful planning of the electrical, plumbing and concealed A/C duct routes before closing the walls and ceilings.",
        solution:
          "Preparing complete shop drawings to coordinate the gypsum board levels with the concealed A/C grilles and light fittings, and setting a precise engineering datum for all rooms and corridors.",
      },
      {
        title:
          "A seamless transition between porcelain and parquet with no level difference",
        challenge:
          "Combining porcelain in the reception and corridors with parquet in the rooms required one precise finished floor level, to avoid any thresholds or lips at the room entrances.",
        solution:
          "Accurately calculating the thickness of mortar, adhesive and insulating underlay beneath each material, and fitting neat metal expansion joints under the doors to keep the surface fully level and protect the wood against expansion.",
      },
      {
        title: "Securing and waterproofing the curved balcony against weather",
        challenge:
          "The balcony wall was curved, the old railing was corroded, and the floor needed waterproofing to stop rain or washing water leaking onto the facade.",
        solution:
          "Applying full cementitious waterproofing to the balcony floor with studied slopes towards the drains, and making a wrought iron railing to match the curve, finished with rust-resistant electrostatic paint and polished marble coping.",
      },
    ],
    ar: [
      {
        title:
          "استلام الوحدة على الطوب الأحمر وتأسيس كافة المرافق ومسارات التكييف من الصفر",
        challenge:
          "استلام الشقة على الهيكل الإنشائي والطوب الأحمر بدون أي محارة أو تمديدات، مما استدعى تخطيطاً دقيقاً لمسارات الكهرباء والسباكة ومجاري التكييف المخفي قبل إغلاق الحوائط والأسقف.",
        solution:
          "إعداد مخططات تنفيذية متكاملة (Shop Drawings) لتنسيق مناسيب الجبسوم بورد مع جريلات التكييف الكونسيلد ووحدات الإضاءة، وضبط الشرب الهندسي لكافة الغرف والممرات بدقة متناهية.",
      },
      {
        title:
          "الانتقال السلس بين اختلاف خامات الأرضيات (البورسلين والباركيه) بدون فروق مناسيب",
        challenge:
          "الجمع بين بلاطات البورسلين في الريسبشن والممرات وألواح الباركيه في الغرف يتطلب توحيداً دقيقاً لمنسوب التشطيب النهائي لمنع أي عتبات أو بروز عند مداخل الغرف.",
        solution:
          "حساب سماكات المونة واللصق واللباد العازل بدقة تحت كل خامة، وتركيب فواصل تمدد معدنية أنيقة أسفل الأبواب لضمان استواء السطح بالكامل وحماية الأخشاب من التمدد.",
      },
      {
        title: "تأمين وعزل الشرفة ذات الانحناء المعماري ومقاومة العوامل الجوية",
        challenge:
          "وجود انحناء هندسي في سور البلكونة مع تآكل الدرابزين القديم والحاجة لتأمين العزل المائي للأرضية لمنع تسريب مياه الأمطار أو الغسيل إلى الواجهة.",
        solution:
          "تنفيذ عزل مائي أسمنتي متكامل لأرضية البلكونة بميول مدروسة نحو الصفايات، وتفصيل درابزين حديد مشغول مطابق لانحناء السور ومطلي بدهانات إلكتروستاتيك مقاومة للصدأ مع كوبستة رخامية مصقولة.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Electromechanical groundwork, plastering and waterproofing",
        points: [
          "Running the electrical, plumbing and concealed A/C duct routes from the red brick stage.",
          "Plastering with guide dots and screed rails to true up the walls, and waterproofing the bathrooms, kitchen and balconies.",
        ],
      },
      {
        title: "Phase 2: Suspended ceilings, flooring and openings",
        points: [
          "Installing the gypsum board framing and panels, and preparing the outlets for the A/C grilles, concealed lighting and spotlights.",
          "Laying porcelain in the reception and corridors and parquet in the rooms, and fixing the aluminium sections and wooden doors.",
        ],
      },
      {
        title: "Phase 3: Wall decor, final finishes and handover",
        points: [
          "Fitting the wood alternative and illuminated marble alternative cladding, and completing the putty coats and final super lux paints.",
          "Finishing the balcony and iron railing, running final tests on all systems and handing over the apartment ready to move in.",
        ],
      },
    ],
    ar: [
      {
        title:
          "المرحلة الأولى: التأسيسات الكهروميكانيكية وأعمال المحارة والعزل",
        points: [
          "مد مسارات الكهرباء والسباكة ودكتات التكييف الكونسيلد بدءاً من مرحلة الطوب الأحمر.",
          "تنفيذ أعمال بياض المحارة بالبؤج والأوتار لضبط استواء الحوائط، وتطبيق العزل المائي للحمامات والمطبخ والشرفات.",
        ],
      },
      {
        title: "المرحلة الثانية: الأسقف المعلقة وتركيب الأرضيات والفتحات",
        points: [
          "تركيب شاسيهات وألواح الجبسوم بورد وتجهيز مخارج جريلات التكييف والإضاءة المخفية والسبوتات.",
          "تركيب أرضيات البورسلين في الاستقبال والممرات وأرضيات الباركيه في الغرف، وتثبيت قطاعات الألوميتال والأبواب الخشبية.",
        ],
      },
      {
        title:
          "المرحلة الثالثة: الديكورات الجدارية والتشطيبات النهائية والتسليم",
        points: [
          "تركيب تجاليد بديل الخشب والرخام المضيئة، واستكمال طبقات المعجون والدهانات النهائية السوبر لوكس.",
          "إنهاء تشطيب الشرفة والدرابزين الحديدي، وإجراء الاختبارات النهائية لكافة الأنظمة وتسليم الشقة جاهزة للسكن.",
        ],
      },
    ],
  },

  // put the photos in public/projects/super-lux-apartment-new-nozha-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 12), // TODO: image count was not given, set the real number
};
