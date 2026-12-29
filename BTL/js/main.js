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
const studioReferenceKey = "artcanvas.studioReference.v1";
const studioPromptKey = "artcanvas.studioPrompt.v1";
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


const roleLabels = {
  visitor: "Khách",
  guest: "Khách",
  student: "Sinh viên",
  teacher: "Giảng viên",
  admin: "Quản trị"
};

function getRoleNavItems(role) {
  if (role === "admin") {
    return [
      { href: "admin-dashboard.html", label: "Quản trị Server" },
      { href: "admin-user-management.html", label: "Người dùng" },
      { href: "admin-catalog-config.html", label: "Thư viện & Cọ" },
      { href: "visitor-gallery-preview.html", label: "Triển lãm" },
      { href: "teacher-grading.html", label: "Chấm bài" },
      { href: "student-canvas.html", label: "Studio" }
    ];
  }
  if (role === "teacher") {
    return [
      { href: "teacher-dashboard.html", label: "Tổng quan GV" },
      { href: "teacher-theory-manage.html", label: "Bài giảng" },
      { href: "teacher-assignment.html", label: "Giao đề vẽ" },
      { href: "teacher-grading.html", label: "Chấm bài" },
      { href: "teacher-class-analysis.html", label: "Phân tích lớp" },
      { href: "visitor-gallery-preview.html", label: "Triển lãm" }
    ];
  }
  if (role === "student") {
    return [
      { href: "student-dashboard.html", label: "Bảng điều khiển" },
      { href: "student-canvas.html", label: "Studio vẽ" },
      { href: "student-gallery.html", label: "Triển lãm SV" },
      { href: "student-submission.html", label: "Nộp bài" },
      { href: "hoc-tap.html", label: "Phối màu & 3D" },
      { href: "bao-tang.html", label: "Bảo tàng" }
    ];
  }
  return [
    { href: "visitor-art-overview.html", label: "Giới thiệu" },
    { href: "visitor-gallery-preview.html", label: "Triển lãm" },
    { href: "visitor-art-feedback.html", label: "Góp ý chủ đề" },
    { href: "hoc-tap.html", label: "Học tập & Màu" },
    { href: "bao-tang.html", label: "Bảo tàng" },
    { href: "student-canvas.html", label: "Vẽ thử" }
  ];
}

