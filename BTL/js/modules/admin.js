/* Khu quản trị */

const adminGate = document.getElementById("adminGate");
const adminWorkspace = document.getElementById("adminWorkspace");
const adminStats = document.getElementById("adminStats");
const adminUsers = document.getElementById("adminUsers");
const adminArtworks = document.getElementById("adminArtworks");
const adminUserCount = document.getElementById("adminUserCount");
const adminArtCount = document.getElementById("adminArtCount");
const navAdmin = document.getElementById("navAdmin");
const adminRoleNames = { student: "Học sinh", teacher: "Giáo viên", admin: "Quản trị" };

function isAdmin() {
  const session = readSession();
  return !!session && session.role === "admin";
}

function adminRoleTag(role) {
  const safeRole = adminRoleNames[role] ? role : "student";
  return `<span class="admin-tag ${safeRole}">${adminRoleNames[safeRole]}</span>`;
}

function renderAdmin() {
  const session = readSession();
  const admin = isAdmin();
  if (navAdmin) navAdmin.hidden = !admin;

  adminGate.innerHTML = admin
    ? `<div class="admin-banner on"><span class="banner-dot"></span><p>Đang quản trị với tư cách <strong>${escapeHtml(session.name)}</strong>. Mọi thay đổi chỉ áp dụng trên trình duyệt này.</p><button class="button button-small button-ghost" type="button" data-admin-refresh>Làm mới</button></div>`
    : `<div class="admin-banner"><span class="banner-dot warn"></span><p>${session ? `Tài khoản <strong>${escapeHtml(session.name)}</strong> đang ở vai trò ${adminRoleNames[session.role] || "học sinh"} nên chỉ xem được giới thiệu.` : "Khu quản trị yêu cầu tài khoản quản trị."} Đăng ký bằng mã mời (demo: <strong>admin2026</strong>) để mở bảng quản lý.</p><button class="button button-small button-primary" type="button" data-admin-auth>Đăng ký quản trị</button></div>`;

  adminWorkspace.hidden = !admin;
  if (!admin) return;

  const users = readUsers().slice().sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  const gallery = readGallery();
  const grades = readGrades();
  const students = users.filter((user) => (user.role || "student") === "student").length;
  const teachers = users.filter((user) => user.role === "teacher").length;
  const graded = gallery.filter((item) => grades[item.id]).length;

  adminStats.innerHTML = `
    <div class="admin-stat"><strong>${users.length}</strong><span>tài khoản</span></div>
    <div class="admin-stat stat-blue"><strong>${students}</strong><span>học sinh</span></div>
    <div class="admin-stat stat-warm"><strong>${teachers}</strong><span>giáo viên</span></div>
    <div class="admin-stat stat-good"><strong>${gallery.length}</strong><span>tác phẩm · ${graded} đã chấm</span></div>
  `;

  adminUserCount.textContent = `${users.length} tài khoản`;
  adminUsers.innerHTML = users.length
    ? users.map((user) => {
      const role = adminRoleNames[user.role] ? user.role : "student";
      const initial = escapeHtml((user.name || "A").trim().charAt(0).toUpperCase() || "A");
      return `
        <div class="admin-row">
          <span class="admin-avatar" aria-hidden="true">${initial}</span>
          <div class="admin-row-main"><h4>${escapeHtml(user.name || "Ẩn danh")}</h4><span>${escapeHtml(user.email || "")} · Tạo ${user.createdAt ? formatDay(user.createdAt) : "—"}</span></div>
          ${adminRoleTag(role)}
          <button class="admin-delete" type="button" data-admin-delete-user="${escapeHtml(user.id)}" data-confirm="0" aria-label="Xóa tài khoản ${escapeHtml(user.name || "")}"><span>Xóa</span></button>
        </div>`;
    }).join("")
    : `<p class="admin-empty">Chưa có tài khoản nào trên trình duyệt này.</p>`;

  adminArtCount.textContent = `${gallery.length} tác phẩm`;
  adminArtworks.innerHTML = gallery.length
    ? gallery.map((item) => {
      const grade = grades[item.id];
      const kind = item.id.startsWith("seed-") ? "Mẫu" : item.kind === "upload" ? "Đăng tải" : "Studio";
      return `
        <div class="admin-row">
          <img class="admin-thumb" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy">
          <div class="admin-row-main"><h4>${escapeHtml(item.title)}</h4><span>${escapeHtml(item.author || "Ẩn danh")} · ${formatDay(item.createdAt)}</span></div>
          <span class="admin-tag kind">${kind}</span>
          <span class="admin-grade${grade ? " graded" : ""}">${grade ? grade.avg.toFixed(1) : "—"}</span>
          <button class="admin-delete" type="button" data-admin-delete-artwork="${escapeHtml(item.id)}" data-confirm="0" aria-label="Xóa tác phẩm ${escapeHtml(item.title)}"><span>Xóa</span></button>
        </div>`;
    }).join("")
    : `<p class="admin-empty">Triển lãm chưa có tác phẩm nào.</p>`;
}

