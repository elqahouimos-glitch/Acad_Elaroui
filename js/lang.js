const LANGUAGE_KEY = "elaroui_lang";

const translations = {
  en: {
    "title.home": "ELAROUI Academy - Home",
    "title.courses": "ELAROUI Academy - Courses",
    "title.about": "ELAROUI Academy - About",
    "title.contact": "ELAROUI Academy - Contact",
    "title.login": "ELAROUI Academy - Sign In",
    "nav.home": "Home",
    "nav.courses": "Courses",
    "nav.categories": "Categories",
    "nav.allCategories": "All Categories",
    "nav.webDevelopment": "Web Development",
    "nav.graphicDesign": "Graphic Design",
    "nav.developerTools": "Developer Tools",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.signIn": "Sign In",
    "nav.logout": "Logout",
    "nav.greeting": "Hello, {name}",
    "nav.changeLanguage": "Change language",
    "nav.toggleMenu": "Toggle Menu",
    "cart.selectedCourses": "Selected Courses",
    "home.heroTitle": 'Welcome to <span class="hero-highlight">ELAROUI</span> Academy',
    "home.heroDescription": "Discover a modern learning platform designed to help you master web development and graphic design from scratch. Build real-world projects step by step with practical lessons tailored for beginners and aspiring creators.",
    "home.exploreCourses": "Explore Courses",
    "about.title": "About <span>ELAROUI</span> Academy",
    "about.subtitle": "Empowering beginners and creators with practical, hands-on skills in web development and design.",
    "about.practicalTitle": "Practical Learning",
    "about.practicalText": "Learn by building real projects step by step rather than memorizing dry theory.",
    "about.beginnerTitle": "Beginner Friendly",
    "about.beginnerText": "Clear explanations designed specifically for students starting their tech journey.",
    "about.communityTitle": "Community Driven",
    "about.communityText": "Continuous support and modern curricula updated with the latest industry tools.",
    "about.browseCourses": "Browse Our Courses",
    "contact.title": "Contact <span>Us</span>",
    "contact.subtitle": "Have a question about a course or need guidance? Send us a message anytime.",
    "contact.getInTouch": "Get in Touch",
    "contact.help": "We are always happy to help you choose the right learning path.",
    "contact.location": "Mohamadia, Morocco",
    "contact.name": "Your Full Name",
    "contact.email": "Your Email Address",
    "contact.message": "Write your message here...",
    "contact.send": "Send Message",
    "contact.sentTitle": "Message Sent!",
    "contact.sentText": "Thank you for reaching out. We will get back to you soon.",
    "contact.sendAnother": "Send Another Message",
    "courses.search": "Search for a course",
    "courses.allLevels": "All Levels",
    "courses.beginner": "Beginner",
    "courses.intermediate": "Intermediate",
    "courses.general": "General",
    "courses.noResults": "No courses match your search criteria.",
    "courses.level.all": "All Levels",
    "courses.level.beginner": "Beginner",
    "courses.level.intermediate": "Intermediate",
    "courses.lessons": "Lessons",
    "courses.enroll": "Enroll Now",
    "courses.added": "✓ Added",
    "courses.hours": "Hours",
    "currency": "DH",
    "footer.copyright": "Copyright © 2026 Elaroui Website",
    "footer.privacy": "Privacy Policy",
    "footer.contact": "Contact Us",
    "auth.welcome": "Welcome",
    "auth.back": "Back",
    "auth.create": "Create",
    "auth.account": "Account",
    "auth.signInSubtitle": "Sign in to access your enrolled courses and track your progress.",
    "auth.signUpSubtitle": "Create an account to access your courses and track your progress.",
    "auth.fullName": "Full Name",
    "auth.email": "Email Address",
    "auth.password": "Password",
    "auth.signIn": "Sign In",
    "auth.signUp": "Sign Up",
    "auth.switchToSignUp": "Don't have an account?",
    "auth.switchToSignIn": "Already have an account?",
    "auth.cancel": "Cancel / Back to Home",
    "cart.title": "Your Shopping Cart",
    "cart.description": "Review your selected courses before enrollment.",
    "cart.close": "Close cart",
    "cart.empty": "Your cart is currently empty",
    "cart.unknownCourse": "Course #{id}",
    "cart.priceUnavailable": "Price unavailable",
    "cart.remove": "Remove {title} from cart",
    "cart.total": "Total",
    "cart.complete": "Complete Enrollment",
    "cart.signInFirst": "Please sign in before completing your enrollment.",
    "cart.success": "Enrollment successful! You are enrolled in {count} {courses}.",
    "cart.course": "course",
    "cart.courses": "courses",
    "cart.open": "Open shopping cart, {count} courses, {total} DH",
  },
  ar: {
    "title.home": "أكاديمية العروي - الرئيسية",
    "title.courses": "أكاديمية العروي - الدورات",
    "title.about": "أكاديمية العروي - من نحن",
    "title.contact": "أكاديمية العروي - اتصل بنا",
    "title.login": "أكاديمية العروي - تسجيل الدخول",
    "nav.home": "الرئيسية",
    "nav.courses": "الدورات",
    "nav.categories": "التصنيفات",
    "nav.allCategories": "جميع التصنيفات",
    "nav.webDevelopment": "تطوير الويب",
    "nav.graphicDesign": "التصميم الجرافيكي",
    "nav.developerTools": "أدوات المطورين",
    "nav.about": "من نحن",
    "nav.contact": "اتصل بنا",
    "nav.signIn": "تسجيل الدخول",
    "nav.logout": "تسجيل الخروج",
    "nav.greeting": "مرحباً، {name}",
    "nav.changeLanguage": "تغيير اللغة",
    "nav.toggleMenu": "فتح القائمة",
    "cart.selectedCourses": "الدورات المختارة",
    "home.heroTitle": 'مرحباً بكم في <span class="hero-highlight">أكاديمية ELAROUI</span>',
    "home.heroDescription": "اكتشفوا منصة تعليمية حديثة تساعدكم على إتقان تطوير الويب والتصميم الجرافيكي من البداية. أنجزوا مشاريع واقعية خطوة بخطوة من خلال دروس عملية مصممة للمبتدئين والمبدعين الطموحين.",
    "home.exploreCourses": "استكشفوا الدورات",
    "about.title": "عن أكاديمية <span>العروي</span>",
    "about.subtitle": "نساعد المبتدئين والمبدعين على اكتساب مهارات عملية في تطوير الويب والتصميم.",
    "about.practicalTitle": "تعلم تطبيقي",
    "about.practicalText": "تعلّموا من خلال تنفيذ مشاريع واقعية خطوة بخطوة بدلاً من حفظ النظريات المجردة.",
    "about.beginnerTitle": "مناسبة للمبتدئين",
    "about.beginnerText": "شروحات واضحة صُممت خصيصاً للطلاب في بداية رحلتهم التقنية.",
    "about.communityTitle": "مجتمع داعم",
    "about.communityText": "دعم مستمر ومناهج حديثة تُحدّث بأحدث أدوات المجال.",
    "about.browseCourses": "تصفحوا دوراتنا",
    "contact.title": "تواصلوا <span>معنا</span>",
    "contact.subtitle": "هل لديكم سؤال عن إحدى الدورات أو تحتاجون إلى إرشاد؟ أرسلوا إلينا في أي وقت.",
    "contact.getInTouch": "يسعدنا تواصلكم",
    "contact.help": "يسعدنا دائماً مساعدتكم في اختيار المسار التعليمي المناسب.",
    "contact.location": "المحمدية، المغرب",
    "contact.name": "الاسم الكامل",
    "contact.email": "البريد الإلكتروني",
    "contact.message": "اكتبوا رسالتكم هنا...",
    "contact.send": "إرسال الرسالة",
    "contact.sentTitle": "تم إرسال الرسالة!",
    "contact.sentText": "شكراً لتواصلكم معنا. سنرد عليكم قريباً.",
    "contact.sendAnother": "إرسال رسالة أخرى",
    "courses.search": "ابحث عن دورة",
    "courses.allLevels": "جميع المستويات",
    "courses.beginner": "مبتدئ",
    "courses.intermediate": "متوسط",
    "courses.general": "عام",
    "courses.noResults": "لا توجد دورات تطابق معايير البحث.",
    "courses.level.all": "جميع المستويات",
    "courses.level.beginner": "مبتدئ",
    "courses.level.intermediate": "متوسط",
    "courses.lessons": "درساً",
    "courses.enroll": "سجل الآن",
    "courses.added": "✓ تمت الإضافة",
    "courses.hours": "ساعة",
    "currency": "درهم",
    "footer.copyright": "حقوق النشرمحفوضة © 2026 موقع العروي",
    "footer.privacy": "سياسة الخصوصية",
    "footer.contact": "اتصل بنا",
    "auth.welcome": "مرحباً بعودتكم",
    "auth.back": "",
    "auth.create": "إنشاء",
    "auth.account": "حساب",
    "auth.signInSubtitle": "سجلوا الدخول للوصول إلى دوراتكم ومتابعة تقدمكم.",
    "auth.signUpSubtitle": "أنشئوا حساباً للوصول إلى الدورات ومتابعة تقدمكم.",
    "auth.fullName": "الاسم الكامل",
    "auth.email": "البريد الإلكتروني",
    "auth.password": "كلمة المرور",
    "auth.signIn": "تسجيل الدخول",
    "auth.signUp": "إنشاء حساب",
    "auth.switchToSignUp": "ليس لديكم حساب؟",
    "auth.switchToSignIn": "لديكم حساب بالفعل؟",
    "auth.cancel": "إلغاء / العودة إلى الرئيسية",
    "cart.title": "سلة الدورات",
    "cart.description": "راجعوا الدورات المختارة قبل التسجيل.",
    "cart.close": "إغلاق السلة",
    "cart.empty": "السلة فارغة حالياً",
    "cart.unknownCourse": "الدورة رقم {id}",
    "cart.priceUnavailable": "السعر غير متوفر",
    "cart.remove": "إزالة {title} من السلة",
    "cart.total": "الإجمالي",
    "cart.complete": "إتمام التسجيل",
    "cart.signInFirst": "يرجى تسجيل الدخول قبل إتمام التسجيل في الدورات.",
    "cart.success": "تم التسجيل بنجاح! تم تسجيلكم في {count} {courses}.",
    "cart.course": "دورة",
    "cart.courses": "دورات",
    "cart.open": "فتح سلة التسوق، {count} دورة، {total} درهم",
  },
};

