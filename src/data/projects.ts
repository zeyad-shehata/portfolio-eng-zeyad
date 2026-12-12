import { ProjectItem } from './types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rovi-kitchen',
    code: 'PRJ-01',
    title: { en: 'Rovi Kitchen', ar: 'روفي كيتشن — Rovi Kitchen' },
    tagline: { en: 'Syrian Grill • Shawarma • Strips — طعم سوري على أصوله', ar: 'مشويات سوري • شاورما • ستريبس — طعم سوري على أصوله' },
    category: 'featured',
    featured: true,
    status: { en: 'Handover & Security Hardened', ar: 'مكتمل ومُحصّن أمنياً' },
    statusTone: 'verified',
    commitRef: 'cb1090b (post-handover 3093720)',
    shortDescription: {
      en: 'Real-time Syrian restaurant ordering platform and live admin operations dashboard engineered for Galala University campus launch.',
      ar: 'منصة طلبات حية ولوحة تحكم تشغيلية لمطعم سوري (مشويات وشاورما وستريبس) مصممة للإطلاق داخل الحرم الجامعي بجامعة الجلالة.',
    },
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Firebase Firestore', 'Cloud Functions', 'Lucide', 'LocalStorage Fallback'],
    caseStudy: {
      challenge: {
        en: 'Campus food ordering needed fast Arabic-first UX, reliable checkout without duplicate orders during flaky mobile connections, secure guest order tracking without forcing account creation, and an instant admin workflow.',
        ar: 'احتاجت تجربة الطلب داخل الحرم الجامعي إلى واجهة عربية سريعة، وعملية إتمام طلب تمنع التكرار عند ضعف الشبكة، وتتبع آمن للطلب دون إجبار العميل على إنشاء حساب، مع لوحة إدارة فورية.',
      },
      solution: {
        en: 'Engineered a full-stack React + Firebase platform with authoritative server-side pricing validation, 24-hour idempotent checkout, cryptographically hashed guest tracking links, and a real-time Firestore admin dashboard.',
        ar: 'تطوير منصة متكاملة بـ React و Firebase تتحقق من الأسعار على الخادم (Cloud Functions)، مع حماية ضد الطلبات المكررة لمدة 24 ساعة، وروابط تتبع مشفّرة للضيوف، ولوحة إدارة لحظية عبر Firestore.',
      },
      architecture: [
        { en: 'Authoritative Cloud Function (submitOrder, europe-west1) recalculating cart totals & store open status', ar: 'دالة سحابية (submitOrder في europe-west1) لإعادة احتساب الأسعار والتحقق من حالة المطعم' },
        { en: '256-bit CSPRNG guest tracking tokens (ROVI-TK-...) stored as SHA-256 hashes with masked PII', ar: 'رموز تتبع آمنة 256-bit (ROVI-TK-...) محفوظة بتشفير SHA-256 مع إخفاء البيانات الشخصية' },
        { en: 'Real-time Firestore onSnapshot admin stream with dashboard-only alerts, Africa/Cairo date filters, and RBAC custom claims', ar: 'تحديث لحظي للطلبات عبر Firestore onSnapshot مع تنبيهات داخل لوحة التحكم وفلترة بتوقيت القاهرة وصلاحيات RBAC' },
        { en: 'LocalStorage resilience fallback and fail-closed authentication hardened in commit cb1090b', ar: 'آلية حفظ احتياطية عبر LocalStorage وتحصين كامل للمصادقة في التحديث cb1090b' },
      ],
      contribution: {
        en: 'End-to-end product architecture, Arabic RTL responsive UI, real-time Firestore & Cloud Functions integration, security hardening, and handover documentation.',
        ar: 'المعمارية الكاملة للمنتج، وتصميم الواجهة العربية RTL، وربط Firestore و Cloud Functions، والتحصين الأمني، وتوثيق التسليم.',
      },
      verifiedResults: {
        en: 'Verified through automated emulator runtime suites, real-browser customer-to-admin E2E checks, and post-handover security hardening (commit cb1090b following handover 3093720).',
        ar: 'تم التحقق عبر اختبارات المحاكي واختبارات المتصفح الكاملة من العميل إلى الإدارة، مع تحديثات تحصين أمني لاحقة للتسليم (cb1090b بعد 3093720).',
      },
    },
  },
  {
    id: 'serpantinum-linux',
    code: 'PRJ-02',
    title: { en: 'Serpantinum — Ubuntu / Multi-Distro Ultimate Edition', ar: 'سيربانتينوم — بيئة لينكس Hyprland و Quickshell' },
    tagline: { en: 'Open-Source C++23 Hyprland Plugins & Qt6/QML Desktop Ecosystem', ar: 'نظام سطح مكتب مفتوح المصدر بإضافات C++23 و Qt6/QML' },
    category: 'featured',
    featured: true,
    status: { en: 'Open-Source Systems Release', ar: 'إصدار أنظمة مفتوح المصدر' },
    statusTone: 'verified',
    shortDescription: {
      en: 'Turnkey Hyprland + Quickshell Linux desktop ecosystem featuring native C++23 plugins (hypr-snapzones, hypr-minimize), custom Qt6/QML modules, multi-distro installer, GPU auto-detection, serp-ctl CLI, and EN/AR + OCR support.',
      ar: 'بيئة سطح مكتب متكاملة مبنية على Hyprland و Quickshell تشمل إضافات أصلية بلغة C++23 (hypr-snapzones و hypr-minimize)، ووحدات Qt6/QML مخصصة، ومثبّت متعدد التوزيعات مع كشف تلقائي لكروت الشاشة وأداة serp-ctl ودعم عربي/إنجليزي و OCR.',
    },
    techStack: ['C++23', 'Hyprland Plugins', 'Qt6 / QML', 'Quickshell', 'Bash / Linux', 'Multi-Distro CLI', 'OCR'],
    caseStudy: {
      challenge: {
        en: 'Wayland tiling window managers like Hyprland offer extreme speed but require hours of manual configuration across distros, lack native snap-zone & minimize workflows, and rarely ship with bilingual EN/AR + OCR ergonomics.',
        ar: 'مديرو النوافذ على Wayland مثل Hyprland يتميزون بالسرعة الفائقة لكنهم يتطلبون ساعات من الإعداد اليدوي عبر التوزيعات ويفتقرون لتجربة سلسة لتقسيم النوافذ والتصغير ودعم العربية و OCR.',
      },
      solution: {
        en: 'Built an open-source turnkey desktop ecosystem extending ilyamiro/serpantinum with native C++23 Hyprland plugins, custom Quickshell (Qt6/QML) modules, automated hardware/GPU detection, and a unified serp-ctl CLI.',
        ar: 'تطوير بيئة متكاملة مفتوحة المصدر مبنية على ilyamiro/serpantinum مع إضافات C++23 أصلية لـ Hyprland ووحدات Qt6/QML ومثبت تلقائي ذكي وأداة إدارة موحدة serp-ctl.',
      },
      architecture: [
        { en: 'Native C++23 Hyprland plugins: hypr-snapzones & hypr-minimize', ar: 'إضافات أصلية بلغة C++23 لـ Hyprland: hypr-snapzones و hypr-minimize' },
        { en: 'Custom Quickshell (Qt6/QML) visual modules: snap-zones & ubuntu-overview', ar: 'وحدات Quickshell (Qt6/QML) مخصصة: snap-zones و ubuntu-overview' },
        { en: 'Multi-distro automated installer supporting Ubuntu 24.04/26.04 LTS, Debian, Arch, and Fedora with GPU/hardware detection', ar: 'مثبت آلي متعدد التوزيعات يدعم Ubuntu 24.04/26.04 LTS و Debian و Arch و Fedora مع كشف تلقائي للعتاد وكروت الشاشة' },
        { en: 'Unified serp-ctl CLI plus built-in English/Arabic bilingual support and OCR', ar: 'أداة serp-ctl لإدارة النظام مع دعم ثنائي اللغة (عربي/إنجليزي) واستخراج النصوص OCR' },
      ],
      contribution: {
        en: 'Systems architecture, C++23 plugin engineering, Qt6/QML shell modules, multi-distro Linux installation automation, and bilingual/OCR integration.',
        ar: 'هندسة الأنظمة، برمجة إضافات C++23، تطوير وحدات Qt6/QML، أتمتة التثبيت على توزيعات لينكس، ودمج العربية و OCR.',
      },
      verifiedResults: {
        en: 'Published and showcased on LinkedIn as an open-source multi-distro Linux desktop ecosystem.',
        ar: 'منشور وموثق على LinkedIn كمشروع أنظمة لينكس مفتوح المصدر متعدد التوزيعات.',
      },
    },
  },
  {
    id: 'calmera',
    code: 'PRJ-03',
    title: { en: 'Calmera / Kalemera', ar: 'كالميرا — Calmera / Kalemera' },
    tagline: { en: 'Full-Stack Restaurant Management & Commerce Platform', ar: 'منصة ويب متكاملة لإدارة المطاعم والتجارة' },
    category: 'fullstack',
    featured: true,
    status: { en: 'Public Frontend Live', ar: 'الواجهة العامة متاحة' },
    statusTone: 'live',
    githubUrl: 'https://github.com/zeyad-shehata/kalemera-project',
    liveUrl: 'https://frontend-ten-mu-65.vercel.app',
    liveNote: {
      en: 'Public frontend live on Vercel (legacy calmera.runasp.net backend currently offline with HTTP 503).',
      ar: 'الواجهة العامة تعمل على Vercel (الخادم السابق calmera.runasp.net متوقف حالياً برمز 503).',
    },
    shortDescription: {
      en: 'Full-stack commerce & restaurant management application covering menu/category workflows, search, cart & checkout, RBAC, ratings/reviews, responsive Arabic RTL usability, and security auditing.',
      ar: 'تطبيق ويب متكامل لإدارة المطاعم والتجارة يغطي القوائم والتصنيفات، البحث، السلة والدفع، صلاحيات RBAC، التقييمات، واجهة عربية RTL متجاوبة، والتدقيق الأمني.',
    },
    techStack: ['C# / .NET', 'TypeScript', 'Python', 'HTML5 & CSS3', 'RBAC & Orders', 'Security Auditing'],
    caseStudy: {
      challenge: {
        en: 'Deliver cohesive restaurant commerce and store-operations workflows while hardening administrative boundaries, RBAC permissions, and Arabic RTL responsiveness.',
        ar: 'تقديم مسارات تجارة وتشغيل متماسكة للمطعم مع تأمين حدود لوحة الإدارة وصلاحيات RBAC وتجربة عربية RTL متجاوبة.',
      },
      solution: {
        en: 'Built responsive TypeScript/HTML5/CSS3 interfaces integrated with C#/.NET and Python backend workflows for menus, search, cart/checkout, customer orders, ratings, and RBAC.',
        ar: 'تطوير واجهات TypeScript و HTML5/CSS3 متجاوبة مرتبطة بواجهات خلفية بـ C#/.NET و Python للقوائم والبحث والطلبات والتقييمات وصلاحيات RBAC.',
      },
      architecture: [
        { en: 'Menu/category management, live search, cart & checkout, and ratings/reviews workflows', ar: 'إدارة القوائم والتصنيفات، البحث الفوري، السلة وإتمام الطلب، ونظام التقييمات' },
        { en: 'Backend API integration spanning C#/.NET and Python implementations with database persistence', ar: 'تكامل خلفي عبر C#/.NET و Python مع قواعد البيانات لإدارة العملاء والطلبات' },
        { en: 'RBAC & security audit reviews ensuring administrative routes and private user data stay protected', ar: 'صلاحيات RBAC ومراجعات أمنية لضمان حماية المسارات الإدارية وبيانات المستخدمين' },
      ],
      contribution: {
        en: 'Full-stack workflow development, TypeScript/CSS & Arabic RTL UI/UX, RBAC & order management, and security auditing.',
        ar: 'تطوير مسارات Full-Stack، واجهات TypeScript/CSS ودعم RTL، إدارة الصلاحيات والطلبات، والتدقيق الأمني.',
      },
      verifiedResults: {
        en: 'Public source repository published on GitHub and public frontend accessible via Vercel; administrative routes remain strictly private.',
        ar: 'المستودع العام منشور على GitHub والواجهة العامة متاحة على Vercel، مع إبقاء المسارات الإدارية محمية.',
      },
    },
  },
  {
    id: 'cv-embedded',
    code: 'PRJ-04',
    title: { en: 'Computer Vision & Arduino Embedded Systems', ar: 'الرؤية الحاسوبية والأنظمة المدمجة (CV & Arduino)' },
    tagline: { en: 'Body/Hand Tracking in Python & Arduino Fire-Alarm Hardware', ar: 'تتبع الجسم واليد بـ Python ونظام إنذار حريق بـ Arduino' },
    category: 'ai-ml',
    featured: true,
    status: { en: 'Verified CV & Hardware', ar: 'مشروع AI وعتاد موثّق' },
    statusTone: 'academic',
    shortDescription: {
      en: 'Applied Python Computer Vision projects for real-time body tracking and hand tracking, paired with an academic Arduino microcontroller fire-alarm system.',
      ar: 'مشاريع تطبيقية في الرؤية الحاسوبية بـ Python لتتبع حركة الجسم واليد لحظياً، إلى جانب نظام أكاديمي لإنذار الحريق مبني على متحكمات Arduino وتكامل العتاد.',
    },
    techStack: ['Python', 'Computer Vision', 'Body Tracking', 'Hand Tracking', 'Arduino', 'Hardware Integration'],
    caseStudy: {
      challenge: {
        en: 'Bridge software intelligence with physical-world sensing — from real-time human pose/hand landmark detection in video streams to deterministic microcontroller safety triggers.',
        ar: 'ربط الذكاء البرمجي بالاستشعار الفيزيائي — من تتبع حركة الجسم واليد لحظياً عبر الفيديو إلى استجابات أمان دقيقة على المتحكمات الدقيقة.',
      },
      solution: {
        en: 'Developed Python Computer Vision prototypes for body and hand tracking alongside an Arduino-based fire-alarm system combining sensor readout, microcontroller logic, and alert actuation.',
        ar: 'تطوير نماذج رؤية حاسوبية بـ Python لتتبع الجسم واليد إلى جانب نظام إنذار حريق بـ Arduino يجمع بين قراءة الحساسات وبرمجة المتحكم الدقيق وتشغيل التنبيه.',
      },
      architecture: [
        { en: 'Python Computer Vision pipeline for real-time Body Tracking and Hand Tracking', ar: 'مسار رؤية حاسوبية بـ Python لتتبع الجسم واليد لحظياً' },
        { en: 'Academic Arduino fire-alarm microcontroller programming & sensor hardware integration', ar: 'برمجة متحكم Arduino لنظام إنذار حريق وتكامله مع الحساسات والعتاد' },
      ],
      contribution: {
        en: 'Python CV implementation, Arduino firmware programming, and hardware-sensor integration.',
        ar: 'تطوير أكواد الرؤية الحاسوبية بـ Python وبرمجة متحكم Arduino وتكامل الحساسات.',
      },
      verifiedResults: {
        en: 'Documented in Zeyad’s LinkedIn Featured Resume and Galala University practical engineering portfolio.',
        ar: 'موثّق في السيرة الذاتية الرسمية على LinkedIn والأعمال الهندسية بجامعة الجلالة.',
      },
    },
  },
  {
    id: 'ml-nlp-lab',
    code: 'PRJ-05',
    title: { en: 'Machine Learning & Bilingual NLP Lab', ar: 'مختبر تعلم الآلة ومعالجة اللغات الطبيعية (ML & NLP)' },
    tagline: { en: 'Galala University AIAS Practical Engineering', ar: 'تطبيقات عملية — كلية علوم الذكاء الاصطناعي بجامعة الجلالة' },
    category: 'ai-ml',
    status: { en: 'Academic Engineering', ar: 'تطبيق أكاديمي عملي' },
    statusTone: 'academic',
    shortDescription: {
      en: 'Hands-on AIAS coursework combining supervised ML model training workflows, graph/search algorithms (BFS, DFS, A*, Greedy), and a 100-cell bilingual Arabic/English NLP notebook.',
      ar: 'أعمال تطبيقية في علوم الذكاء الاصطناعي تجمع بين تدريب نماذج تعلم الآلة وخوارزميات البحث (BFS، DFS، A*، Greedy) ودفتر برمجي من 100 خلية لمعالجة النصوص العربية والإنجليزية.',
    },
    techStack: ['Python', 'Jupyter Notebook', 'Machine Learning', 'NLP & Regex', 'BFS / DFS / A*', 'AWS Athena & Glue'],
    caseStudy: {
      challenge: {
        en: 'Bridge theoretical AI coursework with practical data preprocessing, model training pipelines, and accurate multilingual text extraction across mixed Arabic, Arabic-Indic numerals, and English corpora.',
        ar: 'ربط الدراسة النظرية للذكاء الاصطناعي بالتنفيذ العملي لتجهيز البيانات وتدريب النماذج ومعالجة النصوص المختلطة بين العربية والأرقام العربية الهندية والإنجليزية.',
      },
      solution: {
        en: 'Implemented structured model training exercises alongside an analytical 100-cell Python/Jupyter NLP notebook comparing ASCII vs. Unicode token boundaries, regex edge cases, and bilingual pattern matching.',
        ar: 'تنفيذ تجارب عملية لتدريب النماذج إلى جانب دفتر Jupyter تحليلي من 100 خلية يقارن قواعد الترميز Unicode و ASCII ويعالج تحديات استخراج الأنماط في النصوص المختلطة.',
      },
      architecture: [
        { en: 'Model training & evaluation workflows from AIAS Machine Learning coursework', ar: 'مسارات تدريب وتقييم النماذج ضمن مقرر تعلم الآلة' },
        { en: '100-cell bilingual Arabic-English NLP engineering notebook (NlpTask2.ipynb) with documented failure-mode analyses', ar: 'دفتر هندسي من 100 خلية لمعالجة اللغات الطبيعية (NlpTask2.ipynb) مع تحليل الحالات الحدية' },
        { en: 'Strict scientific integrity: no fabricated accuracy benchmarks or synthetic metrics', ar: 'التزام تام بالأمانة العلمية دون اختلاق نسب دقة أو أرقام غير موثقة' },
      ],
      contribution: {
        en: 'Authored notebooks, implemented preprocessing & regex/tokenization logic, executed model training labs, and documented technical explanations.',
        ar: 'كتابة الأكواد والدفاتر البرمجية، وتنفيذ منطق معالجة النصوص وتدريب النماذج، وتوثيق التحليل التقني.',
      },
      verifiedResults: {
        en: 'Verified locally in Galala University AIAS study artifacts (NlpTask2.ipynb & ML coursework).',
        ar: 'موثّق ضمن الأعمال الدراسية الفعلية في كلية علوم الذكاء الاصطناعي بجامعة الجلالة.',
      },
    },
  },
  {
    id: 'robotics-championship',
    code: 'PRJ-06',
    title: { en: 'Galala University Robotics Software', ar: 'البرمجة لفريق الروبوتات — جامعة الجلالة' },
    tagline: { en: '2nd Place — Banha University 2nd Robotics Championship', ar: 'المركز الثاني — بطولة جامعة بنها الثانية للروبوتات' },
    category: 'academic',
    featured: true,
    status: { en: '2nd Place Award', ar: 'المركز الثاني (جائزة رسمية)' },
    statusTone: 'verified',
    shortDescription: {
      en: 'Software Developer contribution for Galala University’s competitive robotics team, earning Second Place among ~30 teams from 10+ Egyptian universities.',
      ar: 'المساهمة كمطور برمجيات لفريق الروبوتات بجامعة الجلالة، وتحقيق المركز الثاني بين نحو 30 فريقاً من أكثر من 10 جامعات مصرية.',
    },
    techStack: ['Robotics Software', 'Problem Solving', 'Team Engineering', 'Testing & Calibration'],
    caseStudy: {
      challenge: {
        en: 'Compete under strict time and arena constraints against ~30 university teams across Egypt, requiring reliable software behavior integrated tightly with hardware.',
        ar: 'المنافسة تحت ضغط الوقت وقيود حلبة الاختبار أمام قرابة 30 فريقاً جامعياً من أنحاء مصر، مع ضمان استقرار البرمجيات وتكاملها مع العتاد.',
      },
      solution: {
        en: 'Collaborated with the Galala University robotics squad, taking ownership of software-side logic, iterative testing, and competition-day debugging.',
        ar: 'العمل ضمن فريق جامعة الجلالة للروبوتات بالتركيز على الجانب البرمجي، والاختبار المتكرر، وحل الأعطال اللحظية أثناء البطولة.',
      },
      architecture: [
        { en: 'Software-side control and logic contribution within a multidisciplinary robotics team', ar: 'مساهمة برمجية ضمن فريق هندسي متعدد التخصصات' },
        { en: 'Iterative live testing and troubleshooting prior to and during championship rounds', ar: 'اختبار ميداني متكرر ومعالجة الأعطال قبل وأثناء جولات البطولة' },
      ],
      contribution: {
        en: 'Software Developer for the Galala University robotics team.',
        ar: 'مطور برمجيات ضمن فريق جامعة الجلالة في البطولة.',
      },
      verifiedResults: {
        en: 'Awarded 2nd Place at Banha University Second Robotics Championship (~30 teams, 10+ Egyptian universities).',
        ar: 'تحقيق المركز الثاني في بطولة جامعة بنها الثانية للروبوتات بمشاركة قرابة 30 فريقاً من أكثر من 10 جامعات مصرية.',
      },
    },
  },
  {
    id: 'automithion-pipeline',
    code: 'PRJ-07',
    title: { en: 'Engineering Verification & Orchestration Pipeline', ar: 'منظومة تنسيق والتحقق الهندسي الآلي' },
    tagline: { en: 'Git Worktree Isolation & Automated Review Gates', ar: 'عزل فروع العمل والتحقق الآلي ومراجعة الشيفرة' },
    category: 'fullstack',
    status: { en: 'Local Engineering System', ar: 'نظام هندسي محلي مُختبر' },
    statusTone: 'verified',
    shortDescription: {
      en: 'An automated engineering orchestration runner combining isolated Git worktrees, CLI task dispatch, automated Node test verification, and independent code review gates.',
      ar: 'منظومة أتمتة وتنسيق هندسي تجمع بين عزل فروع Git (Worktrees) وتوزيع المهام واختبارات Node الآلية وبوابات المراجعة المستقلة.',
    },
    techStack: ['Node.js', 'Git Worktrees', 'CLI Automation', 'Test Runners', 'Verification Audits'],
    caseStudy: {
      challenge: {
        en: 'Prevent unverified edits or concurrent agent collisions from corrupting main branches during automated software workflows.',
        ar: 'منع التعديلات غير المختبرة أو تعارضات التنفيذ المتزامن من التأثير على الفرع الرئيسي أثناء الأتمتة البرمجية.',
      },
      solution: {
        en: 'Built a staged verification harness using isolated Git worktrees, explicit task ledgers, automated regression tests, and independent diff review before commit acceptance.',
        ar: 'بناء بيئة تحقق مرحلية تعتمد على فروع عمل معزولة، وسجل مهام منظم، واختبارات تراجع آلية، ومراجعة مستقلة للتغييرات قبل الاعتماد.',
      },
      architecture: [
        { en: 'Isolated Git worktree execution leaving main branch untouched until gates pass', ar: 'تنفيذ معزول عبر Git Worktrees يحافظ على سلامة الفرع الرئيسي حتى اجتياز الفحوصات' },
        { en: 'Automated regression test execution and independent code-review verification stage', ar: 'تشغيل آلي لاختبارات التراجع متبوعاً بمرحلة مراجعة شيفرة مستقلة' },
      ],
      contribution: {
        en: 'System integration, pipeline verification script, and honest pass/partial/blocked acceptance reporting.',
        ar: 'تكامل النظام، وكتابة نص التحقق الآلي، وتوثيق تقارير القبول والفحص بشفافية.',
      },
      verifiedResults: {
        en: 'Verified end-to-end on disposable test repository with isolated branch commits and regression test assertions.',
        ar: 'تم التحقق من المنظومة عملياً على مستودع اختباري معزول مع نجاح اختبارات التراجع واعتماد الفروع.',
      },
    },
  },
  {
    id: 'medical-coordination',
    code: 'PRJ-08',
    title: { en: 'Medical Diagnosis Coordination System', ar: 'منظومة تنسيق التشخيص الطبي' },
    tagline: { en: 'Egyptian Healthcare AI & Architecture Concept', ar: 'تصور معماري لنظام رعاية صحية مصري' },
    category: 'concepts',
    status: { en: 'Product Concept', ar: 'تصور منتج (Concept)' },
    statusTone: 'concept',
    shortDescription: {
      en: 'A healthcare coordination concept linking six specialized diagnostic hospitals via National-ID patient profiles, clinics, pharmacies, and prescription validity warnings.',
      ar: 'تصور لمنظومة تنسيق طبي تربط 6 مستشفيات تشخيصية متخصصة عبر ملف مريض موحد بالرقم القومي، مع العيادات والصيدليات وتنبيهات الصلاحية.',
    },
    techStack: ['System Architecture', 'Healthcare AI Concept', 'National-ID Indexing', 'RBAC Design'],
    caseStudy: {
      challenge: {
        en: 'Fragmented diagnostic records across hospitals, clinics, and pharmacies lead to repeated tests, delayed care, and expired or conflicting prescriptions.',
        ar: 'تشتّت السجلات التشخيصية بين المستشفيات والعيادات والصيدليات يؤدي إلى تكرار الفحوصات وتأخر الرعاية وتعارض أو انتهاء صلاحية الوصفات.',
      },
      solution: {
        en: 'Designed a unified coordination blueprint centered on six specialized diagnostic hospitals, National-ID-indexed patient profiles, clinic/pharmacy portals, administrative oversight, and automated validity warnings.',
        ar: 'تصميم مخطط تنسيقي موحد يربط 6 مستشفيات تشخيصية متخصصة بملفات مرضى مفهرسة بالرقم القومي، مع بوابات للعيادات والصيدليات وإشراف إداري وتنبيهات صلاحية.',
      },
      architecture: [
        { en: 'Unified patient profile keyed by National ID across 6 specialized diagnostic hospitals', ar: 'ملف مريض موحد مرتبط بالرقم القومي عبر 6 مستشفيات تشخيصية متخصصة' },
        { en: 'Role-segmented modules for clinics, pharmacies, and administrative management', ar: 'وحدات منفصلة الصلاحيات للعيادات والصيدليات والإدارة' },
        { en: 'Automated validity warning rules for diagnostic reports and prescriptions', ar: 'قواعد تنبيه آلية لصلاحية التقارير التشخيصية والوصفات الطبية' },
      ],
      contribution: {
        en: 'Product concept design, workflow specification, and system architecture planning.',
        ar: 'ابتكار التصور الهندسي وتصميم مسارات العمل والمعمارية المقترحة.',
      },
      verifiedResults: {
        en: 'Presented transparently as a Product Concept & System Design — no live medical deployment or patient data.',
        ar: 'معروض بشفافية كتصور منتج وتصميم نظام — دون ادعاء نشر طبي فعلي أو استخدام بيانات مرضى.',
      },
    },
  },
  {
    id: 'tv-launcher-controller',
    code: 'PRJ-09',
    title: { en: 'TV Launcher & Phone Controller', ar: 'مشغّل تلفاز ذكي ومتحكم عبر الهاتف' },
    tagline: { en: 'Cross-Device Companion Experience Concept', ar: 'تصور لتجربة تحكم متكاملة بين التلفاز والهاتف' },
    category: 'concepts',
    status: { en: 'Product Concept', ar: 'تصور منتج (Concept)' },
    statusTone: 'concept',
    shortDescription: {
      en: 'Software product concept pairing a clean, low-friction smart TV launcher interface with a responsive companion smartphone controller.',
      ar: 'تصور لمنتج برمجي يجمع بين واجهة مشغّل تلفاز ذكي سلسة وتطبيق هاتف مرافق للتحكم السريع والكتابة والتنقل.',
    },
    techStack: ['Product Design', 'Cross-Device UX', 'Local Network Control Concept'],
    caseStudy: {
      challenge: {
        en: 'Traditional TV remotes make text entry, app switching, and media navigation slow and frustrating.',
        ar: 'أجهزة التحكم التقليدية للتلفاز تجعل الكتابة والتنقل بين التطبيقات والوسائط بطيئاً ومزعجاً.',
      },
      solution: {
        en: 'Conceptualized a minimal TV launcher paired with a companion phone controller for rapid navigation, keyboard input, and quick-launch shortcuts.',
        ar: 'تصور واجهة TV Launcher مبسطة مقترنة بمتحكم هاتفي سريع للوحة المفاتيح والتنقل والاختصارات الفورية.',
      },
      architecture: [
        { en: '10-foot UI design principles for TV readability and focus states', ar: 'مبادئ تصميم واجهات الشاشات الكبيرة لوضوح القراءة وحالات التركيز' },
        { en: 'Companion smartphone controller concept for low-latency navigation', ar: 'تصور تطبيق هاتف مرافق للتحكم منخفض التأخير' },
      ],
      contribution: {
        en: 'Product ideation, interaction concept, and cross-device workflow definition.',
        ar: 'تطوير الفكرة وتصميم تجربة التفاعل بين الجهازين.',
      },
      verifiedResults: {
        en: 'Presented transparently as a Software Product Concept.',
        ar: 'معروض بشفافية كتصور منتج برمجي (Concept).',
      },
    },
  },
  {
    id: 'offline-nursery-app',
    code: 'PRJ-10',
    title: { en: 'Offline Nursery Management App', ar: 'تطبيق إدارة حضانات يعمل دون إنترنت' },
    tagline: { en: 'Local-First Operations Concept', ar: 'تصور لتطبيق محلي (Offline-First)' },
    category: 'concepts',
    status: { en: 'Product Concept', ar: 'تصور منتج (Concept)' },
    statusTone: 'concept',
    shortDescription: {
      en: 'An offline-first management application concept tailored for nurseries operating in environments with unreliable internet connectivity.',
      ar: 'تصور لتطبيق إدارة حضانات يعمل بالكامل دون اتصال دائم بالإنترنت، مناسب لبيئات العمل ذات الشبكات غير المستقرة.',
    },
    techStack: ['Offline-First Design', 'Local Persistence Concept', 'Operations UX'],
    caseStudy: {
      challenge: {
        en: 'Small nurseries need dependable attendance, fee tracking, and daily records without losing access whenever internet connectivity drops.',
        ar: 'تحتاج الحضانات لإدارة الحضور والمصروفات والسجلات اليومية بموثوقية دون توقف العمل عند انقطاع الإنترنت.',
      },
      solution: {
        en: 'Scoped an offline-oriented desktop/mobile application architecture prioritizing local storage reliability and simple administrative workflows.',
        ar: 'تخطيط معمارية تطبيق محلي الأولوية (Offline-First) يعتمد على التخزين المحلي الموثوق وتبسيط المهام الإدارية اليومية.',
      },
      architecture: [
        { en: 'Local-first data persistence model for uninterrupted daily operations', ar: 'نموذج تخزين محلي يضمن استمرار العمليات اليومية دون انقطاع' },
        { en: 'Streamlined attendance, roster, and parent-communication record workflows', ar: 'مسارات مبسطة لتسجيل الحضور والبيانات والمتابعة اليومية' },
      ],
      contribution: {
        en: 'Problem framing, offline-first requirements, and application workflow concept.',
        ar: 'تحليل المشكلة وصياغة متطلبات العمل دون إنترنت وتصميم مسارات التطبيق.',
      },
      verifiedResults: {
        en: 'Presented transparently as an Application Concept.',
        ar: 'معروض بشفافية كتصور تطبيق (Concept).',
      },
    },
  },
];
