/* Bilingual AR/EN support for the Ahmed Salah Roshdy portfolio.
   Shared by index.html, logos.html, motion.html and digital.html. */
(function () {
  "use strict";

  var KEY = "ahmed-portfolio-language-v1";

  /* ---------------------------------------------------------------
     Arabic dictionary. Keys are the exact English strings used in
     the markup. Brand names, personal names, numbers, dates and file
     paths are intentionally left in their original form.
     --------------------------------------------------------------- */
  var AR = {
    /* ---------- shared / navigation ---------- */
    "Skip to main content": "تخطَّ إلى المحتوى الرئيسي",
    "Menu ☰": "القائمة ☰",
    "Experience": "الخبرة",
    "Expertise": "الخبرات",
    "Clients": "العملاء",
    "Education": "التعليم",
    "Contact": "التواصل",
    "Print / Save CV ↗": "طباعة / حفظ السيرة ↗",
    "Back to portfolio": "العودة إلى ملف الأعمال",
    "Back to expertise": "العودة إلى الخبرات",
    "Return to expertise ↗": "العودة إلى الخبرات ↗",
    "Back to top ↑": "العودة إلى الأعلى ↑",
    "Ahmed Salah Roshdy, home": "أحمد صلاح رشدي، الرئيسية",
    "Ahmed Salah Roshdy, portfolio": "أحمد صلاح رشدي، ملف الأعمال",
    "Main navigation": "التنقل الرئيسي",
    "Key achievements": "أبرز الإنجازات",
    "Languages": "اللغات",

    /* ---------- main page: hero ---------- */
    "Creative professional · Portfolio": "محترف إبداعي · ملف أعمال",
    "Graphic Designer &": "مصمم جرافيك",
    "Motion Graphics Designer": "ومصمم موشن جرافيك",
    "Graphic Designer and Motion Graphics Designer with 10 years of experience in Saudi Arabia and Egypt. Specializing in visual identities, advertising campaigns, digital content and video production using Adobe Creative Cloud for educational and institutional projects.": "مصمم جرافيك وموشن جرافيك بخبرة 10 سنوات في المملكة العربية السعودية ومصر. متخصص في الهويات البصرية والحملات الإعلانية والمحتوى الرقمي وإنتاج الفيديو باستخدام Adobe Creative Cloud لمشاريع تعليمية ومؤسسية.",
    "Riyadh, Saudi Arabia": "الرياض، المملكة العربية السعودية",
    "Get in touch ↗": "تواصل معي ↗",
    "Save CV as PDF ↓": "حفظ السيرة PDF ↓",
    "LinkedIn ↗": "لينكدإن ↗",
    "DESIGN · MOTION": "تصميم · موشن",
    "CREATE.": "ابتكر.",
    "Ideas into visual experiences.": "أفكار تتحول إلى تجارب بصرية.",
    "Visual identity / Motion / Digital content": "هوية بصرية / موشن / محتوى رقمي",
    "Portrait of Ahmed Salah Roshdy": "صورة أحمد صلاح رشدي",
    "Years of experience": "سنوات من الخبرة",
    "Designs & videos delivered": "تصميم وفيديو تم تسليمه",
    "Advertising campaigns": "حملات إعلانية",
    "Organizations & initiatives": "جهات ومبادرات",

    /* ---------- main page: experience ---------- */
    "01 / CAREER": "01 / المسيرة المهنية",
    "Professional experience.": "الخبرة المهنية.",
    "Creative production for education, advertising and institutional communications in Saudi Arabia and Egypt.": "إنتاج إبداعي للتعليم والإعلان والاتصالات المؤسسية في السعودية ومصر.",
    "2026 — Present": "2026 — حتى الآن",
    "Graphic Designer": "مصمم جرافيك",
    "Developed visual content, motion graphics and video for 3 educational areas: learning platforms, courses and training programs.": "طوّرت محتوى بصريًا وموشن جرافيك وفيديو لثلاثة مجالات تعليمية: منصات التعلم والدورات والبرامج التدريبية.",
    "Designed 4 types of assets: digital advertisements, social media content, presentations and corporate reports.": "صممت أربعة أنواع من الأصول: الإعلانات الرقمية ومحتوى وسائل التواصل والعروض التقديمية والتقارير المؤسسية.",
    "Integrated AI tools into graphic design and creative production workflows.": "دمجت أدوات الذكاء الاصطناعي في سير عمل التصميم الجرافيكي والإنتاج الإبداعي.",
    "Previous experience": "الخبرة السابقة",
    "Earlier professional roles": "أدوار مهنية سابقة",
    "Saudi Arabia": "السعودية",
    "Egypt": "مصر",

    /* ---------- main page: expertise ---------- */
    "02 / CAPABILITIES": "02 / القدرات",
    "Creative expertise.": "الخبرات الإبداعية.",
    "From concept development to polished visual deliverables across digital, motion and print.": "من تطوير الفكرة إلى مخرجات بصرية متقنة عبر الرقمي والموشن والمطبوع.",
    "Brand & identity": "العلامة والهوية",
    "Brand identity, logo design and typography.": "هوية العلامة وتصميم الشعار والخطوط.",
    "View logo gallery": "عرض معرض الشعارات",
    "Brand and identity — view seven logo designs": "العلامة والهوية — عرض سبعة تصاميم شعارات",
    "Motion & video": "الموشن والفيديو",
    "Motion graphics, video editing and visual effects (VFX).": "موشن جرافيك ومونتاج فيديو ومؤثرات بصرية (VFX).",
    "View video gallery": "عرض معرض الفيديو",
    "Motion and video — view 17 video projects": "الموشن والفيديو — عرض 17 مشروع فيديو",
    "Digital advertising": "الإعلان الرقمي",
    "Digital campaigns and visual content.": "حملات رقمية ومحتوى بصري.",
    "View campaign projects": "عرض مشاريع الحملات",
    "Digital advertising — view one campaign project": "الإعلان الرقمي — عرض مشروع حملة واحد",
    "Image production": "إنتاج الصور",
    "Photo editing and AI-assisted design.": "معالجة الصور وتصميم بمساعدة الذكاء الاصطناعي.",
    "Print design": "تصميم المطبوعات",
    "Print-ready artwork, layout and prepress.": "ملفات جاهزة للطباعة وتنسيق وإعداد ما قبل الطباعة.",
    "Corporate & educational": "مؤسسي وتعليمي",
    "Presentations, reports and learning content.": "عروض تقديمية وتقارير ومحتوى تعليمي.",
    "Software & tools": "البرامج والأدوات",

    /* ---------- main page: clients ---------- */
    "03 / COLLABORATIONS": "03 / التعاون",
    "Selected clients & projects.": "عملاء ومشاريع مختارة.",
    "Organizations and initiatives for which Ahmed has created visual assets in Saudi Arabia.": "جهات ومبادرات أنشأ لها أحمد أصولًا بصرية في المملكة العربية السعودية.",
    "Ministry of Environment, Water and Agriculture": "وزارة البيئة والمياه والزراعة",
    "Ministry of Municipalities and Housing": "وزارة البلديات والإسكان",
    "National Center for Environmental Compliance": "المركز الوطني للرقابة على الالتزام البيئي",
    "Mawhiba": "موهبة",
    "Shaqra University": "جامعة شقراء",
    "Najran University": "جامعة نجران",
    "WRO Saudi": "WRO السعودية",
    "FIRST Saudi": "FIRST السعودية",
    "Ma’aden": "معادن",
    "Tamayuz Business Solutions": "تميز لحلول الأعمال",
    "National Center for Vegetation Cover Development and Combating Desertification": "المركز الوطني لتنمية الغطاء النباتي ومكافحة التصحر",

    /* ---------- main page: education ---------- */
    "04 / QUALIFICATIONS": "04 / المؤهلات",
    "Education & certifications.": "التعليم والشهادات.",
    "Higher Institute of Applied Arts": "المعهد العالي للفنون التطبيقية",
    "Graphic Design and Advertising Arts": "تصميم الجرافيك وفنون الإعلان",
    "Very Good": "جيد جدًا",
    "Certification": "شهادة",
    "Crazy Course Center": "مركز كريزي كورس",
    "Design Arts Certificate": "شهادة فنون التصميم",
    "Excellent with Honors": "امتياز مع مرتبة الشرف",
    "Arabic": "العربية",
    "Excellent": "ممتاز",
    "English": "الإنجليزية",
    "Good": "جيد",

    /* ---------- main page: contact ---------- */
    "05 / CONTACT": "05 / التواصل",
    "Let's create": "لنصنع",
    "something.": "شيئًا مميزًا.",
    "Get in touch for graphic design, motion graphics and visual communication enquiries.": "تواصل معي لاستفسارات التصميم الجرافيكي والموشن جرافيك والتواصل البصري.",
    "Email": "البريد الإلكتروني",
    "Phone": "الهاتف",

    /* ---------- logos gallery ---------- */
    "Logo and visual identity gallery.": "معرض الشعارات والهوية البصرية.",
    "Logo and visual identity designs": "تصاميم الشعارات والهوية البصرية",
    "07 designs / Brand & identity": "07 تصاميم / العلامة والهوية",
    "Logo & brand": "الشعار والهوية",
    "identity.": "البصرية.",
    "Select any design to explore its logo and visual applications in full. Use the arrows to browse the collection.": "اختر أي تصميم لاستكشاف شعاره وتطبيقاته البصرية كاملة. استخدم الأسهم للتنقل في المجموعة.",
    "Logo · Visual identity": "شعار · هوية بصرية",
    "Logo · Engineering identity": "شعار · هوية هندسية",
    "Logo · Event identity": "شعار · هوية فعالية",
    "Logo · Environmental identity": "شعار · هوية بيئية",
    "Logo · Media identity": "شعار · هوية إعلامية",
    "Logo · Corporate identity": "شعار · هوية مؤسسية",
    "Previous design": "التصميم السابق",
    "Next design": "التصميم التالي",
    "Close image viewer": "إغلاق عارض الصور",

    /* ---------- motion gallery ---------- */
    "Motion graphics and video work by Ahmed Salah Roshdy.": "أعمال الموشن جرافيك والفيديو لأحمد صلاح رشدي.",
    "17 projects / Motion & video": "17 مشروعًا / الموشن والفيديو",
    "Motion &": "الموشن",
    "video.": "والفيديو.",
    "Explore selected motion graphics, cinematic videos, educational animations and digital content. Select a project to watch the full video.": "استكشف مختارات من الموشن جرافيك والفيديوهات السينمائية والرسوم التعليمية والمحتوى الرقمي. اختر مشروعًا لمشاهدة الفيديو كاملًا.",
    "All projects": "جميع المشاريع",
    "Landscape": "أفقي",
    "Vertical": "عمودي",
    "17 projects": "17 مشروعًا",
    "Cinematic storytelling": "سرد سينمائي",
    "3D motion graphics": "موشن جرافيك ثلاثي الأبعاد",
    "Educational animation": "رسوم متحركة تعليمية",
    "Vertical video": "فيديو عمودي",
    "Motion graphics": "موشن جرافيك",
    "Tutorial": "شرح تعليمي",
    "Event highlights": "أبرز لحظات الفعالية",
    "2D animation": "رسوم متحركة ثنائية الأبعاد",
    "Video editing": "مونتاج فيديو",
    "Corporate video": "فيديو مؤسسي",
    "Robotics in nature": "الروبوتات في الطبيعة",
    "Robotics character animation": "تحريك شخصية روبوت",
    "Heritage meets technology": "حين يلتقي التراث بالتقنية",
    "Robotics kit preparation": "تجهيز مجموعة الروبوتات",
    "Robot simulator challenge": "تحدي محاكي الروبوت",
    "Map & location visualization": "تصور الخريطة والموقع",
    "Creative collage campaign": "حملة كولاج إبداعية",
    "ZERO1 simulator walkthrough": "جولة في محاكي ZERO1",
    "Robotics & Saudi culture": "الروبوتات والثقافة السعودية",
    "Student projects showcase": "عرض مشاريع الطلاب",
    "University diplomas": "شهادات الجامعة",
    "From heritage to innovation": "من التراث إلى الابتكار",
    "Illustrated property explainer": "شرح عقاري مصوّر",
    "Robotics in action": "الروبوتات في العمل",
    "Real estate services": "خدمات عقارية",
    "Training platform walkthrough": "جولة في منصة التدريب",
    "Institutional journey": "المسيرة المؤسسية",
    "Filter by video format": "تصفية حسب صيغة الفيديو",
    "Motion and video projects": "مشاريع الموشن والفيديو",
    "Video project": "مشروع فيديو",
    "Video couldn't load. Try opening it directly below.": "تعذّر تحميل الفيديو. جرّب فتحه مباشرة أدناه.",
    "← Previous": "→ السابق",
    "Next →": "التالي ←",
    "Open video directly": "فتح الفيديو مباشرة",
    "Close video player": "إغلاق مشغل الفيديو",
    "Project video": "فيديو المشروع",
    "Previous video": "الفيديو السابق",
    "Next video": "الفيديو التالي",

    /* ---------- digital gallery ---------- */
    "Digital advertising and campaign design by Ahmed Salah Roshdy.": "الإعلان الرقمي وتصميم الحملات لأحمد صلاح رشدي.",
    "← Back to portfolio": "→ العودة إلى ملف الأعمال",
    "01 project / Digital advertising": "مشروع واحد / الإعلان الرقمي",
    "Campaigns &": "حملات",
    "visual design.": "وتصميم بصري.",
    "Explore selected event branding and advertising campaigns. Open a project and scroll through the complete visual presentation.": "استكشف مختارات من هويات الفعاليات والحملات الإعلانية. افتح مشروعًا ومرّر لاستعراض العرض البصري الكامل.",
    "Campaign projects": "مشاريع الحملات",
    "View full project": "عرض المشروع كاملًا",
    "Robotics competition / Event branding": "مسابقة روبوتات / هوية فعالية",
    "Event visual identity, stage design, signage, medals, merchandise and digital campaign applications.": "هوية بصرية للفعالية وتصميم منصة ولافتات وميداليات ومنتجات وتطبيقات الحملة الرقمية.",
    "Explore campaign": "استكشاف الحملة",
    "Sports event / Campaign design": "فعالية رياضية / تصميم حملة",
    "Saudi International Pigeon Race 2026": "سباق الحمام الدولي السعودي 2026",
    "Visual identity, event installations, banners, participant badges, uniforms and printed materials.": "هوية بصرية وتجهيزات فعالية ولافتات وشارات مشاركين وأزياء ومواد مطبوعة.",
    "Campaign presentation": "عرض الحملة",
    "Scroll to explore the full project": "مرّر لاستكشاف المشروع كاملًا",
    "Original size": "الحجم الأصلي",
    "Enlarge image": "تكبير الصورة",
    "Open image ↗": "فتح الصورة ↗",
    "Close campaign viewer": "إغلاق عارض الحملة",
    "Full campaign presentation": "عرض الحملة الكامل",
    "Previous campaign": "الحملة السابقة",
    "Next campaign": "الحملة التالية",
    "complete campaign presentation": "العرض الكامل للحملة",

    /* ---------- reusable fragments ---------- */
    "View": "عرض",
    "logo presentation": "تقديم الشعار",
    "Play": "تشغيل",
    "video preview": "معاينة الفيديو",
    "campaign": "حملة",
    "campaign branding overview": "نظرة عامة على هوية الحملة"
  };

  /* Page <title> / description / Open Graph translations. */
  var META = {
    index: {
      ar: {
        title: "أحمد صلاح رشدي — مصمم جرافيك وموشن",
        description: "أحمد صلاح رشدي — مصمم جرافيك وموشن جرافيك بخبرة 10 سنوات في السعودية ومصر.",
        ogTitle: "أحمد صلاح رشدي | ملف أعمال إبداعي",
        ogDescription: "تصميم جرافيك وهوية بصرية وحملات رقمية وموشن جرافيك."
      }
    },
    logos: {
      ar: {
        title: "الشعار والهوية البصرية — أحمد صلاح رشدي",
        description: "معرض الشعارات والهوية البصرية."
      }
    },
    motion: {
      ar: {
        title: "الموشن والفيديو — أحمد صلاح رشدي",
        description: "أعمال الموشن جرافيك والفيديو لأحمد صلاح رشدي."
      }
    },
    digital: {
      ar: {
        title: "الإعلان الرقمي — أحمد صلاح رشدي",
        description: "الإعلان الرقمي وتصميم الحملات لأحمد صلاح رشدي."
      }
    }
  };

  /* ---------------------------------------------------------------
     Language selection
     --------------------------------------------------------------- */
  function detectLanguage() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) {}
    var preferred =
      (navigator.languages && navigator.languages[0]) ||
      navigator.language ||
      "en";
    return /^ar(?:-|$)/i.test(preferred) ? "ar" : "en";
  }

  var lang = detectLanguage();

  function applyDocumentLanguage() {
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
  }
  applyDocumentLanguage();

  /* ---------------------------------------------------------------
     Helpers
     --------------------------------------------------------------- */
  function translateString(value) {
    if (!value) return value;
    if (lang !== "ar") return value;
    return AR[value] || value;
  }

  function translateValue(value) {
    if (!value) return value;
    if (lang !== "ar") return value;
    var direct = AR[value];
    if (direct) return direct;

    var m = value.match(/^(.+) — official website \(opens in a new tab\)$/);
    if (m) {
      return (AR[m[1]] || m[1]) + " — الموقع الرسمي (يفتح في تبويب جديد)";
    }
    m = value.match(/^View (.+) logo presentation$/);
    if (m) {
      return "عرض تقديم شعار " + (AR[m[1]] || m[1]);
    }
    m = value.match(/^(.+) logo and visual identity presentation$/);
    if (m) {
      return (AR[m[1]] || m[1]) + " — تقديم الشعار والهوية البصرية";
    }
    m = value.match(/^Play (.+)$/);
    if (m) {
      return "تشغيل " + (AR[m[1]] || m[1]);
    }
    m = value.match(/^(.+) video preview$/);
    if (m) {
      return (AR[m[1]] || m[1]) + " — معاينة الفيديو";
    }
    m = value.match(/^View (.+) campaign$/);
    if (m) {
      return "عرض حملة " + (AR[m[1]] || m[1]);
    }
    m = value.match(/^(.+) campaign branding overview$/);
    if (m) {
      return (AR[m[1]] || m[1]) + " — نظرة عامة على هوية الحملة";
    }
    return value;
  }

  function projectCount(n) {
    if (lang !== "ar") return n + (n === 1 ? " project" : " projects");
    if (n === 0) return "لا مشاريع";
    if (n === 1) return "مشروع واحد";
    if (n === 2) return "مشروعان";
    if (n >= 3 && n <= 10) return n + " مشاريع";
    return n + " مشروعًا";
  }

  /* ---------------------------------------------------------------
     Head metadata
     --------------------------------------------------------------- */
  var headOriginals = null;
  var pageKey = (function () {
    var file = (location.pathname.split("/").pop() || "").toLowerCase();
    if (file.indexOf("logos") === 0) return "logos";
    if (file.indexOf("motion") === 0) return "motion";
    if (file.indexOf("digital") === 0) return "digital";
    return "index";
  })();

  function metaEl(name) {
    return document.querySelector('meta[name="' + name + '"]');
  }
  function ogEl(prop) {
    return document.querySelector('meta[property="' + prop + '"]');
  }

  function captureHead() {
    if (headOriginals) return;
    headOriginals = {
      title: document.title,
      description: metaEl("description") ? metaEl("description").getAttribute("content") : "",
      ogTitle: ogEl("og:title") ? ogEl("og:title").getAttribute("content") : "",
      ogDescription: ogEl("og:description") ? ogEl("og:description").getAttribute("content") : ""
    };
  }

  function translateHead() {
    captureHead();
    var ar = META[pageKey] && META[pageKey].ar;
    document.title = lang === "ar" && ar && ar.title ? ar.title : headOriginals.title;
    if (metaEl("description")) {
      metaEl("description").setAttribute(
        "content",
        lang === "ar" && ar && ar.description ? ar.description : headOriginals.description
      );
    }
    if (ogEl("og:title")) {
      ogEl("og:title").setAttribute(
        "content",
        lang === "ar" && ar && ar.ogTitle ? ar.ogTitle : headOriginals.ogTitle
      );
    }
    if (ogEl("og:description")) {
      ogEl("og:description").setAttribute(
        "content",
        lang === "ar" && ar && ar.ogDescription ? ar.ogDescription : headOriginals.ogDescription
      );
    }
  }

  /* ---------------------------------------------------------------
     Text + attribute translation
     --------------------------------------------------------------- */
  var textOriginals = new WeakMap();
  var textArabic = new WeakMap();
  var attrOriginals = new WeakMap();

  var SKIP_SELECTOR =
    'script,style,noscript,template,svg,math,[lang="ar"]:not(html),[data-i18n-skip]';

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    var parent = node.parentElement;
    if (!parent || parent.closest(SKIP_SELECTOR)) return;

    var current = node.nodeValue;
    if (!current) return;

    var key = current.replace(/\s+/g, " ").trim();
    var hit = AR[key];

    if (lang === "ar") {
      if (!/[A-Za-z]/.test(current)) return;
      if (!hit) return;
      if (textArabic.get(node) === current) return;
      if (!textOriginals.has(node) || textArabic.get(node) !== current) {
        textOriginals.set(node, current);
      }
      var lead = current.match(/^\s*/)[0];
      var trail = current.match(/\s*$/)[0];
      var translated = lead + hit + trail;
      textArabic.set(node, translated);
      node.nodeValue = translated;
    } else {
      var original = textOriginals.get(node);
      if (original == null) return;
      if (textArabic.get(node) === current) {
        node.nodeValue = original;
        textArabic.delete(node);
      }
    }
  }

  var ATTRS = ["aria-label", "title", "alt", "placeholder"];

  function translateElementAttributes(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.closest(SKIP_SELECTOR)) return;

    for (var i = 0; i < ATTRS.length; i++) {
      var name = ATTRS[i];
      if (!el.hasAttribute(name)) continue;

      var record = attrOriginals.get(el);
      if (!record) {
        record = {};
        attrOriginals.set(el, record);
      }
      if (!(name in record)) record[name] = el.getAttribute(name);

      var original = record[name];
      if (!original) continue;

      if (lang === "ar") {
        var translated = translateValue(original);
        if (translated !== original) el.setAttribute(name, translated);
      } else if (el.getAttribute(name) !== original) {
        el.setAttribute(name, original);
      }
    }
  }

  function translateSubtree(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;

    translateElementAttributes(root);

    var elements = root.querySelectorAll ? root.querySelectorAll("*") : [];
    for (var i = 0; i < elements.length; i++) {
      translateElementAttributes(elements[i]);
    }

    var walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (node) {
          var parent = node.parentElement;
          if (!parent || parent.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );
    var node;
    while ((node = walker.nextNode())) translateTextNode(node);
  }

  /* ---------------------------------------------------------------
     Switcher
     --------------------------------------------------------------- */
  function buildSwitcher() {
    if (document.querySelector(".lang-switch")) return;
    var host =
      document.querySelector(".topbar .navrow") ||
      document.querySelector("header .nav") ||
      document.querySelector("header");
    if (!host) return;

    var box = document.createElement("div");
    box.className = "lang-switch";
    box.setAttribute("data-i18n-skip", "");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language / اللغة");

    var ar = document.createElement("button");
    ar.type = "button";
    ar.setAttribute("data-lang", "ar");
    ar.setAttribute("lang", "ar");
    ar.textContent = "AR";
    ar.title = "العربية";

    var sep = document.createElement("span");
    sep.className = "lang-sep";
    sep.setAttribute("aria-hidden", "true");
    sep.textContent = "|";

    var en = document.createElement("button");
    en.type = "button";
    en.setAttribute("data-lang", "en");
    en.setAttribute("lang", "en");
    en.textContent = "EN";
    en.title = "English";

    box.appendChild(ar);
    box.appendChild(sep);
    box.appendChild(en);

    box.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-lang]");
      if (!button) return;
      setLanguage(button.getAttribute("data-lang"));
    });

    var printButton = host.querySelector("[data-print]");
    if (printButton) host.insertBefore(box, printButton);
    else host.appendChild(box);

    updateSwitcher();
  }

  function updateSwitcher() {
    var buttons = document.querySelectorAll(".lang-switch button[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute("data-lang") === lang;
      buttons[i].setAttribute("aria-pressed", isActive ? "true" : "false");
      buttons[i].classList.toggle("active", isActive);
    }
  }

  /* ---------------------------------------------------------------
     Mutation observer for gallery content rendered later
     --------------------------------------------------------------- */
  var observer = null;
  var applying = false;

  function observeChanges() {
    if (observer || !window.MutationObserver || !document.body) return;
    observer = new MutationObserver(function (mutations) {
      if (applying || lang !== "ar") return;
      applying = true;
      observer.disconnect();
      for (var i = 0; i < mutations.length; i++) {
        var mutation = mutations[i];
        if (mutation.type === "characterData") {
          translateTextNode(mutation.target);
        } else if (mutation.type === "childList") {
          for (var j = 0; j < mutation.addedNodes.length; j++) {
            translateSubtree(mutation.addedNodes[j]);
          }
        }
      }
      observer.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true
      });
      applying = false;
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true
    });
  }

  function applyAll() {
    if (!document.body) return;
    applying = true;
    if (observer) observer.disconnect();
    translateHead();
    translateSubtree(document.body);
    if (lang === "en") {
      /* Restore any translated metadata attributes that live in <head>. */
      var headEls = document.querySelectorAll("head [aria-label], head [title]");
      for (var i = 0; i < headEls.length; i++) translateElementAttributes(headEls[i]);
    }
    updateSwitcher();
    if (observer) {
      observer.observe(document.body, {
        subtree: true,
        childList: true,
        characterData: true
      });
    }
    applying = false;
  }

  function setLanguage(next) {
    if (next !== "ar" && next !== "en") return;
    if (next === lang) {
      applyAll();
      return;
    }
    lang = next;
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
    applyDocumentLanguage();
    applyAll();
    document.dispatchEvent(
      new CustomEvent("portfolio:languagechange", { detail: { lang: lang } })
    );
  }

  /* ---------------------------------------------------------------
     Public API + boot
     --------------------------------------------------------------- */
  window.PortfolioI18N = {
    get lang() {
      return lang;
    },
    t: translateString,
    value: translateValue,
    count: projectCount,
    apply: applyAll,
    setLanguage: setLanguage,
    onChange: function (fn) {
      document.addEventListener("portfolio:languagechange", function (event) {
        fn(event.detail.lang);
      });
    }
  };

  function init() {
    applyDocumentLanguage();
    captureHead();
    translateHead();
    translateSubtree(document.body);
    buildSwitcher();
    observeChanges();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
