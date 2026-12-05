/* ArtCanvas — phần dùng chung cho mọi trang */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollTweens = new Map();

function tweenScroll(key, from, to, apply, duration = 600) {
  const token = (scrollTweens.get(key) || 0) + 1;
  scrollTweens.set(key, token);
  if (prefersReducedMotion || Math.abs(to - from) < 2) {
    apply(to);
    return;
  }
  const start = performance.now();
  const step = () => {
    if (scrollTweens.get(key) !== token) return;
    const t = Math.min(1, (performance.now() - start) / duration);
    apply(from + (to - from) * (1 - Math.pow(1 - t, 3)));
    if (t < 1) setTimeout(step, 16);
  };
  setTimeout(step, 16);
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 84);
  tweenScroll(window, window.scrollY, top, (value) => window.scrollTo(0, value));
}


let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    showToast(`Đã sao chép: ${text}`);
  } catch {
    showToast("Không thể sao chép tự động. Hãy chọn mã màu và sao chép thủ công.");
  }
}


const pendingColorKey = "artcanvas.pendingColor.v1";
const pendingBrushKey = "artcanvas.pendingBrush.v1";
const flashKey = "artcanvas.flash";

function flash(message) {
  sessionStorage.setItem(flashKey, message);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}


const headerMarkup = `  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="ArtCanvas — Trang chủ">
        <span class="brand-mark" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </span>
        <span class="brand-name">ArtCanvas<span class="brand-dot">.</span></span>
      </a>

      <div class="header-actions">
        <button class="button button-small button-outline auth-button" id="authButton" type="button">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.8 2.9-6.2 7-6.2s7 2.4 7 6.2"/></svg>
          Đăng nhập
        </button>
        <div class="account-chip" id="accountChip" hidden>
          <span class="account-avatar" id="accountAvatar" aria-hidden="true">A</span>
          <span class="account-name" id="accountName"></span>
          <span class="account-role" id="accountRole" hidden>Giáo viên</span>
          <button class="account-logout" id="logoutButton" type="button" aria-label="Đăng xuất">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/></svg>
          </button>
        </div>
        <a class="button button-small button-dark" href="studio.html">
          Bắt đầu vẽ
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
        <button class="menu-toggle" id="menuToggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="mobileNav">
          <span></span><span></span>
        </button>
      </div>
    </div>

  </header>
`;
const railMarkup = `  <div class="nav-backdrop" id="navBackdrop" aria-hidden="true"></div>
  <nav class="mobile-nav" id="mobileNav" aria-label="Điều hướng di động">
    <div class="mobile-nav-head">
      <span class="brand-name">ArtCanvas<span class="brand-dot">.</span></span>
      <button class="mobile-nav-close" id="mobileNavClose" type="button" aria-label="Đóng menu">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <a href="index.html">Trang chủ</a>
    <a href="bao-tang.html">Bảo tàng</a>
    <a href="hoc-tap.html">Học tập &amp; phối màu</a>
    <a href="studio.html">Studio vẽ</a>
    <a href="gallery.html">Gallery</a>
    <a href="giao-vien.html">Giáo viên</a>
    <a href="quan-tri.html" class="nav-admin" hidden>Quản trị</a>
    <button class="mobile-auth" id="mobileAuthButton" type="button">Đăng nhập / Đăng ký</button>
  </nav>
`;
const guestBarMarkup = `  <div class="guest-bar" id="guestBar" hidden>
    <div class="container guest-bar-inner">
      <span class="guest-chip">Khách</span>
      <p>Bạn đang xem với tư cách khách — vẽ và tải tranh vẫn miễn phí. Đăng ký để lưu tác phẩm vào gallery và nhận nhận xét từ giáo viên.</p>
      <div class="guest-bar-actions">
        <button class="button button-small button-primary" type="button" data-guest-register>Tạo tài khoản</button>
        <button class="guest-dismiss" type="button" data-guest-dismiss aria-label="Ẩn thông báo khách">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>
    </div>
  </div>
`;
const footerMarkup = `  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true"><span></span><span></span><span></span><span></span></span><span class="brand-name">ArtCanvas<span class="brand-dot">.</span></span></a>
        <p>Học mĩ thuật một cách trực quan,<br>sáng tạo và đầy cảm hứng.</p>
      </div>
      <div><h3>Khám phá</h3><a href="hoc-tap.html">Lộ trình học</a><a href="bao-tang.html">Bảo tàng mini</a><a href="hoc-tap.html#mau-sac">Phối màu</a></div>
      <div><h3>Sáng tạo</h3><a href="studio.html">Studio vẽ</a><a href="gallery.html">Triển lãm</a><a href="giao-vien.html">Phòng chấm bài</a><a href="quan-tri.html">Quản trị</a><a href="index.html#vai-tro">Vai trò</a></div>
      <div><h3>Về ArtCanvas</h3><p>Dự án học tập về giáo dục mĩ thuật trực tuyến.</p><a href="https://commons.wikimedia.org" target="_blank" rel="noopener noreferrer">Hình ảnh: Wikimedia Commons ↗</a></div>
    </div>
    <div class="container footer-bottom"><span>© 2026 ArtCanvas. Được tạo để học và sáng tạo.</span><span>Nghệ thuật kết hợp cùng công nghệ.</span></div>
  </footer>
`;
const authDialogMarkup = `  <dialog class="auth-dialog" id="authDialog" aria-labelledby="authTitle">
    <button class="dialog-close auth-close" id="closeAuthDialog" type="button" aria-label="Đóng cửa sổ tài khoản"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div class="auth-layout">
      <div class="auth-aside" aria-hidden="true">
        <span class="brand auth-brand"><span class="brand-mark"><span></span><span></span><span></span><span></span></span><span class="brand-name">ArtCanvas<span class="brand-dot">.</span></span></span>
        <h2>Lưu giữ hành trình<br>sáng tạo của bạn.</h2>
        <p>Một tài khoản nhỏ để mỗi bảng màu, mỗi nét vẽ đều có tên và có chỗ trở về.</p>
        <ul class="auth-benefits">
          <li>Bộ sưu tập bảng màu của riêng bạn</li>
          <li>Triển lãm cá nhân ngay trên trình duyệt</li>
          <li>Tiếp tục đúng nơi bạn đang dở dang</li>
        </ul>
        <div class="auth-swatches"><i style="--c:#4659e8"></i><i style="--c:#f18a4e"></i><i style="--c:#e8c457"></i><i style="--c:#7ca47d"></i><i style="--c:#f7f4ed"></i></div>
      </div>
      <div class="auth-main">
        <div class="auth-tabs" id="authTabs" aria-label="Chọn đăng nhập hoặc đăng ký">
          <button class="auth-tab active" type="button" data-auth-tab="login" aria-pressed="true">Đăng nhập</button>
          <button class="auth-tab" type="button" data-auth-tab="register" aria-pressed="false">Đăng ký</button>
        </div>

        <form id="loginForm" novalidate>
          <h3 id="authTitle">Chào mừng trở lại</h3>
          <p class="auth-subtitle">Đăng nhập để tiếp tục sáng tạo cùng ArtCanvas.</p>
          <label class="auth-field"><span>Email</span>
            <input id="loginEmail" type="email" autocomplete="email" placeholder="ban@vidu.com" required>
          </label>
          <label class="auth-field"><span>Mật khẩu</span>
            <span class="auth-password">
              <input id="loginPassword" type="password" autocomplete="current-password" placeholder="••••••••" required>
              <button class="password-toggle" type="button" data-toggle-password="loginPassword" aria-label="Hiện mật khẩu" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/></svg></button>
            </span>
          </label>
          <p class="auth-error" id="loginError" role="alert" hidden></p>
          <button class="button button-primary auth-submit" type="submit">Đăng nhập</button>
          <p class="auth-switch">Chưa có tài khoản? <button class="text-button auth-switch-button" type="button" data-goto-tab="register">Đăng ký ngay</button></p>
        </form>

        <form id="registerForm" hidden novalidate>
          <h3 id="authRegisterTitle">Tạo tài khoản mới</h3>
          <p class="auth-subtitle">Chỉ mất một phút để bắt đầu hành trình của bạn.</p>
          <label class="auth-field"><span>Tên hiển thị</span>
            <input id="registerName" type="text" autocomplete="nickname" maxlength="40" placeholder="Ví dụ: Minh Anh" required>
          </label>
          <div class="auth-field role-field"><span>Vai trò của bạn</span>
            <div class="role-select" id="registerRole" aria-label="Chọn vai trò tài khoản">
              <button class="role-option active" type="button" data-role-value="student" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z"/><path d="m14 7 3 3"/></svg> Học sinh</button>
              <button class="role-option" type="button" data-role-value="teacher" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9l9-4 9 4-9 4-9-4Z"/><path d="M7 11v4c0 1.5 2.2 2.6 5 2.6s5-1.1 5-2.6v-4M21 9v5"/></svg> Giáo viên</button>
              <button class="role-option role-option-wide" type="button" data-role-value="admin" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v5c0 5 3.3 8.5 8 10 4.7-1.5 8-5 8-10V6l-8-3Z"/><circle cx="12" cy="11" r="3"/><path d="M12 14v4"/></svg> Quản trị</button>
            </div>
            <span class="role-hint" id="roleHint">Học sinh: vẽ, lưu và đăng tải tác phẩm lên triển lãm.</span>
          </div>
          <label class="auth-field" id="adminCodeField" hidden><span>Mã mời quản trị</span>
            <input id="registerAdminCode" type="text" autocomplete="off" maxlength="40" placeholder="Nhập mã mời (demo: admin2026)">
          </label>
          <label class="auth-field"><span>Email</span>
            <input id="registerEmail" type="email" autocomplete="email" placeholder="ban@vidu.com" required>
          </label>
          <label class="auth-field"><span>Mật khẩu</span>
            <span class="auth-password">
              <input id="registerPassword" type="password" autocomplete="new-password" placeholder="Tối thiểu 6 ký tự" required>
              <button class="password-toggle" type="button" data-toggle-password="registerPassword" aria-label="Hiện mật khẩu" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/></svg></button>
            </span>
            <span class="password-meter" id="passwordMeter" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="password-hint" id="passwordHint">Mật khẩu tối thiểu 6 ký tự.</span>
          </label>
          <label class="auth-field"><span>Nhập lại mật khẩu</span>
            <span class="auth-password">
              <input id="registerConfirm" type="password" autocomplete="new-password" placeholder="Nhập lại mật khẩu" required>
              <button class="password-toggle" type="button" data-toggle-password="registerConfirm" aria-label="Hiện mật khẩu" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/></svg></button>
            </span>
          </label>
          <p class="auth-error" id="registerError" role="alert" hidden></p>
          <button class="button button-primary auth-submit" type="submit">Tạo tài khoản</button>
          <p class="auth-switch">Đã có tài khoản? <button class="text-button auth-switch-button" type="button" data-goto-tab="login">Đăng nhập</button></p>
        </form>

        <p class="auth-note">Bản demo: tài khoản được lưu cục bộ trên trình duyệt này, không gửi đi đâu khác.</p>
      </div>
    </div>
  </dialog>
`;
const backToTopMarkup = `  <button class="back-to-top" id="backToTop" type="button" aria-label="Về đầu trang"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
`;

