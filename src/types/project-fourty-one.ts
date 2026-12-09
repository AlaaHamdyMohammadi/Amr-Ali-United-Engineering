import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug =
  "electronic-components-manufacturing-building-helwan-equipment-giza";

export const electronicComponentsManufacturingBuildingHelwanEquipmentGiza: ProjectItem =
  {
    id: "project-41", // TODO: make sure this id is not already used
    slug,
    title: {
      en: "Electronic Components Manufacturing Building for Helwan Equipment Company - Giza Governorate",
      ar: "مبنى تصنيع المكونات الإلكترونية بشركة حلوان للمعدات بمحافظة الجيزة",
    },
    sector: SECTORS.commercial, // TODO: check the key for the commercial and administrative sector in shared.ts
    section: {
      en: "Shared Workspaces",
      ar: "بيئات عمل مشتركة",
    },
    location: LOCATIONS.giza, // same key as project 26, add to shared.ts if it does not exist
    year: both("2014"),
    status: STATUS.completed,
    client: {
      en: "Helwan Equipment Company / Electronic components manufacturing sector",
      ar: "شركة حلوان للمعدات / قطاع تصنيع المكونات الإلكترونية",
    },
    area: 1800, // TODO: the source says this figure can be adjusted to the plan, confirm it
    duration: { en: "8 months", ar: "8 أشهر" }, // TODO: the source says the duration can be adjusted to the actual

    description: {
      en: "A complete project to build, fit out and upgrade the electronic components manufacturing building of Helwan Equipment Company in Giza Governorate in 2014, from the structure, boundary walls, framing and scaffolding works through to final handover of the facades, entrances and interior spaces ready to operate. The work covered preparing the metal structure and the framing that carries the facades, erecting timber and metal scaffolding and securing the site, then cladding the facades, entrances and cornices in high-quality cladding panels in coordinated colors while keeping the protective wraps on until installation was complete, installing wide glazed facades and doors and metal frames with recessed and linear lighting, and fitting out the interior spaces with clean floors, walls and ceilings, along with landscaping the entrances, pavements and exterior areas around the building.",
      ar: "مشروع متكامل لإنشاء وتجهيز وتطوير مبنى تصنيع المكونات الإلكترونية بشركة حلوان للمعدات بمحافظة الجيزة عام 2014، بدءاً من أعمال الهيكل والأسوار والشاسيهات ونصب السقالات وحتى التسليم النهائي للواجهات والمداخل والمساحات الداخلية الجاهزة للتشغيل. اعتمد التنفيذ على تجهيز الهيكل المعدني والشاسيهات الحاملة للواجهات ونصب السقالات الخشبية والمعدنية وتأمين الموقع، ثم تجليد الواجهات والمداخل والكرانيش بألواح كلادينج عالية الجودة بألوان متناسقة مع الحفاظ على أغلفة الحماية حتى اكتمال التركيب، وتركيب واجهات وأبواب زجاجية واسعة وإطارات معدنية مع إضاءات غاطسة وخطية وتجهيز الفراغات الداخلية بأرضيات وحوائط وأسقف نظيفة، مع تنسيق المداخل والأرصفة والمساحات الخارجية المحيطة بالمبنى.",
    },

    materials: {
      en: [
        "Aluminium composite cladding panels: multi-color exterior cladding panels (grey, blue-grey and light beige/gold), some covered in green protective wraps during installation, used to clad the main and side facades, the columns and the projecting canopies",
        "Metal framing, sections and frames: metal structures, framing and cut sections to fix the cladding panels and form the openings, facades and entrances accurately and straight",
        "Tempered glass facades, doors and frames: large glazed facades and double glass doors with metal handles, in metal frames or with stone cladding on the columns, giving a clear view and natural light for the building",
        "Scaffolding, fences and site equipment: timber and metal scaffolding for work at height, brick and metal fences around the site, safety signage, and transport equipment with stored sand and building materials",
        "Interior finishes, lighting and flooring: smooth floors, walls and ceilings painted in light colors, with recessed spotlights and linear lighting units built into the ceiling and entrances",
        "Exterior landscaping materials and pavements: paved pavements and kerbs around the building, with planting areas, ornamental plants and gravel at the entrances and facades",
      ],
      ar: [
        "ألواح كلادينج ألومنيوم مركبة: ألواح تكسية خارجية بألوان متعددة (رمادي، أزرق رمادي، وبيج/ذهبي فاتح) بعضها مغطى بأغلفة حماية خضراء أثناء التركيب، استُخدمت لتجليد الواجهات الرئيسية والجانبية والأعمدة والأسقف البارزة",
        "شاسيهات وقطاعات معدنية وإطارات: هياكل وشاسيهات وتقطيعات معدنية لتثبيت ألواح الكلادينج وتشكيل الفتحات والواجهات والمداخل بدقة واستقامة",
        "واجهات وأبواب زجاجية سيكوريت وإطارات: واجهات زجاجية كبيرة وأبواب زجاجية مزدوجة بمقابض معدنية وإطارات معدنية أو كسوة حجرية للأعمدة لتوفير رؤية واضحة وإضاءة طبيعية للمبنى",
        "سقالات وأسوار ومعدات موقع: سقالات خشبية ومعدنية للعمل على الارتفاعات، وأسوار طوب ومعدن حول الموقع، ولوحات إرشادية للسلامة، ومعدات نقل وتشوينات رمال ومواد بناء",
        "تشطيبات داخلية وإضاءة وأرضيات: أرضيات ناعمة وحوائط وأسقف مدهونة بألوان فاتحة، وإضاءات سبوتات غاطسة ووحدات إضاءة خطية مدمجة في السقف والمداخل",
        "مواد تنسيق خارجي وأرصفة: أرصفة وبردورات مبلطة حول المبنى ومساحات تشجير ونباتات زينة وحصى عند المداخل والواجهات",
      ],
    },

    challenges: {
      en: [
        {
          title:
            "Carrying out wide facade and cladding works at several heights on an active site",
          challenge:
            "The large facade areas with their many levels and heights, together with neighboring buildings, vehicle movement, stockpiles and equipment on site, demanded accuracy in fixing and straightness and in protecting workers and passers-by.",
          solution:
            "Erecting tight scaffolding, preparing level metal framing, organizing movement and storage routes, and following safety guidelines while carrying out installations and tests, to deliver level, cohesive facades.",
        },
        {
          title:
            "Protecting cladding panels and glass and setting joints and architectural axes",
          challenge:
            "The many facade sizes, glazed openings, doors and columns required accuracy in setting the joints between panels, cutting the lighting and glass openings, and protecting surfaces from scratches and dust during execution.",
          solution:
            "Keeping the protective wraps on during installation and welding and then removing them carefully, setting straightness and angles, and cutting the spotlight, lighting and glass openings with great accuracy.",
        },
        {
          title:
            "Balancing the industrial and administrative character and organizing the entrances and exterior pavements",
          challenge:
            "The building had to combine the functional efficiency of electronic components manufacturing with a modern architectural look for the facades, entrances and surrounding pavements in Giza.",
          solution:
            "Using cladding coordinated with the glass and architectural lighting, and building the pavements, kerbs, planters and entrances to provide comfortable access and a complete look ready to operate.",
        },
      ],
      ar: [
        {
          title:
            "تنفيذ أعمال واجهات وتجليد واسعة على ارتفاعات متعددة في موقع نشط",
          challenge:
            "كبر مساحة الواجهات وتعدد مستوياتها وارتفاعاتها، مع وجود مباني مجاورة وحركة سيارات وتشوينات ومعدات في الموقع، يتطلب دقة في التثبيت والاستقامة وتأمين العاملين والمارة.",
          solution:
            "إقامة سقالات محكمة وتجهيز شاسيهات معدنية مستوية وتنظيم مسارات الحركة والتشوين، مع الالتزام بإرشادات السلامة وتنفيذ التركيبات والاختبارات وصولاً إلى واجهات مستوية ومتماسكة.",
        },
        {
          title:
            "حماية ألواح الكلادينج والزجاج وضبط الفواصل والمحاور المعمارية",
          challenge:
            "تعدد مقاسات الواجهات والفتحات الزجاجية والأبواب والأعمدة يتطلب دقة في ضبط الفواصل بين الألواح وتفريغ فتحات الإضاءة والزجاج وحماية الأسطح من الخدوش والأتربة أثناء التنفيذ.",
          solution:
            "الإبقاء على أغلفة الحماية خلال مراحل التركيب واللحام ثم إزالتها بعناية، وضبط الاستقامة والزوايا وتفريغ فتحات السبوتات والإضاءة والفتحات الزجاجية بدقة متناهية.",
        },
        {
          title:
            "مواءمة الطابع الصناعي والإداري وتنسيق المداخل والأرصفة الخارجية",
          challenge:
            "الحاجة لتقديم مبنى يجمع بين الكفاءة الوظيفية لتصنيع المكونات الإلكترونية والمظهر المعماري الحديث للواجهات والمداخل والأرصفة المحيطة في الجيزة.",
          solution:
            "توظيف تكسيات الكلادينج المتناسقة مع الزجاج والإضاءة المعمارية، وتنفيذ الأرصفة والبردورات وأحواض الزراعة والمداخل لتوفير وصول مريح ومظهر متكامل وجاهز للتشغيل.",
        },
      ],
    },

    phases: {
      en: [
        {
          title: "Phase 1: Site preparation, framing and erecting scaffolding",
          points: [
            "Securing the site perimeter, organizing storage and erecting scaffolding, and preparing the fixing points and runs.",
            "Installing the framing and metal structures that carry the facades and openings, and setting their straightness and axes.",
          ],
        },
        {
          title:
            "Phase 2: Cladding, installing glass and lighting, and interior finishing",
          points: [
            "Cutting and fixing the cladding panels to the facades, entrances and projecting canopies, and installing the glazed facades and doors.",
            "Completing the interior finishes for floors, walls and ceilings and installing the recessed and linear lighting units.",
          ],
        },
        {
          title: "Phase 3: Removing protection, landscaping and final handover",
          points: [
            "Removing the protective wraps, dismantling the scaffolding and cleaning the facades, glass and interior floors.",
            "Completing the pavements and kerbs and landscaping the exterior areas and entrances, and handing over the building ready to operate.",
          ],
        },
      ],
      ar: [
        {
          title: "المرحلة الأولى: تجهيز الموقع والشاسيهات ونصب السقالات",
          points: [
            "تأمين محيط الموقع وتنظيم التشوينات ونصب السقالات وتجهيز نقاط التثبيت والتمديدات.",
            "تركيب الشاسيهات والهياكل المعدنية الحاملة للواجهات والفتحات وضبط الاستقامة والمحاور.",
          ],
        },
        {
          title:
            "المرحلة الثانية: تجليد الكلادينج وتركيب الزجاج والإضاءة والتشطيب الداخلي",
          points: [
            "تقطيع وتثبيت ألواح الكلادينج على الواجهات والمداخل والأسقف البارزة وتركيب الواجهات والأبواب الزجاجية.",
            "استكمال التشطيبات الداخلية للأرضيات والحوائط والأسقف وتركيب وحدات الإضاءة الغاطسة والخطية.",
          ],
        },
        {
          title:
            "المرحلة الثالثة: إزالة الحماية وتنسيق الموقع والتسليم النهائي",
          points: [
            "إزالة أغلفة الحماية وفك السقالات وتنظيف الواجهات والزجاج والأرضيات الداخلية.",
            "استكمال الأرصفة والبردورات وتنسيق المساحات الخارجية والمداخل وتسليم المبنى جاهزاً للتشغيل.",
          ],
        },
      ],
    },

    // put the photos in public/projects/electronic-components-manufacturing-building-helwan-equipment-giza/1.jpg … N.jpg
    images: galleryOf(slug, 12), // TODO: image count was not given, set the real number
  };
