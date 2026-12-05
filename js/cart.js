const CART_KEY = "elaroui_cart";
const CART_DETAILS_KEY = "elaroui_cart_details";

function loadSelectedCourseIds() {
  const savedCart = localStorage.getItem(CART_KEY);
  if (!savedCart) return [];

  try {
    const courseIds = JSON.parse(savedCart);
    return Array.isArray(courseIds) ? courseIds : [];
  } catch (error) {
    console.error("Could not read the saved cart.", error);
    return [];
  }
}

let selectedCourseIds = loadSelectedCourseIds();
let cartModalOverlay;
let cartModalItems;
let cartModalTotal;
let cartModalSuccess;
let completeEnrollmentButton;
let lastFocusedElement;

function loadSavedCourseDetails() {
  const savedDetails = localStorage.getItem(CART_DETAILS_KEY);
  if (!savedDetails) return {};

  try {
    const details = JSON.parse(savedDetails);
    return details && typeof details === "object" && !Array.isArray(details)
      ? details
      : {};
  } catch (error) {
    console.error("Could not read the saved cart course details.", error);
    return {};
  }
}

function getCartCourseDetails() {
  const savedDetails = loadSavedCourseDetails();
  const catalog = typeof coursesData === "undefined" ? [] : coursesData;
  const details = {};

  selectedCourseIds.forEach((courseId) => {
    const course =
      catalog.find((item) => item.id === courseId) || savedDetails[courseId];
    if (!course || typeof course.title !== "string") return;

    const price = Number(course.price);
    if (!Number.isFinite(price)) return;

    details[courseId] = {
      title: course.title,
      price,
    };
  });

  localStorage.setItem(CART_DETAILS_KEY, JSON.stringify(details));
  return details;
}

function calculateCartTotal(details) {
  const hasAllCourseDetails = selectedCourseIds.every(
    (courseId) => details[courseId],
  );
  if (!hasAllCourseDetails) {
    const savedTotal = Number(localStorage.getItem("elaroui_total"));
    return Number.isFinite(savedTotal) ? savedTotal : 0;
  }

  return selectedCourseIds.reduce(
    (total, courseId) => total + details[courseId].price,
    0,
  );
}

function updateCartUI() {
  const details = getCartCourseDetails();
  const total = calculateCartTotal(details);
  const hasAllCourseDetails = selectedCourseIds.every(
    (courseId) => details[courseId],
  );
  const iconBox = document.querySelector(".cart-icon-box");
  const priceEl = document.getElementById("cartPrice");
  const cartWidget = document.querySelector(".cart-widget");

  if (hasAllCourseDetails) {
    localStorage.setItem("elaroui_total", total);
  }

  if (iconBox) {
    iconBox.innerHTML = `
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
      <span class="cart-count" id="cartCount">${selectedCourseIds.length}</span>
    `;
  } else {
    const countEl = document.getElementById("cartCount");
    if (countEl) countEl.textContent = selectedCourseIds.length;
  }

  if (priceEl) priceEl.textContent = `${total} DH`;

  if (cartWidget) {
    cartWidget.style.cursor = "pointer";
    cartWidget.setAttribute("role", "button");
    cartWidget.tabIndex = 0;
    cartWidget.setAttribute("aria-haspopup", "dialog");
    cartWidget.setAttribute("aria-controls", "cartModalOverlay");
    cartWidget.setAttribute(
      "aria-label",
      `Open shopping cart, ${selectedCourseIds.length} courses, ${total} DH`,
    );
  }

  renderCartModal();
}

function persistCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(selectedCourseIds));
  const details = getCartCourseDetails();
  const total = calculateCartTotal(details);
  if (selectedCourseIds.every((courseId) => details[courseId])) {
    localStorage.setItem("elaroui_total", total);
  }
}

function toggleCourseInCart(courseId) {
  const index = selectedCourseIds.indexOf(courseId);
  if (index > -1) {
    selectedCourseIds.splice(index, 1);
  } else {
    selectedCourseIds.push(courseId);
  }

  if (cartModalSuccess) cartModalSuccess.hidden = true;
  persistCart();
  updateCartUI();

  if (typeof renderCourses === "function") {
    renderCourses();
  }
}

