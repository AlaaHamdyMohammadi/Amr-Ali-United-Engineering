import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "alfarouqia-factory-warehouse-hangar-tenth-of-ramadan";

export const alfarouqiaFactoryWarehouseHangar: ProjectItem = {
  id: "project-48", // TODO: you wrote 48, confirm the id and make sure it is not already used
  slug,
//   typeKey: "buildings",
//   sectionKey: "factories",

  title: {
    en: "Al Farouqia Factory & Warehouse Hangar - 10th of Ramadan",
    ar: "هنجر مصنع ومستودع الفاروقية بالعاشر من رمضان",
  },
  sector: SECTORS.industrial,
  section: {
    en: "Factories",
    ar: "مصانع",
  },
  location: LOCATIONS.tenthOfRamadan, // add to shared.ts (see note below)
  year: both("2024"),
  status: STATUS.ongoing, // the source says "ongoing / partially completed"
  client: {
    en: "Al Farouqia Factory & Warehouse (Industrial Production & Storage)",
    ar: "مصنع ومستودع الفاروقية / قطاع الإنتاج والتخزين الصناعي",
  },
  area: 3500, // TODO: the source says this is an estimate, confirm it
  duration: { en: "10 months", ar: "10 أشهر" }, // TODO: the source says this is an estimate

  description: {
    en: "A project to build, fit out and develop the Al Farouqia factory and warehouse hangar in 10th of Ramadan City, Sharqia, in 2024, starting from the groundwork, boundary walls, masonry, fill and water-flooding of the floors, through to erecting the steel structure, roofing the hangar and completing the yards and concrete floors. Execution relied on leveling the ground, filling and flooding it with water, building the walls, boundary fences and openings, preparing the reinforcement and timber formwork and laying the service pipes, then erecting the hangar's metal frame and covering the roof and facades with durable metal sheets with a blue stripe, skylight openings, ventilation fans, drainage gutters, roller doors and side doors, along with large concrete floors, paths, entrances and concrete barriers around the open areas.",
    ar: "مشروع إنشاء وتجهيز وتطوير هنجر مصنع ومستودع الفاروقية بمدينة العاشر من رمضان بمحافظة الشرقية عام 2024، بدءاً من أعمال التأسيس والأسوار والبناء والردم والغمر المائي للأرضيات وحتى تركيب الهياكل الفولاذية وتغطية الهنجر واستكمال الساحات والأرضيات الخرسانية. اعتمد التنفيذ على تسوية الأرضيات والردم والغمر بالماء، وبناء الأسوار والحوائط والفتحات وتجهيز التسليح والشدات الخشبية وتمديد مواسير الخدمات، ثم إقامة الهيكل المعدني للهنجر وتغطية السقف والواجهات بألواح معدنية متينة مع شريط أزرق وفتحات إضاءة علوية ومراوح تهوية ومزاريب صرف وأبواب رول وأبواب جانبية، إلى جانب تنفيذ الأرضيات الخرسانية الواسعة والممرات والمداخل والصدادات الخرسانية حول المساحات المفتوحة.",
  },

  materials: {
    en: [
      "Reinforcement steel, concrete, blocks and timber formwork: starter bars and reinforcement bars for foundations, footings and walls, cement building blocks, formwork timber and props, and concrete for foundations, floors and concrete barriers",
      "Steel structure, cladding, ventilation and drainage: steel trusses, columns, purlins and bracing, metal sheet cladding for the roof and facades with a blue stripe, overhead skylights, turbine ventilation fans, and gutters and drainage pipes",
      "Roller doors, service doors and lighting: metal roller doors for entrances and loading, service doors with small canopies, and lighting units and electrical fittings inside and out",
      "Pipes, hoses and site equipment: service and drainage pipes, water hoses, tool boxes and tools, fire extinguishers, and reflective safety vests",
      "Fill, leveling and concrete floors: layers of fill, gravel, leveling and water-flooding for the floors, and smooth concrete pours with expansion joints inside the hangar and in the surrounding yards and paths",
    ],
    ar: [
      "حديد تسليح وخرسانة وبلوك وشدات خشبية: أشاير وأسياخ حديد التسليح للأساسات والقواعد والحوائط، وبلوكات بناء أسمنتية، وأخشاب شدات ودعامات، وخرسانة الأساسات والأرضيات والصدادات الخرسانية",
      "هياكل معدنية وألواح تغطية وتهوية وصرف: جمالونات وأعمدة ومراين وتدعيمات فولاذية، وألواح صاج/كلادينج معدنية للسقف والواجهات مع شريط أزرق، ومناور إضاءة علوية، ومراوح تهوية توربينية، ومزاريب ومواسير صرف",
      "أبواب رول وأبواب خدمات وإضاءات: أبواب رول معدنية للمداخل والتحميل، وأبواب خدمات بمظلات صغيرة، ووحدات إضاءة وتجهيزات كهربائية داخلية وخارجية",
      "مواسير وخراطيم ومعدات موقع: مواسير خدمة وصرف، وخراطيم مياه، وصناديق عدد وأدوات، وطفايات حريق، وسترات سلامة عاكسة",
      "ردم وتسوية وأرضيات خرسانية: طبقات ردم وبحص وتسوية وغمر مائي للأرضيات، وصبّات خرسانية ملساء بفواصل تمدد داخل الهنجر وفي الساحات والممرات المحيطة",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Working on an open industrial site in 10th of Ramadan with overhead lines and wide areas",
        challenge:
          "The wide open site is exposed to wind and sunlight, with overhead power lines and large areas for foundations, fill, the hangar and the yards, which calls for careful organization and constant protection of the work crews.",
        solution:
          "Splitting the work into stages and organizing the fill, flooding, groundwork and installation zones, while following safety procedures and controlling the axes and levels across the open areas.",
      },
      {
        title:
          "Combining structural works, foundations and pipes with erecting the hangar and its covering",
        challenge:
          "Reinforcement, block, formwork, pipe and fill works run at the same time as fixing the columns and trusses and covering the roof, facades and doors, which demands precise positioning and protection of the elements and the pipework.",
        solution:
          "Fixing the support points, pipes and connections to the specified levels, and carrying out the steel frame, covering and concrete floors in harmony to ensure stability and straightness.",
      },
      {
        title:
          "Securing ventilation, natural light and loading and operating movement for the factory and warehouse",
        challenge:
          "The industrial hangar and warehouse need air renewal and light, easy entry and exit for equipment and vehicles, and protected open edges around the yards.",
        solution:
          "Integrating overhead skylights, ventilation fans, roller doors, wide concrete paths and concrete barriers around the area to support operating and storage efficiency.",
      },
    ],
    ar: [
      {
        title:
          "العمل في موقع صناعي مفتوح بالعاشر من رمضان مع خطوط هوائية ومساحات واسعة",
        challenge:
          "اتساع الموقع المفتوح وتعرضه للرياح وأشعة الشمس، مع وجود خطوط هوائية علوية ومساحات كبيرة للأساسات والردم والهنجر والساحات، يتطلب تنظيماً دقيقاً وتأميناً مستمراً لفرق العمل.",
        solution:
          "تقسيم العمل إلى مراحل وتنظيم مناطق الردم والغمر والتأسيس والتركيبات مع الالتزام بإجراءات السلامة وضبط المحاور والمناسيب في المساحات المفتوحة.",
      },
      {
        title:
          "دمج الأعمال الإنشائية والأساسات والمواسير مع إقامة الهنجر والتغطية",
        challenge:
          "تزامن أعمال الحديد والبلوك والشدات والمواسير والردم مع تركيب الأعمدة والجمالونات وتغطية السقف والواجهات والأبواب يستلزم دقة في التموضع وحماية العناصر والتمديدات.",
        solution:
          "تثبيت نقاط الارتكاز والمواسير والوصلات وفق المناسيب المحددة، وتنفيذ تركيبات الهيكل المعدني والتغطية والأرضيات الخرسانية بانسجام لضمان الثبات والاستقامة.",
      },
      {
        title:
          "تأمين التهوية والإضاءة الطبيعية وحركة التحميل والتشغيل للمصنع والمستودع",
        challenge:
          "حاجة الهنجر الصناعي والمستودع لتجديد الهواء والإضاءة وتسهيل دخول وخروج المعدات والمركبات وتأمين الحواف المفتوحة حول الساحات.",
        solution:
          "دمج مناور الإضاءة العلوية ومراوح التهوية وأبواب الرول والممرات الخرسانية الواسعة والصدادات الخرسانية المحيطة بما يدعم كفاءة التشغيل والتخزين.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Site preparation, foundations, masonry, fill and flooding",
        points: [
          "Leveling the site, preparing the foundations, reinforcement, blocks and timber formwork, and laying the service pipes.",
          "Carrying out the fill and water-flooding works, reinforcing the floors and securing the work perimeter.",
        ],
      },
      {
        title:
          "Phase 2: Erecting the steel structure, covering the hangar and the concrete floors",
        points: [
          "Installing the columns, trusses and purlins and covering the roof and facades, fitting the skylights, ventilation fans, roller doors and gutters.",
          "Pouring and leveling the interior and exterior concrete floors and building the paths, entrances and barriers.",
        ],
      },
      {
        title: "Phase 3: Review, completing the fit-out and interim handover",
        points: [
          "Checking the straightness of the structure, the covering and doors, and the soundness of the drainage, ventilation and concrete floors.",
          "Removing equipment and debris, organizing the site and reviewing readiness for operation and storage.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: تجهيز الموقع، الأساسات، البناء، والردم والغمر",
        points: [
          "تسوية الموقع، وتجهيز الأساسات والحديد والبلوك والشدات الخشبية، وتمديد مواسير الخدمات.",
          "تنفيذ أعمال الردم والغمر المائي وتدعيم الأرضيات وتأمين محيط العمل.",
        ],
      },
      {
        title:
          "المرحلة الثانية: إقامة الهيكل المعدني، تغطية الهنجر، والأرضيات الخرسانية",
        points: [
          "تركيب الأعمدة والجمالونات والمراين وتغطية السقف والواجهات، وتركيب مناور الإضاءة ومراوح التهوية وأبواب الرول والمزاريب.",
          "صب وتسوية الأرضيات الخرسانية الداخلية والخارجية وتنفيذ الممرات والمداخل والصدادات.",
        ],
      },
      {
        title: "المرحلة الثالثة: المراجعة، استكمال التجهيزات، والتسليم المرحلي",
        points: [
          "فحص استقامة الهيكل والتغطية والأبواب وسلامة الصرف والتهوية والأرضيات الخرسانية.",
          "رفع المعدات والمخلفات وتنظيم الموقع ومراجعة الجاهزية للتشغيل والتخزين.",
        ],
      },
    ],
  },

  // put the photos in public/projects/alfarouqia-factory-warehouse-hangar-tenth-of-ramadan/1.jpg … N.jpg
  images: galleryOf(slug, 9), // TODO: image count was not given, set the real number
};
