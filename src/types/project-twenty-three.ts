import type { ProjectItem } from "./projects";
import { LOCATIONS, SECTORS, STATUS, both, galleryOf } from "./shared";

const slug = "smart-lighting-control-apartment-mokattam-cairo";

export const smartLightingControlApartmentMokattamCairo: ProjectItem = {
  id: "project-23", // TODO: make sure this id is not already used
  slug,
  title: {
    en: "Smart Lighting Control System for a Residential Apartment - Mokattam, Cairo",
    ar: "إنشاء وتكامل نظام تحكم ذكي في الإضاءة لشقة سكنية بالمقطم",
  },
  sector: SECTORS.residential,
  section: {
    en: "Smart Home Systems Integration",
    ar: "تكامل أنظمة المنزل الذكي",
  },
  location: LOCATIONS.mokattam, // add to shared.ts if it does not exist
  year: both("2025"),
  status: STATUS.completed,
  client: { en: "Private client", ar: "عميل خاص" },
  area: 185, // TODO: the source says this figure can be adjusted to the plan, confirm it
  duration: { en: "2 months", ar: "شهران" },

  description: {
    en: "A complete project to design and deliver a Smart Lighting Control System for a modern residential unit in Mokattam, Cairo Governorate, in 2025. The scope was a precise engineering integration of home automation technology with modern interior design, installing smart touch wall control panels, magnetic track lights, and concealed linear lighting strips inside the ceilings and walls and beneath the skirting (Skirting LED). These were linked to central control units that allow dimming and programmed lighting scenes through smart apps and voice commands.",
    ar: "مشروع متكامل لتصميم وتنفيذ منظومة تحكم ذكي في الإضاءة (Smart Lighting Control System) لوحدة سكنية عصرية في المقطم بمحافظة القاهرة عام 2025، بنظام تسليم المفتاح. شمل نطاق الأعمال الدمج الهندسي الدقيق بين تقنيات أتمتة المنازل والتصميم الداخلي المودرن، حيث جرى تركيب لوحات تحكم جدارية ذكية تعمل باللمس، ومسارات إضاءة مغناطيسية (Magnetic Track Lights)، وشرائط إضاءة خطية مخفية داخل الأسقف والحوائط وأسفل الوزرات (Skirting LED)، مع ربطها بوحدات تحكم مركزية تتيح ضبط شدة الإضاءة (Dimming) وتفعيل مشاهد ضوئية مبرمجة (Lighting Scenes) عبر التطبيقات الذكية والأوامر الصوتية.",
  },

  materials: {
    en: [
      "Smart illuminated wall control panels (Smart Touch Wall Panels): smart switches with backlit frames built into the walls for direct control of zones and lighting scenes",
      "Magnetic track lights and directional spotlights (Magnetic Track Lighting Systems): black ceiling-mounted lighting tracks with movable LED fixtures and adjustable beam angles",
      "Concealed linear lighting profiles and strips (Linear LED Profiles): recessed aluminium channels inside the gypsum ceilings, wall recesses and at the base of the walls to give soft indirect light",
      "Smart dimmer modules and gateways (Smart Dimmer Modules & Gateways): central hub units supporting wireless protocols (Zigbee / Wi-Fi) to control brightness and color temperature",
      "Suspended ceilings and walls with decorative cement finishes (Microcement / Decorative Concrete Finish): smooth grey wall surfaces designed to spread the concealed lighting evenly",
      "Smart motorized blinds and built-in audio (Motorized Blinds & Ceiling Speakers): automatic roller blinds synced with the lighting scenes, and recessed ceiling speakers to complete the smart home experience",
    ],
    ar: [
      "لوحات تحكم جدارية ذكية مضيئة (Smart Touch Wall Panels): مفاتيح ذكية ذات إضاءة محيطية (Backlit Frames) مدمجة في الجدران للتحكم المباشر في المناطق والمشاهد الضوئية",
      "مسارات إضاءة مغناطيسية وكشافات موجهة (Magnetic Track Lighting Systems): قضبان إضاءة سوداء مثبتة بالسقف مزودة بكشافات LED قابلة للتحريك وتعديل زاوية السقوط",
      "بروفايلات وشرائط إضاءة خطية مخفية (Linear LED Profiles): قنوات ألومنيوم غاطسة داخل الأسقف الجبسية والتجاويف الجدارية وأسفل الحوائط عند مستوى الأرضية لإعطاء إضاءة غير مباشرة ناعمة",
      "وحدات تحكم ومشغلات تعتيم ذكية (Smart Dimmer Modules & Gateways): وحدات ربط مركزية تدعم بروتوكولات الاتصال اللاسلكي (Zigbee / Wi-Fi) للتحكم في شدة ودرجة حرارة اللون",
      "أسقف معلقة وحوائط بتشطيبات أسمنتية ديكورية (Microcement / Decorative Concrete Finish): أسطح حوائط رمادية ناعمة مصممة لتعزيز انعكاس وتوزيع الإضاءة المخفية بانسيابية",
      "محركات ستائر ذكية وأنظمة صوت مدمجة (Motorized Blinds & Ceiling Speakers): ستائر رول آلية متزامنة مع مشاهد الإضاءة، وسماعات سقفية غاطسة لتكتمل تجربة المنزل الذكي",
    ],
  },

  challenges: {
    en: [
      {
        title:
          "Integrating linear lighting profiles into walls, ceilings and skirting with no protrusion",
        challenge:
          "The aim was a minimalist design relying on concealed lighting running through the ceiling, wall recesses and the base of the walls in the corridors, with no visible wires or protruding edges.",
        solution:
          "Forming and preparing the aluminium LED channel routes during the plaster and gypsum board groundwork with millimeter precision, and recessing the drivers in a hidden, easily accessible maintenance panel.",
      },
      {
        title:
          "Distributing and hiding the electrical runs and control boards of the smart system",
        challenge:
          "Many independent lighting circuits (magnetic tracks, lower lighting, wall recesses and spotlights) each needed separate control lines and illuminated wall control panels.",
        solution:
          "Installing a smart distribution board (Smart DB) and running neutral wires and control lines to every light point, and calibrating the wall touch panels to ensure stable signal and fast response.",
      },
      {
        title: "Visual balance and avoiding glare on the smooth grey surfaces",
        challenge:
          "Finishing the walls in a modern cement-look grey can absorb light or reveal flatness flaws when linear light is cast parallel to the wall.",
        solution:
          "Truing up the walls with guide dots and screed rails to the highest accuracy, and choosing high-density strips in a warm color temperature (3000K Warm White) with diffusers to spread the light softly and evenly.",
      },
    ],
    ar: [
      {
        title:
          "دمج بروفايلات الإضاءة الخطية داخل الحوائط والأسقف والوزرات دون بروز",
        challenge:
          "الرغبة في تحقيق تصميم مينيمالي (Minimalist) يعتمد على إضاءة مخفية ممتدة في السقف وتجاويف الجدران وأسفل الحوائط بالممرات دون ظهور أي أسلاك أو حواف بارزة.",
        solution:
          "تفريغ وتجهيز مسارات مجاري الألومنيوم (LED Channels) أثناء مرحلة تأسيس المحارة والجبسوم بورد بدقة ملليمترية، مع تخبئة محولات الجهد (Drivers) في لوحة صيانة مخفية يسهل الوصول إليها.",
      },
      {
        title:
          "توزيع وإخفاء التمديدات الكهربائية ولوحات الربط الخاصة بالنظام الذكي",
        challenge:
          "تعدد دوائر الإضاءة المستقلة (مسارات مغناطيسية، وإضاءة سفلية، وتجاويف جدارية، وسبوتات) مع الحاجة لتغذيتها بخطوط تحكم مستقلة ولوحات تحكم جدارية مضيئة.",
        solution:
          "تأسيس لوحة توزيع ذكية (Smart DB) وتمديد أسلاك محايدة (Neutral Wires) وخطوط تحكم لكل نقطة إنارة، مع معايرة لوحات اللمس الجدارية لضمان استقرار الإشارة وسرعة الاستجابة.",
      },
      {
        title: "تحقيق التوازن البصري وتجنب التوهج على الأسطح الرمادية الناعمة",
        challenge:
          "تشطيب الحوائط باللون الرمادي ذي الطابع الأسمنتي الحديث قد يمتص الضوء أو يُظهر عيوب استواء الحوائط عند تسليط الإضاءة الخطية الموازية للجدار.",
        solution:
          "ضبط استواء الحوائط بالبؤج والأوتار بأعلى دقة، واختيار شرائط إضاءة بكثافة عالية ودرجة حرارة لونية دافئة (3000K Warm White) مع أغطية مشتتة للضوء (Diffusers) لتوزيع الإضاءة بنعومة وتناغم.",
      },
    ],
  },

  phases: {
    en: [
      {
        title:
          "Phase 1: Engineering drawings and smart infrastructure groundwork",
        points: [
          "Preparing the load distribution and lighting scene drawings (Shop Drawings), and defining the locations of the smart control panels and motorized blinds.",
          "Running the conduits, electrical cables and independent control lines, and preparing the places for the distribution boards and hidden drivers.",
        ],
      },
      {
        title:
          "Phase 2: Profiles, suspended ceilings and architectural finishes",
        points: [
          "Fixing the aluminium channels for concealed lighting in the gypsum ceilings, the wall recesses and beneath the corridors before the plaster and final paints.",
          "Carrying out the smooth grey wall finishes and the flooring, and setting the levels to receive the lighting units.",
        ],
      },
      {
        title: "Phase 3: Smart unit installation, programming and handover",
        points: [
          "Installing the magnetic tracks, LED strips, illuminated wall control panels and smart blind motors.",
          "Programming the lighting scenes (reception, relaxation, night lighting for the corridors), linking the system to smartphones and testing full operating efficiency.",
        ],
      },
    ],
    ar: [
      {
        title: "المرحلة الأولى: المخططات الهندسية وتأسيس البنية التحتية الذكية",
        points: [
          "إعداد مخططات توزيع الأحمال ومشاهد الإضاءة (Shop Drawings) وتحديد مواقع لوحات التحكم الذكية والستائر الآلية.",
          "مد الخراطيم والكابلات الكهربائية وخطوط التحكم المستقلة، وتجهيز أماكن لوحات التوزيع والمحولات المخفية.",
        ],
      },
      {
        title:
          "المرحلة الثانية: تركيب البروفايلات والأسقف المعلقة والتشطيبات المعمارية",
        points: [
          "تثبيت قنوات الألومنيوم للإضاءة المخفية في الأسقف الجبسية والتجاويف الجدارية وأسفل الممرات قبل أعمال المحارة والدهانات النهائية.",
          "تنفيذ تشطيبات الحوائط الرمادية الناعمة والأرضيات وضبط المناسيب لاستقبال وحدات الإضاءة.",
        ],
      },
      {
        title: "المرحلة الثالثة: تركيب الوحدات الذكية والبرمجة والتسليم",
        points: [
          "تركيب المسارات المغناطيسية وشرائط الـ LED ولوحات التحكم الجدارية المضيئة ومحركات الستائر الذكية.",
          "برمجة المشاهد الضوئية (الاستقبال، الاسترخاء، الإضاءة الليلية للممرات)، وربط النظام بالهواتف الذكية واختبار كفاءة التشغيل بالكامل.",
        ],
      },
    ],
  },

  // put the photos in public/projects/smart-lighting-control-apartment-mokattam-cairo/1.jpg … N.jpg
  images: galleryOf(slug, 10), // TODO: image count was not given, set the real number
};