(function injectChrome() {
  const main = document.getElementById("main");
  if (!main) return;
  main.insertAdjacentHTML("beforebegin", headerMarkup + railMarkup + guestBarMarkup);
  main.insertAdjacentHTML("afterend", footerMarkup);
  document.body.insertAdjacentHTML("beforeend", authDialogMarkup + backToTopMarkup);
})();

function markActiveNav() {
  const page = document.body.dataset.page || "home";
  const target = page === "home" ? "index" : page;
  document.querySelectorAll(".mobile-nav a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    const file = href.split("#")[0].replace(/\.html$/, "");
    const active = file === target;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
  });
}

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const navBackdrop = document.getElementById("navBackdrop");
const mobileNavClose = document.getElementById("mobileNavClose");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Mở menu");
  mobileNav.classList.remove("open");
  navBackdrop.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  mobileNav.classList.toggle("open", open);
  navBackdrop.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
});
mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
mobileNavClose.addEventListener("click", closeMenu);
navBackdrop.addEventListener("click", closeMenu);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const siteHeader = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  backToTop.classList.toggle("visible", window.scrollY > 700);
}, { passive: true });
backToTop.addEventListener("click", () => tweenScroll(window, window.scrollY, 0, (value) => window.scrollTo(0, value)));

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id)) return;
    event.preventDefault();
    scrollToSection(id);
    try {
      history.replaceState(null, "", `#${id}`);
    } catch (error) {
      location.hash = id;
    }
    if (typeof closeMenu === "function") closeMenu();
  });
});


