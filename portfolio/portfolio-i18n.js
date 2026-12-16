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
    "Visits": "زيارات",
    "Visitor count": "عدد الزيارات",
    "Skip to main content": "تخطَّ إلى المحتوى الرئيسي",
    "Menu ☰": "القائمة ☰",
    "Experience": "الخبرة",
    "Hero": "الرئيسية",
    "What I Bring": "ما أقدمه لعملك",
    "Selected Work": "الأعمال المختارة",
    "Creative Expertise": "الخبرة الإبداعية",
    "Tools": "الأدوات",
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
    "Professional Summary": "الملخص المهني",
    "Graphic Designer &": "مصمم جرافيك",
    "Motion Graphics Designer": "ومصمم موشن جرافيك",
    "Graphic & Motion Designer with professional experience since 2016 across Saudi Arabia and Egypt. I combine graphic design, branding, motion graphics, and video production to create purposeful visual solutions that support marketing, education, and corporate communication.": "مصمم جرافيك وموشن بخبرة مهنية منذ عام 2016 في السعودية ومصر. أجمع بين تصميم الجرافيك والهوية البصرية والموشن جرافيك وإنتاج الفيديو لابتكار حلول بصرية هادفة تدعم التسويق والتعليم والاتصال المؤسسي.",
    "My approach goes beyond aesthetics, focusing on clear communication, audience engagement, and aligning creative work with business objectives. From concept development to final delivery, I provide integrated creative solutions across digital, motion, and print.": "يتجاوز منهجي الجماليات ليركز على وضوح الاتصال وتفاعل الجمهور ومواءمة العمل الإبداعي مع أهداف الأعمال. من تطوير الفكرة إلى التسليم النهائي، أقدم حلولًا إبداعية متكاملة عبر الرقمي والموشن والمطبوعات.",
    "Riyadh, Saudi Arabia": "الرياض، المملكة العربية السعودية",
    "Get in touch ↗": "تواصل معي ↗",
    "ATS Resume (PDF) ↓": "السيرة المتوافقة مع ATS (PDF) ↓",
    "ATS Resume (Word) ↓": "السيرة المتوافقة مع ATS (Word) ↓",
    "ATS-friendly versions: plain single-column files with selectable text.": "نسخ متوافقة مع أنظمة تتبع المتقدمين: ملفات بعمود واحد ونص قابل للتحديد.",
    "Print / Save designed CV ↗": "طباعة / حفظ السيرة المصممة ↗",
    "LinkedIn ↗": "لينكدإن ↗",
    "DESIGN · MOTION": "تصميم · موشن",
    "CREATE": "ابتكر",
    "Beyond Aesthetics. Designed for Impact.": "أبعد من الجماليات. مصمم ليُحدث أثرًا.",
    "Visual identity / Motion / Digital content": "هوية بصرية / موشن / محتوى رقمي",
    "Portrait of Ahmed Salah Roshdy": "صورة أحمد صلاح رشدي",
    "Career start": "بداية المسيرة المهنية",
    "Designs & videos delivered": "تصميم وفيديو تم تسليمه",
    "Advertising campaigns": "حملات إعلانية",
    "Organizations & initiatives": "جهات ومبادرات",

    /* ---------- main page: experience ---------- */
    "06 / PROFESSIONAL EXPERIENCE": "06 / الخبرة المهنية",
    "Professional Experience": "الخبرة المهنية",
    "Creative production for education, advertising and institutional communications in Saudi Arabia and Egypt": "إنتاج إبداعي للتعليم والإعلان والاتصالات المؤسسية في السعودية ومصر",
    "January 2026 — Present": "يناير 2026 — حتى الآن",
    "Graphic Designer": "مصمم جرافيك",
    "Design Manager": "مدير تصميم",
    "Developed visual content, motion graphics and video for 3 educational areas: learning platforms, courses and training programs": "طوّرت المحتوى البصري والموشن جرافيك والفيديو في 3 مجالات: المنصات التعليمية والدورات والبرامج التدريبية",
    "Designed 4 types of visual assets: digital advertisements, social media content, presentations and corporate reports": "صمّمت 4 أنواع من المواد البصرية: الإعلانات الرقمية ومحتوى التواصل الاجتماعي والعروض التقديمية والتقارير المؤسسية",
    "Integrated AI tools into graphic design and creative production workflows": "وظّفت أدوات الذكاء الاصطناعي في التصميم والإنتاج الإبداعي",
    "Previous experience": "الخبرة السابقة",
    "Earlier professional roles": "أدوار مهنية سابقة",
    "Mumakinat Business Services": "شركة ممكنات لخدمات الأعمال",
    "Pixel Advertising": "شركة بيكسل للدعاية والإعلان",
    "Copy Express Printing": "شركة كوبي إكسبريس للطباعة",
    "January 2025 — January 2026": "يناير 2025 — يناير 2026",
    "November 2023 — November 2024": "نوفمبر 2023 — نوفمبر 2024",
    "March 2020 — September 2023": "مارس 2020 — سبتمبر 2023",
    "January 2018 — February 2020": "يناير 2018 — فبراير 2020",
    "Manage and develop the visual identity and creative content in line with the company's objectives": "إدارة وتطوير الهوية البصرية والمحتوى الإبداعي بما يتوافق مع أهداف الشركة.",
    "Develop presentations, corporate reports, and marketing materials to strengthen corporate communication": "تطوير العروض التقديمية والتقارير المؤسسية والمواد التسويقية لتعزيز التواصل المؤسسي.",
    "Manage creative operations from concept development to final execution, ensuring the quality of deliverables": "إدارة العمليات الإبداعية من تطوير الفكرة إلى التنفيذ النهائي وضمان جودة المخرجات.",
    "Develop creative solutions and visual identities that support business and marketing objectives": "تطوير الحلول الإبداعية والهويات البصرية لدعم الأهداف التجارية والتسويقية.",
    "Produce digital content, advertising, and motion graphics to strengthen brand presence": "إنتاج المحتوى الرقمي والإعلانات والموشن جرافيك لتعزيز حضور العلامات التجارية.",
    "Supervise design projects and ensure visual identity consistency and execution quality": "الإشراف على المشاريع التصميمية وضمان اتساق الهوية البصرية وجودة التنفيذ.",
    "Design print materials and promotional and commercial materials tailored to client needs": "تصميم المطبوعات والمواد الدعائية والتجارية بما يتناسب مع احتياجات العملاء.",
    "Prepare technical files for printing, process colors, and adjust technical specifications to ensure production quality": "تجهيز الملفات الفنية للطباعة ومعالجة الألوان وضبط المواصفات الفنية لضمان جودة الإنتاج.",
    "Develop design solutions that combine visual appeal with execution and printing requirements": "تطوير حلول تصميمية تجمع بين الجاذبية البصرية ومتطلبات التنفيذ والطباعة.",
    "Design logos, visual identities, and advertising materials for a variety of commercial activities": "تصميم الشعارات والهويات البصرية والمواد الإعلانية لمختلف الأنشطة التجارية.",
    "Transform clients' ideas and marketing needs into creative visual solutions": "تحويل أفكار العملاء واحتياجاتهم التسويقية إلى حلول بصرية إبداعية.",
    "Execute digital and print designs tailored to the target audience": "تنفيذ التصاميم الرقمية والمطبوعة بما يتناسب مع الجمهور المستهدف.",
    "Saudi Arabia": "السعودية",
    "Egypt": "مصر",

    /* ---------- main page: expertise ---------- */
    "03 / SELECTED WORK & CASE STUDIES": "03 / أعمال مختارة ودراسات حالة",
    "Selected Work & Case Studies": "أعمال مختارة ودراسات حالة",
    "02 / WHAT I BRING TO YOUR BUSINESS": "02 / القيمة التي أقدمها إلى الشركة",
    "What I Bring to Your Business": "القيمة التي أقدمها إلى الشركة",
    "04 / CREATIVE EXPERTISE": "04 / الخبرة الإبداعية",
    "07 / TOOLS & SOFTWARE": "07 / البرامج والأدوات التقنية",
    "Tools & Software": "البرامج والأدوات التقنية",
    "Creative Expertise in Digital Transformation and Vision 2030 Projects": "خبرة إبداعية في مجال التحول الرقمي ومشاريع رؤية 2030",
    "Developing visual solutions and creative content that support digital transformation initiatives and national projects aligned with Saudi Vision 2030 targets.": "تطوير حلول بصرية ومحتوى إبداعي يدعم مبادرات التحول الرقمي والمشاريع الوطنية ويواكب مستهدفات رؤية السعودية 2030.",
    "Strategic Purpose-Driven Design": "تصميم استراتيجي هادف",
    "Turning business objectives into impactful visual solutions that strengthen brand identity and improve communication with the target audience.": "تحويل أهداف الأعمال إلى حلول بصرية مؤثرة تعزز هوية العلامة التجارية وتحسّن التواصل مع الجمهور المستهدف.",
    "Integrated Creative Production": "إنتاج إبداعي متكامل",
    "Managing and executing creative projects from developing the idea and shaping the visual concept through design and motion graphics to final production.": "إدارة وتنفيذ المشاريع الإبداعية من تطوير الفكرة وصياغة المفهوم البصري إلى التصميم والموشن جرافيك والإنتاج النهائي.",
    "AI-Supported Creative Innovation": "ابتكار إبداعي مدعوم بالذكاء الاصطناعي",
    "Leveraging AI technologies to develop ideas, accelerate production, and improve the quality of creative outputs.": "توظيف تقنيات الذكاء الاصطناعي في تطوير الأفكار وتسريع الإنتاج وتحسين جودة المخرجات الإبداعية.",
    "From concept development to polished visual deliverables across digital, motion and print": "من تطوير الفكرة إلى مخرجات بصرية متقنة عبر الرقمي والموشن والمطبوع",
    "Logo design": "تصميم الشعارات",
    "Logomarks and wordmarks for brands and initiatives": "شعارات وعلامات لفظية للعلامات والمبادرات",
    "Typography": "الخطوط والتايبوغرافي",
    "Type pairing and hierarchy for brand and editorial work": "تنسيق الخطوط والتسلسل النصي في أعمال الهوية والتحرير",
    "Presentation design": "تصميم العروض التقديمية",
    "Structured, polished decks for institutional and educational settings": "عروض منظمة ومتقنة للمؤسسات والجهات التعليمية",
    "Corporate reports": "التقارير المؤسسية",
    "Reports and documents with clear layouts and visual order": "تقارير ومستندات بتنسيق واضح وترتيب بصري منظم",
    "Learning content": "المحتوى التعليمي",
    "Visual content for courses, programs and learning platforms": "محتوى بصري للدورات والبرامج ومنصات التعلم",
    "Prepress & print production": "إعداد ما قبل الطباعة والإنتاج",
    "Print-ready artwork prepared for production": "ملفات جاهزة للطباعة معدّة لمرحلة الإنتاج",
    "Animated graphics and short video pieces": "رسوم متحركة ومقاطع فيديو قصيرة",
    "Editing & visual effects (VFX)": "المونتاج والمؤثرات البصرية (VFX)",
    "Cutting, timing and visual effects for finished videos": "قص وتوقيت ومؤثرات بصرية للفيديوهات المنجزة",
    "Design management & art direction": "إدارة التصميم والتوجيه الفني",
    "Leading design work and visual direction for projects": "قيادة أعمال التصميم والتوجيه البصري للمشاريع",
    "AI-assisted design workflows": "الإنتاج التصميمي بمساعدة الذكاء الاصطناعي",
    "Using AI tools within graphic design and creative production": "استخدام أدوات الذكاء الاصطناعي ضمن التصميم والإنتاج الإبداعي",
    "Brand & identity": "العلامة والهوية",
    "Brand identity, logo design and typography": "هوية العلامة وتصميم الشعار والخطوط",
    "View logo gallery": "عرض معرض الشعارات",
    "Brand and identity — view nine logo designs": "العلامة والهوية — عرض تسعة تصاميم شعارات",
    "Motion & video": "الموشن والفيديو",
    "Motion graphics, video editing and visual effects (VFX)": "موشن جرافيك ومونتاج فيديو ومؤثرات بصرية (VFX)",
    "View video gallery": "عرض معرض الفيديو",
    "Motion and video — view 17 video projects": "الموشن والفيديو — عرض 17 مشروع فيديو",
    "Digital advertising": "الإعلان الرقمي",
    "Digital campaigns, social media design and visual content": "حملات رقمية وتصميم لوسائل التواصل ومحتوى بصري",
    "View campaign projects": "عرض مشاريع الحملات",
    "Digital advertising — view eight campaign projects": "الإعلان الرقمي — عرض ثمانية مشاريع حملات",
    "Print and packaging — view seven projects": "المطبوعات والتغليف — عرض سبعة مشاريع",
    "Corporate and educational — view 40 mockups": "مؤسسي وتعليمي — عرض 40 موك أب",
    "View print gallery": "عرض معرض المطبوعات",
    "View mockup gallery": "عرض معرض الموك أب",
    "Image production": "إنتاج الصور",
    "Photo editing and AI-assisted design": "معالجة الصور وتصميم بمساعدة الذكاء الاصطناعي",
    "Print design": "تصميم المطبوعات",
    "Print-ready artwork, layout and prepress": "ملفات جاهزة للطباعة وتنسيق وإعداد ما قبل الطباعة",
    "Corporate & educational": "مؤسسي وتعليمي",
    "Presentations, reports and learning content": "عروض تقديمية وتقارير ومحتوى تعليمي",

    /* ---------- main page: clients ---------- */
    "05 / KEY CLIENTS & ORGANIZATIONS": "05 / الجهات والعملاء الرئيسيون",
    "Key Clients & Organizations": "الجهات والعملاء الرئيسيون",
    "Organizations and initiatives for which Ahmed has created visual assets in Saudi Arabia": "جهات ومبادرات أنشأ لها أحمد أصولًا بصرية في المملكة العربية السعودية",
    "Ministry of Environment, Water and Agriculture": "وزارة البيئة والمياه والزراعة",
    "Ministry of Municipalities and Housing": "وزارة البلديات والإسكان",
    "National Center for Environmental Monitoring": "المركز الوطني للرصد البيئي",
    "Mawhiba": "موهبة",
    "Shaqra University": "جامعة شقراء",
    "Najran University": "جامعة نجران",
    "WRO Saudi": "WRO السعودية",
    "FIRST Saudi": "FIRST السعودية",
    "Ma’aden": "معادن",
    "Tamayuz Business Solutions": "تميز لحلول الأعمال",

    /* ---------- main page: education ---------- */
    "08 / EDUCATION & CERTIFICATIONS": "08 / التعليم والشهادات",
    "Education & Certifications": "التعليم والشهادات",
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
    "09 / CONTACT INFORMATION": "09 / معلومات التواصل",
    "Creativity. Mastery. Impact.": "إبداع. إتقان. أثر.",
    "I create with purpose and design for impact.": "أبدع بهدف، وأصمم من أجل الأثر.",
    "I combine design, motion, and strategic thinking to craft visual solutions that go beyond aesthetics — connecting brands with their audiences and supporting their goals.": "أجمع بين التصميم والموشن والتفكير الاستراتيجي لصناعة حلول بصرية تتجاوز الجمال، وتربط العلامات التجارية بجمهورها وتدعم أهدافها.",
    "Based in Riyadh, Saudi Arabia, and available for creative collaborations and opportunities.": "مقيم في الرياض، السعودية، ومتاح للتعاون والفرص الإبداعية.",
    "Email": "البريد الإلكتروني",
    "Phone": "الهاتف",
    "Portfolio": "ملف الأعمال",

    /* ---------- logos gallery ---------- */
    "Logo and visual identity gallery": "معرض الشعارات والهوية البصرية",
    "Logo and visual identity designs": "تصاميم الشعارات والهوية البصرية",
    "09 designs / Brand & identity": "09 تصاميم / العلامة والهوية",
    "Logo & brand": "الشعار والهوية",
    "identity": "البصرية",
    "Select any design to explore its logo and visual applications in full. Use the arrows to browse the collection": "اختر أي تصميم لاستكشاف شعاره وتطبيقاته البصرية كاملة. استخدم الأسهم للتنقل في المجموعة",
    "Logo · Visual identity": "شعار · هوية بصرية",
    "Logo · Engineering identity": "شعار · هوية هندسية",
    "Logo · Event identity": "شعار · هوية فعالية",
    "Logo · Environmental identity": "شعار · هوية بيئية",
    "Logo · Media identity": "شعار · هوية إعلامية",
    "Logo · Corporate identity": "شعار · هوية مؤسسية",
    "Logo · Business identity": "شعار · هوية أعمال",
    "Logo · Perfume identity": "شعار · هوية عطور",
    "Previous design": "التصميم السابق",
    "Next design": "التصميم التالي",
    "Close image viewer": "إغلاق عارض الصور",

    /* ---------- motion gallery ---------- */
    "Motion graphics and video work by Ahmed Salah Roshdy": "أعمال الموشن جرافيك والفيديو لأحمد صلاح رشدي",
    "17 projects / Motion & video": "17 مشروعًا / الموشن والفيديو",
    "Motion &": "الموشن",
    "video": "والفيديو",
    "Explore selected motion graphics, cinematic videos, educational animations and digital content. Select a project to watch the full video": "استكشف مختارات من الموشن جرافيك والفيديوهات السينمائية والرسوم التعليمية والمحتوى الرقمي. اختر مشروعًا لمشاهدة الفيديو كاملًا",
    "All projects": "جميع المشاريع",
    "Landscape": "أفقي",
    "Vertical": "عمودي",
    "17 projects": "17 مشروعًا",
    "Cinematic storytelling": "سرد سينمائي",
    "2D motion graphics": "موشن جرافيك ثنائي الأبعاد",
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
    "Video couldn't load. Please try again": "تعذّر تحميل الفيديو. حاول مرة أخرى",
    "← Previous": "→ السابق",
    "Next →": "التالي ←",
    "Close video player": "إغلاق مشغل الفيديو",
    "Project video": "فيديو المشروع",
    "Previous video": "الفيديو السابق",
    "Next video": "الفيديو التالي",

    /* ---------- digital gallery ---------- */
    "Digital advertising and campaign design by Ahmed Salah Roshdy": "الإعلان الرقمي وتصميم الحملات لأحمد صلاح رشدي",
    "← Back to portfolio": "→ العودة إلى ملف الأعمال",
    "6 projects / Digital advertising": "6 مشاريع / الإعلان الرقمي",
    "Campaigns &": "حملات",
    "visual design": "وتصميم بصري",
    "Explore selected event branding and advertising campaigns. Open a project and scroll through the complete visual presentation": "استكشف مختارات من هويات الفعاليات والحملات الإعلانية. افتح مشروعًا ومرّر لاستعراض العرض البصري الكامل",
    "Campaign projects": "مشاريع الحملات",
    "View full project": "عرض المشروع كاملًا",
    "Robotics competition / Event branding": "مسابقة روبوتات / هوية فعالية",
    "Event visual identity, stage design, signage, medals, merchandise and digital campaign applications": "هوية بصرية للفعالية وتصميم منصة ولافتات وميداليات ومنتجات وتطبيقات الحملة الرقمية",
    "Explore campaign": "استكشاف الحملة",
    "Sports event / Campaign design": "فعالية رياضية / تصميم حملة",
    "Saudi International Pigeon Race 2026": "سباق الحمام الدولي السعودي 2026",
    "Visual identity, event installations, banners, participant badges, uniforms and printed materials": "هوية بصرية وتجهيزات فعالية ولافتات وشارات مشاركين وأزياء ومواد مطبوعة",
    "Campaign presentation": "عرض الحملة",
    "Scroll to explore the full project": "مرّر لاستكشاف المشروع كاملًا",
    "Original size": "الحجم الأصلي",
    "Enlarge image": "تكبير الصورة",
    "Open image ↗": "فتح الصورة ↗",
    "Close campaign viewer": "إغلاق عارض الحملة",
    "Full campaign presentation": "عرض الحملة الكامل",
    "Previous campaign": "الحملة السابقة",
    "Next campaign": "الحملة التالية",
    "complete campaign presentation": "العرض الكامل للمشروع",

    /* ---------- digital gallery — social media ads ---------- */
    "WRO 2026 event identity in Saudi Arabia": "هوية فعالية WRO 2026 بالسعودية",
    "International Camel Race identity 2026": "هوية سباق الهجن الدولي 2026",
    "Saudi National Day designs: Our pride in our nature": "تصاميم اليوم الوطني السعودي: عزنا بطبعنا",
    "FIRST Robotics League social media designs": "تصاميم السوشيال ميديا لدوري فيرست للروبوتات",
    "FIRST Saudi robotics design samples": "نماذج تصاميم FIRST السعودية للروبوتات",
    "Social media campaign — horizontal originals": "حملة سوشيال ميديا — تصاميم أفقية",
    "Social media campaign — portfolio originals": "حملة سوشيال ميديا — تصاميم أصلية",
    "WRO 2026 — premium social media originals": "WRO 2026 — تصاميم سوشيال ميديا مميزة",
    "Robotics competition / Event identity": "مسابقة روبوتات / هوية فعالية",
    "Sports event / Event identity": "فعالية رياضية / هوية فعالية",
    "National occasion / Social media": "مناسبة وطنية / سوشيال ميديا",
    "Robotics league / Social media": "دوري روبوتات / سوشيال ميديا",
    "Robotics / Design samples": "روبوتات / نماذج تصاميم",
    "Social media / Campaign designs": "سوشيال ميديا / تصاميم حملات",
    "WRO 2026 / Premium designs": "WRO 2026 / تصاميم مميزة",
    "Event visual identity and social media applications for WRO 2026 in Saudi Arabia": "هوية بصرية للفعالية وتطبيقات سوشيال ميديا لفعالية WRO 2026 في السعودية",
    "Visual identity and campaign applications for the International Camel Race 2026": "هوية بصرية وتطبيقات إعلانية لسباق الهجن الدولي 2026",
    "Saudi National Day social media designs celebrating national pride": "تصاميم سوشيال ميديا لليوم الوطني السعودي تحتفي بالاعتزاز الوطني",
    "Social media designs created for the FIRST Robotics League": "تصاميم سوشيال ميديا لدوري فيرست للروبوتات",
    "Selected design samples for FIRST Saudi Arabia robotics programs": "نماذج مختارة لتصاميم برامج FIRST السعودية للروبوتات",
    "Horizontal social media originals from a campaign design collection": "تصاميم سوشيال ميديا أفقية من مجموعة حملة إعلانية",
    "Portfolio collection of social media originals in a vertical layout": "مجموعة تصاميم سوشيال ميديا أصلية بتنسيق رأسي",
    "Premium WRO 2026 social media designs presented in full": "تصاميم سوشيال ميديا مميزة لفعالية WRO 2026 معروضة كاملة",

    /* ---------- digital gallery — 2026 case-study set ---------- */
    "Social media campaigns for WRO and FIRST": "حملات سوشيال ميديا لـ WRO وFIRST",
    "WRO Event Identity": "هوية فعالية WRO",
    "Saudi National Day social media campaign": "حملة سوشيال ميديا لليوم الوطني السعودي",
    "FIRST Robotics season launch campaign": "حملة إطلاق موسم FIRST Robotics",
    "WRO Saudi Arabia national final campaign": "حملة النهائي الوطني لـ WRO السعودية",
    "Saudi International Camel Race closing ceremony identity": "هوية حفل ختام سباق الهجن الدولي السعودي",
    "WRO & FIRST / Social media campaigns": "WRO وFIRST / حملات سوشيال ميديا",
    "WRO / Event branding": "WRO / هوية فعالية",
    "National occasion / Social media campaign": "مناسبة وطنية / حملة سوشيال ميديا",
    "FIRST / Social media campaign": "FIRST / حملة سوشيال ميديا",
    "WRO / Social media campaign": "WRO / حملة سوشيال ميديا",
    "Campaigns and visual content for WRO, FIRST and educational programs": "حملات ومحتوى بصري لـ WRO وFIRST والبرامج التعليمية",
    "Event branding and visual applications for WRO Saudi Arabia": "هوية بصرية وتطبيقات فعالية لـ WRO السعودية",
    "A celebratory social media campaign built around Saudi identity and heritage": "حملة سوشيال ميديا احتفالية مبنية على الهوية والتراث السعودي",
    "A launch campaign for the FIRST Robotics season 2026-2027": "حملة إطلاق موسم FIRST Robotics لعامي 2026-2027",
    "Social media campaign supporting the WRO Saudi Arabia national final": "حملة سوشيال ميديا داعمة للنهائي الوطني لـ WRO السعودية",
    "Visual identity and event applications for the Saudi International Camel Race closing ceremony": "هوية بصرية وتطبيقات فعالية لحفل ختام سباق الهجن الدولي السعودي",

    /* ---------- print gallery ---------- */
    "7 projects / Print design": "7 مشاريع / تصميم المطبوعات",
    "Print &": "المطبوعات",
    "packaging": "والتغليف",
    "Explore print, packaging and identity presentation work. Open a project and scroll through the complete visual presentation": "استكشف أعمال المطبوعات والتغليف وعروض الهوية. افتح مشروعًا ومرّر لاستعراض العرض البصري الكامل",
    "Print, packaging and identity design by Ahmed Salah Roshdy": "تصميم المطبوعات والتغليف والهوية لأحمد صلاح رشدي",
    "Print projects": "مشاريع المطبوعات",
    "FIRST packaging case study": "دراسة حالة تغليف FIRST",
    "WEST SOMID print portfolio": "بورتفوليو مطبوعات WEST SOMID",
    "Catalogs and brochures collection": "مجموعة كتالوجات وبروشورات",
    "WRO 2026 robotics identity presentation": "عرض هوية WRO 2026 للروبوتات",
    "Tamayuz corporate identity board": "لوحة هوية تمايز المؤسسية",
    "Saudi Aviation Exhibition 2026 identity": "هوية معرض الطيران السعودي 2026",
    "Packaging / Brand applications": "تغليف / تطبيقات العلامة",
    "Print portfolio / Corporate": "بورتفوليو مطبوعات / مؤسسي",
    "Print / Editorial design": "مطبوعات / تصميم تحريري",
    "Identity presentation / Robotics": "عرض هوية / روبوتات",
    "Corporate identity / Presentation": "هوية مؤسسية / عرض تقديمي",
    "Event identity / Aviation": "هوية فعالية / طيران",
    "Packaging system and brand applications created for FIRST": "نظام تغليف وتطبيقات علامة تم إنشاؤها لـ FIRST",
    "Selected print collateral and brand applications for WEST SOMID": "مختارات من المطبوعات وتطبيقات العلامة لـ WEST SOMID",
    "A collection of professional catalogs and brochure layouts": "مجموعة من الكتالوجات والبروشورات الاحترافية",
    "Printed identity presentation for the WRO 2026 robotics event": "عرض هوية مطبوع لفعالية WRO 2026 للروبوتات",
    "Corporate identity presentation board for Tamayuz": "لوحة عرض الهوية المؤسسية لتمايز",
    "Visual identity for the Saudi Aviation Exhibition 2026": "هوية بصرية لمعرض الطيران السعودي 2026",

    /* ---------- print gallery — 2026 case studies ---------- */
    "FIRST Saudi Arabia packaging design": "تصميم تغليف FIRST السعودية",
    "WEST SOMID real estate identity": "هوية WEST SOMID العقارية",
    "Brochure and publication design": "تصميم البروشورات والمطبوعات",
    "WRO 2026 event merchandise and collateral": "WRO 2026 — منتجات ومطبوعات الفعالية",
    "Tamayuz corporate identity": "هوية تمايز المؤسسية",
    "Saudi Aviation Forum 2026 event identity": "هوية فعالية منتدى الطيران السعودي 2026",
    "Insurance Authority brand identity": "هوية هيئة التأمين",
    "Packaging / Robotics": "تغليف / روبوتات",
    "Real estate / Brand identity": "عقارات / هوية علامة",
    "Event identity / Merchandise": "هوية فعالية / منتجات",
    "Brand identity / Applications": "هوية علامة / تطبيقات",
    "Packaging and welcome experience for FIRST Saudi Arabia robotics kits": "تجربة تغليف واستقبال لأطقم روبوتات FIRST السعودية",
    "Complete corporate identity and stationery system for WEST SOMID": "هوية مؤسسية ونظام مطبوعات مكتبية متكامل لـ WEST SOMID",
    "Corporate brochures, company profiles and publication covers": "بروشورات مؤسسية وملفات تعريفية وأغلفة إصدارات",
    "Branded merchandise and event collateral for WRO 2026": "منتجات تحمل العلامة ومطبوعات فعالية WRO 2026",
    "Corporate identity and brand applications for Tamayuz": "هوية مؤسسية وتطبيقات علامة لتمايز",
    "Event identity and applications for the Saudi international aviation forum 2026": "هوية فعالية وتطبيقات لمنتدى الطيران السعودي الدولي 2026",
    "Brand system and applications for the Insurance Authority": "نظام هوية وتطبيقات لهيئة التأمين",

    /* ---------- mockup gallery ---------- */
    "40 mockups / Corporate & educational": "40 موك أب / مؤسسي وتعليمي",
    "Corporate &": "مؤسسي",
    "educational mockups": "وتعليمي — موك أب",
    "Selected corporate and educational presentations and mockup visuals. Open a project and scroll through the complete presentation": "مختارات من العروض والموك أب لمشاريع مؤسسية وتعليمية. افتح مشروعًا ومرّر لاستعراض العرض الكامل",
    "Corporate and educational mockup presentations by Ahmed Salah Roshdy": "عروض موك أب مؤسسية وتعليمية لأحمد صلاح رشدي",
    "Mockup projects": "مشاريع الموك أب",
    "Corporate & educational / Mockup": "مؤسسي وتعليمي / موك أب",
    "Mockup presentation for corporate and educational projects": "عرض موك أب لمشاريع مؤسسية وتعليمية",
    "Mockup 01": "موك أب 01",
    "Mockup 02": "موك أب 02",
    "Mockup 03": "موك أب 03",
    "Mockup 04": "موك أب 04",
    "Mockup 05": "موك أب 05",
    "Mockup 06": "موك أب 06",
    "Mockup 07": "موك أب 07",
    "Mockup 08": "موك أب 08",
    "Mockup 09": "موك أب 09",
    "Mockup 10": "موك أب 10",
    "Mockup 11": "موك أب 11",
    "Mockup 12": "موك أب 12",
    "Mockup 13": "موك أب 13",
    "Mockup 14": "موك أب 14",
    "Mockup 15": "موك أب 15",
    "Mockup 16": "موك أب 16",
    "Mockup 17": "موك أب 17",
    "Mockup 18": "موك أب 18",
    "Mockup 19": "موك أب 19",
    "Mockup 20": "موك أب 20",
    "Mockup 21": "موك أب 21",
    "Mockup 22": "موك أب 22",
    "Mockup 23": "موك أب 23",
    "Mockup 24": "موك أب 24",
    "Mockup 25": "موك أب 25",
    "Mockup 26": "موك أب 26",
    "Mockup 27": "موك أب 27",
    "Mockup 28": "موك أب 28",
    "Mockup 29": "موك أب 29",
    "Mockup 30": "موك أب 30",
    "Mockup 31": "موك أب 31",
    "Mockup 32": "موك أب 32",
    "Mockup 33": "موك أب 33",
    "Mockup 34": "موك أب 34",
    "Mockup 35": "موك أب 35",
    "Mockup 36": "موك أب 36",
    "Mockup 37": "موك أب 37",
    "Mockup 38": "موك أب 38",
    "Mockup 39": "موك أب 39",
    "Mockup 40": "موك أب 40",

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
        title: "أحمد صلاح رشدي — مصمم جرافيك وموشن جرافيك | الرياض",
        description: "أحمد صلاح رشدي، مصمم جرافيك وموشن جرافيك ومدير تصميم في الرياض، بخبرة مهنية في السعودية ومصر منذ عام 2016 في الهوية البصرية والتواصل البصري والإعلان الرقمي وتصميم المطبوعات وإنتاج الفيديو.",
        ogTitle: "أحمد صلاح رشدي | مصمم جرافيك وموشن جرافيك",
        ogDescription: "ملف أعمال أحمد صلاح رشدي: هوية بصرية وتواصل بصري وحملات رقمية ومطبوعات وموشن جرافيك في السعودية."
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
    },
    print: {
      ar: {
        title: "المطبوعات والتغليف — أحمد صلاح رشدي",
        description: "تصميم المطبوعات والتغليف والهوية لأحمد صلاح رشدي."
      }
    },
    mockups: {
      ar: {
        title: "الموك أب — أحمد صلاح رشدي",
        description: "عروض موك أب مؤسسية وتعليمية لأحمد صلاح رشدي."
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
    if (file.indexOf("print") === 0) return "print";
    if (file.indexOf("mockups") === 0) return "mockups";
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