function createCartModal() {
  cartModalOverlay = document.createElement("div");
  cartModalOverlay.className = "cart-modal-overlay";
  cartModalOverlay.id = "cartModalOverlay";
  cartModalOverlay.setAttribute("aria-hidden", "true");
  cartModalOverlay.innerHTML = `
    <section class="cart-modal" role="dialog" aria-modal="true" aria-labelledby="cartModalTitle">
      <header class="cart-modal-header">
        <div>
          <h2 id="cartModalTitle">Your Shopping Cart</h2>
          <p>Review your selected courses before enrollment.</p>
        </div>
        <button class="cart-modal-close" type="button" aria-label="Close cart">&times;</button>
      </header>
      <div class="cart-modal-body">
        <div class="cart-modal-items"></div>
        <p class="cart-modal-success" role="status" hidden></p>
      </div>
      <footer class="cart-modal-footer">
        <div class="cart-modal-total">
          <span>Total</span>
          <strong class="cart-modal-total-value"></strong>
        </div>
        <button class="cart-complete-btn" type="button">Complete Enrollment</button>
      </footer>
    </section>
  `;
  document.body.appendChild(cartModalOverlay);

  cartModalItems = cartModalOverlay.querySelector(".cart-modal-items");
  cartModalTotal = cartModalOverlay.querySelector(".cart-modal-total-value");
  cartModalSuccess = cartModalOverlay.querySelector(".cart-modal-success");
  completeEnrollmentButton =
    cartModalOverlay.querySelector(".cart-complete-btn");

  cartModalOverlay
    .querySelector(".cart-modal-close")
    .addEventListener("click", closeCartModal);
  cartModalOverlay.addEventListener("click", (event) => {
    if (event.target === cartModalOverlay) closeCartModal();
  });
  completeEnrollmentButton.addEventListener("click", completeEnrollment);
}

function renderCartModal() {
  if (!cartModalItems) return;

  const details = getCartCourseDetails();
  const total = calculateCartTotal(details);
  cartModalItems.replaceChildren();

  if (selectedCourseIds.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "cart-modal-empty";
    emptyMessage.textContent = "Your cart is currently empty";
    cartModalItems.appendChild(emptyMessage);
  } else {
    selectedCourseIds.forEach((courseId) => {
      const course = details[courseId];
      const title = course ? course.title : `Course #${courseId}`;
      const row = document.createElement("div");
      row.className = "cart-modal-item";

      const info = document.createElement("div");
      info.className = "cart-modal-item-info";
      const name = document.createElement("strong");
      name.textContent = title;
      const price = document.createElement("span");
      price.textContent = course ? `${course.price} DH` : "Price unavailable";
      info.append(name, price);

      const removeButton = document.createElement("button");
      removeButton.className = "cart-remove-btn";
      removeButton.type = "button";
      removeButton.textContent = "×";
      removeButton.setAttribute("aria-label", `Remove ${title} from cart`);
      removeButton.addEventListener("click", () =>
        toggleCourseInCart(courseId),
      );

      row.append(info, removeButton);
      cartModalItems.appendChild(row);
    });
  }

  cartModalTotal.textContent = `${total} DH`;
  completeEnrollmentButton.disabled = selectedCourseIds.length === 0;
}

function openCartModal() {
  if (!cartModalOverlay) return;

  lastFocusedElement = document.activeElement;
  cartModalOverlay.classList.add("is-open");
  cartModalOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderCartModal();
  cartModalOverlay.querySelector(".cart-modal-close").focus();
}

function closeCartModal() {
  if (!cartModalOverlay) return;

  cartModalOverlay.classList.remove("is-open");
  cartModalOverlay.setAttribute("aria-hidden", "true");
  document.body.style.removeProperty("overflow");
  if (lastFocusedElement) lastFocusedElement.focus();
}

function completeEnrollment() {
  if (selectedCourseIds.length === 0) return;

  if (!localStorage.getItem("elaroui_user")) {
    window.alert("Please sign in before completing your enrollment.");
    window.location.href = "./login.html";
    return;
  }

  const courseCount = selectedCourseIds.length;
  cartModalSuccess.textContent =
    `Enrollment successful! You are enrolled in ${courseCount} ` +
    `${courseCount === 1 ? "course" : "courses"}.`;
  cartModalSuccess.hidden = false;

  selectedCourseIds = [];
  persistCart();
  updateCartUI();

  if (typeof renderCourses === "function") {
    renderCourses();
  }
}

function initializeCart() {
  createCartModal();
  const cartWidget = document.querySelector(".cart-widget");

  if (cartWidget) {
    cartWidget.addEventListener("click", openCartModal);
    cartWidget.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCartModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      cartModalOverlay.classList.contains("is-open")
    ) {
      closeCartModal();
    }
  });

  updateCartUI();
}

document.addEventListener("DOMContentLoaded", initializeCart);