function getLanguage() {
  const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
  return savedLanguage === "ar" ? "ar" : "en";
}

function langText(key, values = {}) {
  let text = translations[getLanguage()][key] || translations.en[key] || key;
  Object.keys(values).forEach((name) => {
    text = text.split(`{${name}}`).join(values[name]);
  });
  return text;
}

function applyLanguage() {
  const language = getLanguage();
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = langText(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = langText(element.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = langText(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = langText(element.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute(
      "aria-label",
      langText(element.dataset.i18nAriaLabel),
    );
  });

  const toggleButton = document.getElementById("langToggleBtn");
  if (toggleButton) {
    toggleButton.textContent = language === "ar" ? "EN" : "عربي";
    toggleButton.setAttribute("aria-label", langText("nav.changeLanguage"));
  }
}

window.langText = langText;
window.getLanguage = getLanguage;
window.applyLanguage = applyLanguage;
localStorage.setItem(LANGUAGE_KEY, getLanguage());
applyLanguage();

document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("langToggleBtn");
  if (toggleButton) {
    toggleButton.addEventListener("click", () => {
      localStorage.setItem(LANGUAGE_KEY, getLanguage() === "ar" ? "en" : "ar");
      applyLanguage();
      document.dispatchEvent(new Event("elaroui:languagechange"));
    });
  }
});
