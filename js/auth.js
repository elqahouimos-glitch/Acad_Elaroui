// دالة لتحديث الشريط العلوي وإظهار اسم المستخدم المسجل وأيقونة الخروج
function updateAuthHeader() {
  const currentUser = localStorage.getItem("elaroui_user");
  const desktopAuthContainer = document.getElementById("desktopAuthContainer");
  const mobileAuthContainer = document.getElementById("mobileAuthContainer");

  if (currentUser) {
    if (desktopAuthContainer) {
      desktopAuthContainer.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-weight: 700; color: #2563eb; font-size: 0.9rem;">Hi, ${currentUser}</span>
          <button onclick="logoutUser()" class="filter-btn" style="padding: 0.4rem 0.65rem; display: flex; align-items: center;" title="Logout">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </button>
        </div>
      `;
    }
    if (mobileAuthContainer) {
      mobileAuthContainer.innerHTML = `
        <button onclick="logoutUser()" class="download-btn" style="background-color: #ef4444;">
          Logout (${currentUser})
        </button>
      `;
    }
  }
}
