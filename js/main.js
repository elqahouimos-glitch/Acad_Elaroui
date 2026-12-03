// انتظار اكتمال تحميل هيكل الصفحة بالكامل
document.addEventListener("DOMContentLoaded", () => {
  // الإمساك بزر القائمة المنسدلة للأقسام
  const dropdownBtn = document.getElementById("categoriesDropdownBtn");
  // الإمساك بالقائمة المنسدلة نفسها
  const dropdownMenu = document.getElementById("categoriesDropdownMenu");
  // الإمساك بزر قائمة الهاتف (الهامبرغر)
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  // الإمساك بقائمة الروابط الرئيسية
  const navLinks = document.getElementById("navLinks");

  // رسم أيقونة الثلاث شرطات بصيغة SVG المدمجة
  const barsIconSvg = `
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  `;

  // رسم أيقونة الإغلاق (X) بصيغة SVG المدمجة
  const closeIconSvg = `
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  `;

  // وضع أيقونة الثلاث شرطات داخل زر الهاتف تلقائياً في جميع الصفحات
  if (mobileMenuBtn) {
    mobileMenuBtn.innerHTML = barsIconSvg;
  }

  // التحكم في فتح وإغلاق القائمة المنسدلة للأقسام
  if (dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdownMenu.classList.toggle("show");
    });

    document.addEventListener("click", () => {
      dropdownMenu.classList.remove("show");
    });
  }

  // التحكم في فتح وإغلاق قائمة الهاتف وتبديل الأيقونة
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-open");
      if (navLinks.classList.contains("mobile-open")) {
        mobileMenuBtn.innerHTML = closeIconSvg;
      } else {
        mobileMenuBtn.innerHTML = barsIconSvg;
      }
    });
  }
});