const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
document.querySelectorAll(".section-heading, .learning-grid, .studio-shell, .color-layout").forEach((element) => element.classList.add("reveal"));
const revealElements = Array.from(document.querySelectorAll(".reveal"));
function revealVisible() {
  revealElements.forEach((element) => {
    if (element.classList.contains("revealed")) return;
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) element.classList.add("revealed");
  });
}
if ("IntersectionObserver" in window) {
  revealElements.forEach((element) => revealObserver.observe(element));
}
revealVisible();
window.addEventListener("scroll", revealVisible, { passive: true });
window.addEventListener("resize", revealVisible);


const galleryStorageKey = "artcanvas.gallery.v1";

function readGallery() {
  try {
    const value = JSON.parse(localStorage.getItem(galleryStorageKey) || "[]");
    const items = Array.isArray(value) ? value : [];
    return items.map((item) => item && typeof item.image === "string"
      ? { ...item, image: item.image.replace(/^(assets\/artworks\/(?:student|gen)-[a-z-]+)\.png$/, "$1.jpg") }
      : item);
  } catch {
    return [];
  }
}

const gallerySeed = [
  { id: "seed-hoang-hon", kind: "upload", title: "Hoàng hôn quê em", author: "Minh Anh", image: "assets/artworks/student-sunset.jpg", createdAt: new Date(Date.now() - 2 * 864e5).toISOString() },
  { id: "seed-binh-hoa", kind: "upload", title: "Bình hoa ngày nắng", author: "Quốc Bảo", image: "assets/artworks/student-flowers.jpg", createdAt: new Date(Date.now() - 864e5).toISOString() },
  { id: "seed-ban-cung-ban", kind: "upload", title: "Bạn cùng bàn", author: "Thu Hà", image: "assets/artworks/student-portrait.jpg", createdAt: new Date(Date.now() - 3 * 36e5).toISOString() }
];