function armAdminDelete(button) {
  document.querySelectorAll(".admin-delete[data-confirm='1']").forEach((item) => {
    if (item === button) return;
    item.dataset.confirm = "0";
    item.classList.remove("armed");
    const label = item.querySelector("span");
    if (label) label.textContent = "Xóa";
  });
  if (button.dataset.confirm === "1") return true;
  button.dataset.confirm = "1";
  button.classList.add("armed");
  const label = button.querySelector("span");
  if (label) label.textContent = "Chắc chắn?";
  setTimeout(() => {
    if (button.dataset.confirm !== "1") return;
    button.dataset.confirm = "0";
    button.classList.remove("armed");
    if (label) label.textContent = "Xóa";
  }, 3200);
  return false;
}

adminGate.addEventListener("click", (event) => {
  if (event.target.closest("[data-admin-auth]")) {
    openAuth("register");
    setRegisterRole("admin");
    return;
  }
  if (event.target.closest("[data-admin-refresh]")) {
    renderAdmin();
    showToast("Đã làm mới bảng quản trị.");
  }
});

adminUsers.addEventListener("click", (event) => {
  const button = event.target.closest("[data-admin-delete-user]");
  if (!button || !armAdminDelete(button)) return;
  const session = readSession();
  const id = button.dataset.adminDeleteUser;
  if (session && session.id === id) {
    showToast("Không thể xóa tài khoản đang đăng nhập.");
    return;
  }
  const users = readUsers();
  const target = users.find((user) => user.id === id);
  if (!target) return;
  try {
    localStorage.setItem(usersStorageKey, JSON.stringify(users.filter((user) => user.id !== id)));
  } catch {
    showToast("Không xóa được tài khoản. Hãy thử lại.");
    return;
  }
  renderAdmin();
  showToast(`Đã xóa tài khoản ${target.name}.`);
});

adminArtworks.addEventListener("click", (event) => {
  const button = event.target.closest("[data-admin-delete-artwork]");
  if (!button || !armAdminDelete(button)) return;
  const id = button.dataset.adminDeleteArtwork;
  const gallery = readGallery();
  const target = gallery.find((item) => item.id === id);
  if (!target) return;
  try {
    localStorage.setItem(galleryStorageKey, JSON.stringify(gallery.filter((item) => item.id !== id)));
  } catch {
    showToast("Không xóa được tác phẩm. Hãy thử lại.");
    return;
  }
  const grades = readGrades();
  if (grades[id]) {
    delete grades[id];
    try {
      writeGrades(grades);
    } catch {
      showToast("Đã xóa tác phẩm nhưng chưa xóa được điểm cũ.");
    }
  }
  renderAdmin();
  showToast(`Đã xóa tác phẩm “${target.title}” khỏi triển lãm.`);
});


renderAdmin();
document.addEventListener("artcanvas:sessionchange", renderAdmin);
document.addEventListener("artcanvas:userssynced", renderAdmin);
