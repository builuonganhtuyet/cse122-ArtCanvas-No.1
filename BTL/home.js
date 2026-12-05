/* Trang chủ */

const roleData = {
  visitor: {
    title: "Khách tham quan",
    subtitle: "Visitor",
    description: "Không cần tài khoản để bắt đầu hành trình nghệ thuật. Khám phá tác phẩm, học thuật ngữ và trải nghiệm các công cụ sáng tạo.",
    features: ["Xem bảo tàng công khai", "Học flashcard", "Thử xưởng phối màu", "Khám phá studio"],
    icon: '<circle cx="12" cy="8" r="3.2"/><path d="M5 20c0-4 2.8-6.5 7-6.5s7 2.5 7 6.5"/><circle cx="18.5" cy="9" r="2.5"/>'
  },
  student: {
    title: "Học sinh sáng tạo",
    subtitle: "Student",
    description: "Một không gian để học, thực hành và lưu giữ ý tưởng. Tiến độ và tác phẩm được xem như một hành trình phát triển cá nhân.",
    features: ["Vẽ và lưu tác phẩm", "Làm quiz kiểm tra", "Lưu bảng màu", "Xem gallery cá nhân"],
    icon: '<path d="m3 8 9-4 9 4-9 4-9-4Z"/><path d="M6 10v5c3 2.5 9 2.5 12 0v-5M21 8v6"/>'
  },
  teacher: {
    title: "Giáo viên dẫn dắt",
    subtitle: "Teacher",
    description: "Thiết kế hành trình học, giao nhiệm vụ và nhận xét trực quan. Trọng tâm là giúp người học hiểu lý do đằng sau mỗi lựa chọn sáng tạo.",
    features: ["Dựng bài giảng", "Giao đề vẽ", "Chấm và nhận xét", "Theo dõi tiến độ"],
    icon: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4M8 21h8M7 9h10M7 13h6"/>'
  },
  admin: {
    title: "Quản trị viên",
    subtitle: "Admin",
    description: "Quản lý nội dung, thư viện tác phẩm, tài khoản và cấu hình hệ thống để môi trường học tập luôn rõ ràng, an toàn.",
    features: ["Quản lý người dùng", "Cấu hình thư viện", "Quản lý nút vẽ", "Theo dõi hệ thống"],
    icon: '<path d="M12 3 4 6v5c0 5 3.3 8.5 8 10 4.7-1.5 8-5 8-10V6l-8-3Z"/><circle cx="12" cy="11" r="3"/><path d="M12 14v4"/>'
  }
};


const roleTabs = document.getElementById("roleTabs");
const roleDetail = document.getElementById("roleDetail");

function renderRole(role) {
  const item = roleData[role];
  roleDetail.innerHTML = `
    <div class="role-detail-top">
      <span class="role-detail-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${item.icon}</svg></span>
      <div><h3>${item.title}</h3><span>${item.subtitle}</span></div>
    </div>
    <p>${item.description}</p>
    <ul class="role-features">${item.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
  `;
}

roleTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-role]");
  if (!button) return;
  roleTabs.querySelectorAll("button").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderRole(button.dataset.role);
});


renderRole("visitor");

document.querySelectorAll("[data-count]").forEach((element) => {
  const target = Number(element.dataset.count);
  if (prefersReducedMotion || !target) return;
  const start = performance.now();
  const duration = 1200;
  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = String(Math.round(target * eased)).padStart(2, "0");
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
