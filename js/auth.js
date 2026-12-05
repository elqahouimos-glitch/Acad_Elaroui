function updateAuthHeader() {
  const currentUser = localStorage.getItem("elaroui_user");
  const desktopAuthContainer = document.getElementById("desktopAuthContainer");
  const mobileAuthContainer = document.getElementById("mobileAuthContainer");

  if (!currentUser) {
    if (desktopAuthContainer) {
      desktopAuthContainer.innerHTML =
        '<a href="login.html" class="download-btn">Sign In</a>';
    }
    if (mobileAuthContainer) {
      mobileAuthContainer.innerHTML =
        '<a href="login.html" class="download-btn">Sign In</a>';
    }
    return;
  }

  const createGreeting = () => {
    const greeting = document.createElement("span");
    greeting.textContent = `مرحباً، ${currentUser}`;
    greeting.dir = "rtl";
    greeting.style.cssText =
      "font-weight:700;color:#2563eb;font-size:0.9rem;";
    return greeting;
  };

  const createLogoutButton = () => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Logout";
    button.title = "Logout";
    button.className = "auth-logout-btn";
    button.style.cssText =
      "background:#ef4444;color:#fff;border:0;border-radius:8px;padding:0.55rem 0.8rem;font-size:0.9rem;font-weight:600;cursor:pointer;";
    button.addEventListener("click", logoutUser);
    return button;
  };

  if (desktopAuthContainer) {
    const controls = document.createElement("div");
    controls.style.cssText =
      "display:flex;align-items:center;gap:8px;";
    controls.append(createGreeting(), createLogoutButton());
    desktopAuthContainer.replaceChildren(controls);
  }

  if (mobileAuthContainer) {
    const controls = document.createElement("div");
    controls.style.cssText =
      "display:flex;align-items:center;justify-content:space-between;gap:0.75rem;width:100%;";
    controls.append(createGreeting(), createLogoutButton());
    mobileAuthContainer.replaceChildren(controls);
  }
}

function logoutUser() {
  localStorage.removeItem("elaroui_user");
  localStorage.removeItem("elaroui_user_email");
  updateAuthHeader();
}

document.addEventListener("DOMContentLoaded", () => {
  updateAuthHeader();

  const authForm = document.getElementById("authForm");
  const authSwitchBtn = document.getElementById("authSwitchBtn");
  const nameInputGroup = document.getElementById("nameInputGroup");
  const fullNameInput = document.getElementById("fullNameInput");
  const emailInput = document.getElementById("emailInput");
  const authTitle = document.getElementById("authTitle");
  const authSubtitle = document.getElementById("authSubtitle");
  const submitBtnText = document.getElementById("submitBtnText");
  const switchPromptText = document.getElementById("switchPromptText");

  if (!authForm || !authSwitchBtn || !nameInputGroup || !fullNameInput) {
    return;
  }

  let isSignUp = false;

  authSwitchBtn.addEventListener("click", () => {
    isSignUp = !isSignUp;
    nameInputGroup.style.display = isSignUp ? "flex" : "none";
    fullNameInput.required = isSignUp;
    authTitle.innerHTML = isSignUp
      ? 'Create <span>Account</span>'
      : 'Welcome <span>Back</span>';
    authSubtitle.textContent = isSignUp
      ? "Create an account to access your courses and track your progress."
      : "Sign in to access your enrolled courses and track your progress.";
    submitBtnText.textContent = isSignUp ? "Sign Up" : "Sign In";
    switchPromptText.textContent = isSignUp
      ? "Already have an account?"
      : "Don't have an account?";
    authSwitchBtn.textContent = isSignUp ? "Sign In" : "Sign Up";
  });

  authForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const name = isSignUp
      ? fullNameInput.value.trim()
      : localStorage.getItem("elaroui_user_email") === email
        ? localStorage.getItem("elaroui_user")
        : email.split("@")[0];
    const username = name || "User";

    localStorage.setItem("elaroui_user", username);
    localStorage.setItem("elaroui_user_email", email);
    updateAuthHeader();
    authSubtitle.textContent = isSignUp
      ? "تم إنشاء الحساب وتسجيل الدخول بنجاح."
      : "تم تسجيل الدخول بنجاح.";
  });
});