function ensureGallerySeed() {
  try {
    if (localStorage.getItem(galleryStorageKey) === null) {
      localStorage.setItem(galleryStorageKey, JSON.stringify(gallerySeed));
    }
  } catch {
    return;
  }
}

const gradesStorageKey = "artcanvas.grades.v1";
const rubric = [
  { key: "layout", label: "Bố cục" },
  { key: "color", label: "Màu sắc" },
  { key: "idea", label: "Sáng tạo" },
  { key: "finish", label: "Hoàn thiện" }
];

function readGrades() {
  try {
    const value = JSON.parse(localStorage.getItem(gradesStorageKey) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function writeGrades(grades) {
  localStorage.setItem(gradesStorageKey, JSON.stringify(grades));
}

function gradeLabel(avg) {
  return avg >= 9 ? "Xuất sắc" : avg >= 8 ? "Giỏi" : avg >= 6.5 ? "Khá" : avg >= 5 ? "Trung bình" : "Cần cố gắng";
}

function gradeTone(avg) {
  return avg >= 8 ? "good" : avg >= 6.5 ? "ok" : avg >= 5 ? "mid" : "low";
}

function formatDay(iso) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}


const usersStorageKey = "artcanvas.users.v1";
const sessionStorageKey = "artcanvas.session.v1";
const authDialog = document.getElementById("authDialog");
const authTabs = document.getElementById("authTabs");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authButton = document.getElementById("authButton");
const accountChip = document.getElementById("accountChip");
const mobileAuthButton = document.getElementById("mobileAuthButton");
const guestBar = document.getElementById("guestBar");
const guestBannerKey = "artcanvas.guestBannerDismissed";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const adminInviteCode = "admin2026";
const registerRole = document.getElementById("registerRole");
const roleHint = document.getElementById("roleHint");

function setRegisterRole(role) {
  registerRole.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.roleValue === role;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const hints = {
    teacher: "Giáo viên: chấm điểm và nhận xét tác phẩm học sinh đăng tải.",
    admin: "Quản trị: quản lý tài khoản và tác phẩm trong bản demo. Cần mã mời admin2026."
  };
  roleHint.textContent = hints[role] || "Học sinh: vẽ, lưu và đăng tải tác phẩm lên triển lãm.";
  const adminCodeField = document.getElementById("adminCodeField");
  const adminCodeInput = document.getElementById("registerAdminCode");
  if (adminCodeField) adminCodeField.hidden = role !== "admin";
  if (adminCodeInput && role !== "admin") adminCodeInput.value = "";
}

registerRole.addEventListener("click", (event) => {
  const button = event.target.closest("[data-role-value]");
  if (button) setRegisterRole(button.dataset.roleValue);
});

function readUsers() {
  try {
    const value = JSON.parse(localStorage.getItem(usersStorageKey) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function readSession() {
  try {
    const value = JSON.parse(localStorage.getItem(sessionStorageKey) || "null");
    return value && typeof value.name === "string" && typeof value.email === "string" ? value : null;
  } catch {
    return null;
  }
}

async function hashPassword(password, salt) {
  const text = `${salt}:${password}`;
  if (window.crypto && window.crypto.subtle) {
    const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  let hash = 5381;
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) + hash + text.charCodeAt(index)) >>> 0;
  }
  return `fb-${hash.toString(16)}`;
}

function showAuthError(element, message) {
  element.textContent = message;
  element.hidden = false;
}

function setAuthTab(tab) {
  const login = tab === "login";
  loginForm.hidden = !login;
  registerForm.hidden = login;
  authTabs.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.authTab === tab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  authDialog.setAttribute("aria-labelledby", login ? "authTitle" : "authRegisterTitle");
  document.getElementById("loginError").hidden = true;
  document.getElementById("registerError").hidden = true;
}

function renderGuestBar(session = readSession()) {
  guestBar.hidden = Boolean(session) || sessionStorage.getItem(guestBannerKey) === "1";
}

function renderAccount() {
  const session = readSession();
  if (session) {
    authButton.hidden = true;
    accountChip.hidden = false;
    document.getElementById("accountAvatar").textContent = session.name.trim().charAt(0).toUpperCase() || "A";
    document.getElementById("accountName").textContent = session.name;
    const roleLabel = session.role === "teacher" ? "Giáo viên" : session.role === "admin" ? "Quản trị" : "";
    const accountRole = document.getElementById("accountRole");
    accountRole.textContent = roleLabel;
    accountRole.hidden = !roleLabel;
    mobileAuthButton.textContent = `Đăng xuất (${session.name})`;
  } else {
    authButton.hidden = false;
    accountChip.hidden = true;
    document.getElementById("accountRole").hidden = true;
    mobileAuthButton.textContent = "Đăng nhập / Đăng ký";
  }
  document.querySelectorAll(".nav-admin").forEach((link) => {
    link.hidden = !(session && session.role === "admin");
  });
  renderGuestBar(session);
}

function openAuth(tab = "login") {
  setAuthTab(tab);
  authDialog.showModal();
  const firstInput = document.getElementById(tab === "login" ? "loginEmail" : "registerName");
  firstInput.focus();
}

function completeLogin(user) {
  try {
    localStorage.setItem(sessionStorageKey, JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role || "student" }));
  } catch {
    showAuthError(document.getElementById("loginError"), "Trình duyệt không thể lưu phiên đăng nhập.");
    return;
  }
  renderAccount();
  document.dispatchEvent(new CustomEvent("artcanvas:sessionchange"));
  authDialog.close();
  loginForm.reset();
  registerForm.reset();
  setRegisterRole("student");
  document.getElementById("passwordMeter").dataset.score = "0";
  document.getElementById("passwordHint").textContent = "Mật khẩu tối thiểu 6 ký tự.";
  showToast(`Chào mừng, ${user.name}! Chúc bạn một phiên sáng tạo vui vẻ.`);
}

function logout() {
  localStorage.removeItem(sessionStorageKey);
  renderAccount();
  document.dispatchEvent(new CustomEvent("artcanvas:sessionchange"));
  showToast("Đã đăng xuất. Hẹn gặp lại bạn!");
}

authButton.addEventListener("click", () => openAuth("login"));
document.getElementById("logoutButton").addEventListener("click", logout);
guestBar.addEventListener("click", (event) => {
  if (event.target.closest("[data-guest-register]")) {
    openAuth("register");
    return;
  }
  if (event.target.closest("[data-guest-dismiss]")) {
    sessionStorage.setItem(guestBannerKey, "1");
    renderGuestBar();
  }
});
document.getElementById("closeAuthDialog").addEventListener("click", () => authDialog.close());
mobileAuthButton.addEventListener("click", () => {
  closeMenu();
  if (readSession()) logout();
  else openAuth("login");
});

authTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-auth-tab]");
  if (button) setAuthTab(button.dataset.authTab);
});

authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) {
    authDialog.close();
    return;
  }
  const goto = event.target.closest("[data-goto-tab]");
  if (goto) {
    setAuthTab(goto.dataset.gotoTab);
    return;
  }
  const toggle = event.target.closest("[data-toggle-password]");
  if (toggle) {
    const input = document.getElementById(toggle.dataset.togglePassword);
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(reveal));
    toggle.setAttribute("aria-label", reveal ? "Ẩn mật khẩu" : "Hiện mật khẩu");
    toggle.classList.toggle("revealed", reveal);
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.getElementById("loginError");
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  if (!emailPattern.test(email)) {
    showAuthError(error, "Email chưa hợp lệ. Ví dụ đúng: ban@vidu.com");
    return;
  }
  if (!password) {
    showAuthError(error, "Hãy nhập mật khẩu của bạn.");
    return;
  }
  const user = readUsers().find((item) => item.email === email);
  const hash = user ? await hashPassword(password, user.salt) : null;
  if (!user || hash !== user.passwordHash) {
    showAuthError(error, "Email hoặc mật khẩu chưa đúng. Hãy thử lại.");
    return;
  }
  completeLogin(user);
});

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.getElementById("registerError");
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim().toLowerCase();
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("registerConfirm").value;
  if (name.length < 2) {
    showAuthError(error, "Tên hiển thị cần ít nhất 2 ký tự.");
    return;
  }
  if (!emailPattern.test(email)) {
    showAuthError(error, "Email chưa hợp lệ. Ví dụ đúng: ban@vidu.com");
    return;
  }
  if (password.length < 6) {
    showAuthError(error, "Mật khẩu cần ít nhất 6 ký tự.");
    return;
  }
  if (password !== confirm) {
    showAuthError(error, "Mật khẩu nhập lại chưa khớp.");
    return;
  }
  if (readUsers().some((item) => item.email === email)) {
    showAuthError(error, "Email này đã được đăng ký trên trình duyệt này. Hãy đăng nhập.");
    return;
  }
  const role = registerRole.querySelector(".role-option.active").dataset.roleValue;
  if (role === "admin" && document.getElementById("registerAdminCode").value.trim() !== adminInviteCode) {
    showAuthError(error, "Mã mời quản trị chưa đúng. Bản demo dùng mã admin2026.");
    return;
  }
  const salt = `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
  const user = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    email,
    role,
    salt,
    passwordHash: await hashPassword(password, salt),
    createdAt: new Date().toISOString()
  };
  const users = readUsers();
  users.push(user);
  try {
    localStorage.setItem(usersStorageKey, JSON.stringify(users));
  } catch {
    showAuthError(error, "Trình duyệt không thể lưu tài khoản. Hãy thử lại.");
    return;
  }
  completeLogin(user);
});

document.getElementById("registerPassword").addEventListener("input", (event) => {
  const value = event.target.value;
  let score = 0;
  if (value.length >= 6) score += 1;
  if (value.length >= 10) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value) && /[\d\W]/.test(value)) score += 1;
  document.getElementById("passwordMeter").dataset.score = String(score);
  document.getElementById("passwordHint").textContent = !value
    ? "Mật khẩu tối thiểu 6 ký tự."
    : score <= 1
      ? "Mật khẩu yếu — thêm chữ hoa, số hoặc ký tự đặc biệt."
      : score === 2
        ? "Mật khẩu khá ổn."
        : "Mật khẩu mạnh.";
});


const learningProgressKey = "artcanvas.progress.v1";
const learningSteps = [
  { id: "mau-sac", title: "Cảm nhận màu sắc", href: "#mau-sac" },
  { id: "bao-tang", title: "Nhìn tác phẩm", href: "bao-tang.html" },
  { id: "studio", title: "Thực hành sáng tạo", href: "studio.html" }
];

function readLearningProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(learningProgressKey) || "[]");
    return Array.isArray(value) ? value.filter((id) => learningSteps.some((step) => step.id === id)) : [];
  } catch {
    return [];
  }
}

function renderLearningProgress() {
  const label = document.getElementById("learningProgressLabel");
  const bar = document.getElementById("learningProgressBar");
  const cta = document.getElementById("learningNextStep");
  if (!label || !bar || !cta) return;
  const done = readLearningProgress();
  label.textContent = `${done.length} / ${learningSteps.length} bước`;
  bar.style.width = `${(done.length / learningSteps.length) * 100}%`;
  document.querySelectorAll("[data-step]").forEach((card) => {
    card.classList.toggle("is-done", done.includes(card.dataset.step));
  });
  const next = learningSteps.find((step) => !done.includes(step.id));
  cta.href = next ? next.href : "studio.html";
  cta.textContent = next ? `Tiếp tục: ${next.title}` : "Hoàn thành — mở Studio vẽ";
}

function markLearningStep(id) {
  const done = readLearningProgress();
  if (done.includes(id)) return;
  done.push(id);
  try {
    localStorage.setItem(learningProgressKey, JSON.stringify(done));
  } catch {
    return;
  }
  renderLearningProgress();
  if (done.length === learningSteps.length) {
    showToast("Bạn đã hoàn thành cả 3 bước của lộ trình. Tuyệt vời!");
  }
}


ensureGallerySeed();
renderLearningProgress();
renderAccount();
markActiveNav();
const pendingFlash = sessionStorage.getItem(flashKey);
if (pendingFlash) {
  sessionStorage.removeItem(flashKey);
  showToast(pendingFlash);
}
