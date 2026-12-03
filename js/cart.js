// استرجاع أرقام الدورات المحفوظة في ذاكرة المتصفح أو إنشاء قائمة فارغة
let selectedCourseIds = JSON.parse(localStorage.getItem("elaroui_cart")) || [];

// دالة لتحديث أيقونة السلة والعداد والسعر في الشريط العلوي لجميع الصفحات
function updateCartUI() {
  // الإمساك بحاوية أيقونة السلة
  const iconBox = document.querySelector(".cart-icon-box");
  // الإمساك بعنصر عرض السعر
  const priceEl = document.getElementById("cartPrice");

  // إيقاف الدالة إذا لم توجد السلة في الصفحة
  if (!iconBox || !priceEl) return;

  // رسم أيقونة السلة بصيغة SVG واضحة مع دائرة العداد فوقها
  iconBox.innerHTML = `
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
    <span class="cart-count" id="cartCount">${selectedCourseIds.length}</span>
  `;

  // حساب السعر الإجمالي للدورات المختارة
  if (typeof coursesData !== "undefined") {
    const total = selectedCourseIds.reduce((sum, id) => {
      const course = coursesData.find((c) => c.id === id);
      return sum + (course ? course.price : 0);
    }, 0);
    priceEl.textContent = `${total} DH`;
    localStorage.setItem("elaroui_total", total);
  } else {
    const savedTotal = localStorage.getItem("elaroui_total") || 0;
    priceEl.textContent = `${savedTotal} DH`;
  }
}

// دالة إضافة أو حذف دورة من السلة
function toggleCourseInCart(courseId) {
  const index = selectedCourseIds.indexOf(courseId);
  if (index > -1) {
    selectedCourseIds.splice(index, 1);
  } else {
    selectedCourseIds.push(courseId);
  }
  localStorage.setItem("elaroui_cart", JSON.stringify(selectedCourseIds));
  updateCartUI();

  if (typeof renderCourses === "function") {
    renderCourses();
  }
}

// تشغيل الدالة فور تحميل الصفحة
document.addEventListener("DOMContentLoaded", updateCartUI);
