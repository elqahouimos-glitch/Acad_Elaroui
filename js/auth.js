function updateAuthHeader() {
  const currentUser = localStorage.getItem("elaroui_user");
  const desktopAuthContainer = document.getElementById("desktopAuthContainer");

  if (!currentUser) {
    if (desktopAuthContainer) {
      desktopAuthContainer.innerHTML = `<a href="login.html" class="download-btn">${window.langText("nav.signIn")}</a>`;
    }
    return;
  }

  const shortName = currentUser.trim().split(/\s+/)[0] || currentUser;

  const createGreeting = () => {
    const greeting = document.createElement("span");
    greeting.textContent = window.langText("nav.greeting", { name: shortName });
    greeting.title = currentUser;
    greeting.className = "auth-user-name";
    greeting.dir = document.documentElement.dir;
    greeting.style.cssText =
      "font-weight:700;color:#2563eb;font-size:0.9rem;";
    return greeting;
  };

  const createLogoutButton = () => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = window.langText("nav.logout");
    button.title = window.langText("nav.logout");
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

  const updateAuthFormLanguage = () => {
    nameInputGroup.style.display = isSignUp ? "flex" : "none";
    fullNameInput.required = isSignUp;
    if (window.getLanguage() === "ar") {
      authTitle.innerHTML = isSignUp
        ? "<span>إنشاء</span> <span>حساب</span>"
        : "مرحباً <span>بعودتكم</span>";
    } else {
      authTitle.innerHTML = isSignUp
        ? 'Create <span>Account</span>'
        : 'Welcome <span>Back</span>';
    }
    authSubtitle.textContent = window.langText(
      isSignUp ? "auth.signUpSubtitle" : "auth.signInSubtitle",
    );
    submitBtnText.textContent = window.langText(
      isSignUp ? "auth.signUp" : "auth.signIn",
    );
    switchPromptText.textContent = window.langText(
      isSignUp ? "auth.switchToSignIn" : "auth.switchToSignUp",
    );
    authSwitchBtn.textContent = window.langText(
      isSignUp ? "auth.signIn" : "auth.signUp",
    );
  };

  updateAuthFormLanguage();
  authSwitchBtn.addEventListener("click", () => {
    isSignUp = !isSignUp;
    updateAuthFormLanguage();
  });

  document.addEventListener("elaroui:languagechange", () => {
    updateAuthHeader();
    updateAuthFormLanguage();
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

    localStorage.setItem("elaroui_user_email", email);
    localStorage.setItem("elaroui_user", username);
    window.location.replace("./courses.html");
  });
});