const headerMarkup = `  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="ArtCanvas — Trang chủ">
        <span class="brand-mark" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </span>
        <span class="brand-name">ArtCanvas<span class="brand-dot">.</span></span>
      </a>

      <nav class="desktop-nav" id="desktopNav" aria-label="Điều hướng chính"></nav>

      <div class="header-actions">
        <button class="button button-small button-outline auth-button" id="authButton" type="button">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.8 2.9-6.2 7-6.2s7 2.4 7 6.2"/></svg>
          Đăng nhập
        </button>
        <div class="account-chip" id="accountChip" hidden>
          <a class="account-profile-link" href="profile.html" title="Xem hồ sơ cá nhân">
            <span class="account-avatar" id="accountAvatar" aria-hidden="true">A</span>
            <span class="account-name" id="accountName"></span>
            <span class="account-role" id="accountRole" hidden>Giảng viên</span>
          </a>
          <button class="account-logout" id="logoutButton" type="button" aria-label="Đăng xuất">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/></svg>
          </button>
        </div>
        <a class="button button-small button-dark header-studio-cta" href="student-canvas.html">
          Studio vẽ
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
    <span class="drawer-group-label">KHÁCH THAM QUAN</span>
    <a href="visitor-art-overview.html">Giới thiệu khóa mỹ thuật</a>
    <a href="visitor-gallery-preview.html">Triển lãm công khai</a>
    <a href="visitor-art-feedback.html">Góp ý chủ đề cần dạy</a>
    <a href="bao-tang.html">Bảo tàng mĩ thuật mini</a>
    <a href="hoc-tap.html">Học tập &amp; Phối màu 3D</a>
    <span class="drawer-group-label">SINH VIÊN</span>
    <a href="student-dashboard.html">Bảng điều khiển SV</a>
    <a href="student-canvas.html">Studio vẽ trực tuyến</a>
    <a href="student-gallery.html">Gallery cá nhân &amp; So sánh</a>
    <a href="student-submission.html">Nộp bài theo đề vẽ</a>
    <span class="drawer-group-label">GIẢNG VIÊN</span>
    <a href="teacher-dashboard.html">Tổng quan lớp học</a>
    <a href="teacher-theory-manage.html">Quản lý bài giảng</a>
    <a href="teacher-assignment.html">Giao đề vẽ &amp; tiêu chí</a>
    <a href="teacher-grading.html">Chấm điểm &amp; nhận xét</a>
    <a href="teacher-class-analysis.html">Phân tích thành tích lớp</a>
    <span class="drawer-group-label nav-admin" hidden>QUẢN TRỊ SERVER</span>
    <a href="admin-dashboard.html" class="nav-admin" hidden>Bảng điều khiển Server</a>
    <a href="admin-user-management.html" class="nav-admin" hidden>Quản lý tài khoản &amp; lớp</a>
    <a href="admin-catalog-config.html" class="nav-admin" hidden>Cấu hình thể loại &amp; cọ</a>
    <button class="mobile-auth" id="mobileAuthButton" type="button">Đăng nhập / Đổi vai trò</button>
  </nav>
`;
const guestBarMarkup = `  <div class="guest-bar" id="guestBar" hidden>
    <div class="container guest-bar-inner">
      <span class="guest-chip">Khách tham quan</span>
      <p>Bạn đang xem với tư cách <strong>Khách</strong> — xem triển lãm, bảo tàng, góp ý chủ đề và vẽ thử đều miễn phí. Đăng nhập hoặc tạo tài khoản để lưu tác phẩm và nộp bài.</p>
      <div class="guest-bar-actions">
        <a class="button button-small button-outline" href="login.html">Đăng nhập</a>
        <button class="button button-small button-primary" type="button" data-guest-register>Đăng ký miễn phí</button>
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
        <p>Hệ thống hỗ trợ giảng dạy và học tập<br>môn Mỹ thuật (BTL-34 · CSE122).</p>
      </div>
      <div><h3>Khách &amp; Học liệu</h3><a href="visitor-art-overview.html">Giới thiệu khóa học</a><a href="visitor-gallery-preview.html">Triển lãm công khai</a><a href="visitor-art-feedback.html">Góp ý chủ đề</a><a href="bao-tang.html">Bảo tàng mini</a><a href="hoc-tap.html">Phối màu &amp; Ánh sáng 3D</a></div>
      <div><h3>Sinh viên</h3><a href="student-dashboard.html">Bảng điều khiển</a><a href="student-canvas.html">Studio vẽ &amp; Phối cảnh</a><a href="student-gallery.html">Gallery &amp; So sánh</a><a href="student-submission.html">Nộp bài theo đề</a><a href="profile.html">Hồ sơ cá nhân</a></div>
      <div><h3>Giảng viên &amp; Quản trị</h3><a href="teacher-dashboard.html">Tổng quan Giảng viên</a><a href="teacher-theory-manage.html">Quản lý bài giảng</a><a href="teacher-assignment.html">Giao đề vẽ</a><a href="teacher-grading.html">Phòng chấm bài</a><a href="teacher-class-analysis.html">Phân tích lớp học</a><a href="admin-dashboard.html">Quản trị Server</a></div>
    </div>
    <div class="container footer-bottom"><span>© 2026 ArtCanvas · BTL-34 CSE122.</span><span>4 vai trò: Khách · Sinh viên · Giảng viên · Quản trị viên.</span></div>
  </footer>
`;
const authDialogMarkup = `  <dialog class="auth-dialog" id="authDialog" aria-labelledby="authTitle">
    <button class="dialog-close auth-close" id="closeAuthDialog" type="button" aria-label="Đóng cửa sổ tài khoản"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div class="auth-layout">
      <div class="auth-aside" aria-hidden="true">
        <span class="brand auth-brand"><span class="brand-mark"><span></span><span></span><span></span><span></span></span><span class="brand-name">ArtCanvas<span class="brand-dot">.</span></span></span>
        <h2>Lưu giữ hành trình<br>sáng tạo của bạn.</h2>
        <p>Đồng bộ bảng màu, kho tác phẩm cá nhân và lớp học mỹ thuật trực tuyến trên cùng một tài khoản.</p>
        <ul class="auth-benefits">
          <li>Studio vẽ &amp; bảng màu 60–30–10 cá nhân hóa</li>
          <li>Lưu trữ tác phẩm, so sánh tranh &amp; nộp bài theo đề</li>
          <li>Nhận xét rubric 4 tiêu chí trực tiếp từ giảng viên</li>
        </ul>
        <div class="auth-swatches"><i class="sw-blue"></i><i class="sw-orange"></i><i class="sw-gold"></i><i class="sw-sage"></i><i class="sw-paper"></i></div>
      </div>
      <div class="auth-main">
        <div class="auth-tabs" id="authTabs" aria-label="Chọn đăng nhập hoặc đăng ký">
          <button class="auth-tab active" type="button" data-auth-tab="login" aria-pressed="true">Đăng nhập</button>
          <button class="auth-tab" type="button" data-auth-tab="register" aria-pressed="false">Đăng ký</button>
        </div>

        <form id="loginForm" novalidate>
          <h3 id="authTitle">Chào mừng trở lại</h3>
          <p class="auth-subtitle">Đăng nhập bằng email và mật khẩu để tiếp tục sáng tạo trên ArtCanvas.</p>
          <label class="auth-field"><span>Email</span>
            <input id="loginEmail" type="email" autocomplete="email" placeholder="ten.ban@email.com" required>
          </label>
          <label class="auth-field"><span>Mật khẩu</span>
            <span class="auth-password">
              <input id="loginPassword" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu" required>
              <button class="password-toggle" type="button" data-toggle-password="loginPassword" aria-label="Hiện mật khẩu" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/></svg></button>
            </span>
          </label>
          <div class="auth-form-row">
            <label class="auth-checkbox"><input id="loginRemember" type="checkbox" checked><span>Ghi nhớ đăng nhập</span></label>
            <a class="text-button auth-switch-button" href="forgot-password.html">Quên mật khẩu?</a>
          </div>
          <p class="auth-error" id="loginError" role="alert" hidden></p>
          <button class="button button-primary auth-submit" id="loginSubmitBtn" type="submit">Đăng nhập</button>
          <div class="auth-divider"><span>hoặc</span></div>
          <button class="button button-outline auth-guest-btn" type="button" data-enter-guest>Tiếp tục xem triển lãm (Khách)</button>
          <p class="auth-switch">Chưa có tài khoản? <button class="text-button auth-switch-button" type="button" data-goto-tab="register">Tạo tài khoản mới</button></p>
        </form>

        <form id="registerForm" hidden novalidate>
          <h3 id="authRegisterTitle">Tạo tài khoản mới</h3>
          <p class="auth-subtitle">Hoàn tất thông tin bên dưới để bắt đầu học tập và sáng tạo.</p>
          <label class="auth-field"><span>Họ và tên</span>
            <input id="registerName" type="text" autocomplete="name" maxlength="40" placeholder="Nguyễn Minh Anh" required>
          </label>
          <div class="auth-field role-field"><span>Vai trò tài khoản</span>
            <div class="role-select" id="registerRole" aria-label="Chọn vai trò tài khoản">
              <button class="role-option active" type="button" data-role-value="student" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z"/><path d="m14 7 3 3"/></svg> Sinh viên</button>
              <button class="role-option" type="button" data-role-value="teacher" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9l9-4 9 4-9 4-9-4Z"/><path d="M7 11v4c0 1.5 2.2 2.6 5 2.6s5-1.1 5-2.6v-4M21 9v5"/></svg> Giảng viên</button>
            </div>
            <span class="role-hint" id="roleHint">Sinh viên: học mỹ thuật, vẽ Studio, lưu triển lãm và nộp bài cho giảng viên chấm.</span>
          </div>
          <label class="auth-field" id="registerClassField"><span>Lớp sinh viên</span>
            <input id="registerClass" type="text" maxlength="30" placeholder="VD: 65CNTT1, 65CNTT2…">
          </label>
          <label class="auth-field"><span>Email</span>
            <input id="registerEmail" type="email" autocomplete="email" placeholder="ten.ban@email.com" required>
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
          <label class="auth-checkbox auth-terms"><input id="registerTerms" type="checkbox" required><span>Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật của ArtCanvas.</span></label>
          <p class="auth-error" id="registerError" role="alert" hidden></p>
          <button class="button button-primary auth-submit" id="registerSubmitBtn" type="submit">Tạo tài khoản</button>
          <p class="auth-switch">Đã có tài khoản? <button class="text-button auth-switch-button" type="button" data-goto-tab="login">Đăng nhập ngay</button></p>
        </form>

        <p class="auth-note">Kết nối an toàn · Mật khẩu được băm bằng chuẩn SHA-256.</p>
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

function renderDesktopNav(session = readSession()) {
  const nav = document.getElementById("desktopNav");
  if (!nav) return;
  const role = session ? session.role : "visitor";
  const items = getRoleNavItems(role);
  nav.innerHTML = items.map((item) => `<a href="${item.href}">${item.label}</a>`).join("");
}

function markActiveNav() {
  renderDesktopNav();
  const currentFile = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  const page = document.body.dataset.page || currentFile;
  const target = page === "home" ? "index" : currentFile;
  document.querySelectorAll(".desktop-nav a, .mobile-nav a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    const file = href.split("#")[0].replace(/\.html$/, "");
    const active = file === target || file === page;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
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
    teacher: "Giảng viên: quản lý bài giảng, giao đề vẽ, chấm điểm & phân tích thành tích lớp."
  };
  roleHint.textContent = hints[role] || "Sinh viên: học mỹ thuật, vẽ Studio, lưu triển lãm và nộp bài cho giảng viên chấm.";
  const regClassField = document.getElementById("registerClassField");
  if (regClassField) regClassField.hidden = role !== "student";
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

const loginAttemptsKey = "artcanvas.loginAttempts.v1";

function getLoginAttemptsMap() {
  try {
    return JSON.parse(sessionStorage.getItem(loginAttemptsKey) || "{}");
  } catch {
    return {};
  }
}

function checkLoginLockout(email) {
  const map = getLoginAttemptsMap();
  const rec = map[email];
  if (!rec || !rec.lockUntil) return 0;
  const remaining = Math.ceil((rec.lockUntil - Date.now()) / 1000);
  if (remaining <= 0) {
    delete map[email];
    sessionStorage.setItem(loginAttemptsKey, JSON.stringify(map));
    return 0;
  }
  return remaining;
}

function recordFailedLogin(email) {
  const map = getLoginAttemptsMap();
  const rec = map[email] || { count: 0, lockUntil: 0 };
  rec.count += 1;
  if (rec.count >= 5) {
    rec.lockUntil = Date.now() + 60 * 1000;
  }
  map[email] = rec;
  sessionStorage.setItem(loginAttemptsKey, JSON.stringify(map));
  return rec;
}

function clearLoginAttempts(email) {
  const map = getLoginAttemptsMap();
  if (map[email]) {
    delete map[email];
    sessionStorage.setItem(loginAttemptsKey, JSON.stringify(map));
  }
}

window.artCheckLoginLockout = checkLoginLockout;
window.artRecordFailedLogin = recordFailedLogin;
window.artClearLoginAttempts = clearLoginAttempts;

function saveUserSession(user, remember = true) {
  const payload = JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role || "student",
    className: user.className || ""
  });
  if (remember) {
    localStorage.setItem(sessionStorageKey, payload);
    sessionStorage.removeItem(sessionStorageKey);
  } else {
    sessionStorage.setItem(sessionStorageKey, payload);
    localStorage.removeItem(sessionStorageKey);
  }
}
window.artSaveUserSession = saveUserSession;

function readSession() {
  try {
    const raw = localStorage.getItem(sessionStorageKey) || sessionStorage.getItem(sessionStorageKey) || "null";
    const value = JSON.parse(raw);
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
    const roleLabel = roleLabels[session.role] || "Sinh viên";
    const accountRole = document.getElementById("accountRole");
    accountRole.textContent = roleLabel;
    accountRole.hidden = false;
    mobileAuthButton.textContent = `Đăng xuất (${session.name})`;
  } else {
    authButton.hidden = false;
    accountChip.hidden = true;
    document.getElementById("accountRole").hidden = true;
    mobileAuthButton.textContent = "Đăng nhập / Đổi vai trò";
  }
  document.querySelectorAll(".nav-admin").forEach((link) => {
    link.hidden = !(session && session.role === "admin");
  });
  renderGuestBar(session);
  markActiveNav();
}

function openAuth(tab = "login") {
  setAuthTab(tab);
  authDialog.showModal();
  const firstInput = document.getElementById(tab === "login" ? "loginEmail" : "registerName");
  firstInput.focus();
}

function completeLogin(user, remember = true) {
  try {
    saveUserSession(user, remember);
  } catch {
    showAuthError(document.getElementById("loginError"), "Trình duyệt không thể lưu phiên đăng nhập.");
    return;
  }
  clearLoginAttempts(user.email.toLowerCase());
  renderAccount();
  document.dispatchEvent(new CustomEvent("artcanvas:sessionchange"));
  authDialog.close();
  loginForm.reset();
  registerForm.reset();
  setRegisterRole("student");
  document.getElementById("passwordMeter").dataset.score = "0";
  document.getElementById("passwordHint").textContent = "Mật khẩu tối thiểu 6 ký tự.";
  showToast(`Chào mừng trở lại, ${user.name}!`);
}

function logout() {
  localStorage.removeItem(sessionStorageKey);
  sessionStorage.removeItem(sessionStorageKey);
  renderAccount();
  document.dispatchEvent(new CustomEvent("artcanvas:sessionchange"));
  showToast("Đã đăng xuất an toàn. Hẹn gặp lại bạn!");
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
  const enterGuest = event.target.closest("[data-enter-guest]");
  if (enterGuest) {
    localStorage.removeItem(sessionStorageKey);
    sessionStorage.removeItem(sessionStorageKey);
    authDialog.close();
    renderAccount();
    document.dispatchEvent(new CustomEvent("artcanvas:sessionchange"));
    showToast("Đang truy cập triển lãm công khai với tư cách Khách.");
    if (!location.pathname.endsWith("visitor-gallery-preview.html")) {
      location.href = "visitor-gallery-preview.html";
    }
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
  const submitBtn = document.getElementById("loginSubmitBtn");
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const remember = document.getElementById("loginRemember")?.checked !== false;
  error.hidden = true;
  if (!emailPattern.test(email)) {
    showAuthError(error, "Vui lòng nhập đúng định dạng email (ví dụ: ten.ban@email.com).");
    return;
  }
  if (!password) {
    showAuthError(error, "Vui lòng nhập mật khẩu của bạn.");
    return;
  }
  const lockedSec = checkLoginLockout(email);
  if (lockedSec > 0) {
    showAuthError(error, `Tài khoản tạm khóa do nhập sai nhiều lần. Vui lòng thử lại sau ${lockedSec} giây hoặc đặt lại mật khẩu.`);
    return;
  }
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Đang xác thực..."; }
  await new Promise((r) => setTimeout(r, 320));
  const users = window.ArtDB ? window.ArtDB.getUsers() : readUsers();
  const user = users.find((item) => item.email.toLowerCase() === email);
  if (user && user.status === "locked") {
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Đăng nhập"; }
    showAuthError(error, "Tài khoản này đang bị tạm khóa. Vui lòng liên hệ Quản trị viên để được hỗ trợ.");
    return;
  }
  const hash = user && user.passwordHash ? await hashPassword(password, user.salt) : null;
  const matched = user && ((user.passwordHash && hash === user.passwordHash) || (user.passwordPlainDemo && password === user.passwordPlainDemo));
  if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Đăng nhập"; }
  if (!matched) {
    const rec = recordFailedLogin(email);
    const left = Math.max(0, 5 - rec.count);
    showAuthError(error, left > 0
      ? `Email hoặc mật khẩu không chính xác. Còn ${left} lần thử trước khi tạm khóa 60 giây.`
      : "Bạn đã nhập sai 5 lần liên tiếp. Vui lòng thử lại sau 60 giây hoặc dùng chức năng Quên mật khẩu.");
    return;
  }
  if (window.ArtDB) window.ArtDB.addLog(`${user.name} (${roleLabels[user.role] || "Sinh viên"})`, "Đăng nhập bằng email");
  completeLogin(user, remember);
});

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.getElementById("registerError");
  const submitBtn = document.getElementById("registerSubmitBtn");
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim().toLowerCase();
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("registerConfirm").value;
  const agreed = document.getElementById("registerTerms")?.checked;
  error.hidden = true;
  if (name.length < 2) {
    showAuthError(error, "Họ và tên cần ít nhất 2 ký tự.");
    return;
  }
  if (!emailPattern.test(email)) {
    showAuthError(error, "Vui lòng nhập đúng định dạng email.");
    return;
  }
  if (password.length < 6) {
    showAuthError(error, "Mật khẩu cần ít nhất 6 ký tự.");
    return;
  }
  if (password !== confirm) {
    showAuthError(error, "Mật khẩu nhập lại không khớp.");
    return;
  }
  if (!agreed) {
    showAuthError(error, "Vui lòng đồng ý với Điều khoản sử dụng & Chính sách bảo mật.");
    return;
  }
  const users = window.ArtDB ? window.ArtDB.getUsers() : readUsers();
  if (users.some((item) => item.email.toLowerCase() === email)) {
    showAuthError(error, "Email này đã được đăng ký. Vui lòng đăng nhập hoặc dùng email khác.");
    return;
  }
  const rawRole = registerRole.querySelector(".role-option.active")?.dataset.roleValue;
  const role = rawRole === "teacher" ? "teacher" : "student";
  const regClassVal = (document.getElementById("registerClass")?.value || "").trim();
  if (role === "student" && regClassVal.length < 2) {
    showAuthError(error, "Vui lòng nhập lớp sinh viên của bạn (VD: 65CNTT1).");
    return;
  }
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Đang tạo tài khoản..."; }
  await new Promise((r) => setTimeout(r, 320));
  const salt = `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
  let user = {
    id: `u-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    name,
    email,
    role,
    className: role === "teacher" ? "Khoa Mỹ thuật" : regClassVal,
    status: "active",
    salt,
    passwordHash: await hashPassword(password, salt),
    createdAt: new Date().toISOString()
  };
  if (window.ArtDB && typeof window.ArtDB.createUserOnMockApi === "function") {
    const synced = await window.ArtDB.createUserOnMockApi(user);
    if (synced) user = synced;
  }
  users.unshift(user);
  try {
    if (window.ArtDB) window.ArtDB.saveUsers(users);
    else localStorage.setItem(usersStorageKey, JSON.stringify(users));
  } catch {
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Tạo tài khoản"; }
    showAuthError(error, "Không thể lưu tài khoản. Vui lòng thử lại.");
    return;
  }
  if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Tạo tài khoản"; }
  if (window.ArtDB) window.ArtDB.addLog(`${user.name} (${roleLabels[role]})`, "Đăng ký tài khoản mới");
  completeLogin(user, true);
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
  { id: "studio", title: "Thực hành sáng tạo", href: "student-canvas.html" }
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
  cta.href = next ? next.href : "student-canvas.html";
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

/* Kiểm tra chế độ bảo trì Server từ Quản trị viên */
(function enforceMaintenanceMode() {
  try {
    const cfg = JSON.parse(localStorage.getItem("artcanvas.serverConfig.v1") || "null");
    const session = readSession();
    const file = (location.pathname.split("/").pop() || "").toLowerCase();
    const exempt = ["login.html", "403.html", "404.html", "admin-dashboard.html", "admin-user-management.html", "admin-catalog-config.html", "quan-tri.html"];
    if (cfg && cfg.maintenanceMode && (!session || session.role !== "admin") && !exempt.includes(file)) {
      location.replace("403.html?reason=maintenance");
    }
  } catch {
    // ignore
  }
})();

const pendingFlash = sessionStorage.getItem(flashKey);
if (pendingFlash) {
  sessionStorage.removeItem(flashKey);
  showToast(pendingFlash);
}

function applyDynamicAttributes(root = document) {
  root.querySelectorAll("[data-bar-width]").forEach((el) => {
    el.style.width = el.dataset.barWidth;
  });
  root.querySelectorAll("[data-swatch]").forEach((el) => {
    el.style.background = el.dataset.swatch;
  });
}
applyDynamicAttributes();
new MutationObserver(() => applyDynamicAttributes()).observe(document.body, { childList: true, subtree: true });
