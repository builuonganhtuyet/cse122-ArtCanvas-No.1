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
    title: "Sinh viên sáng tạo",
    subtitle: "Student",
    description: "Không gian học tập, thực hành vẽ trên Studio Canvas, lưu giữ tác phẩm trong Gallery và nộp bài trực tiếp cho Giảng viên chấm.",
    features: ["Bảng điều khiển & ôn nhanh", "Studio vẽ + Phối cảnh + AI", "Gallery & So sánh tác phẩm", "Nộp bài theo đề vẽ"],
    icon: '<path d="m3 8 9-4 9 4-9 4-9-4Z"/><path d="M6 10v5c3 2.5 9 2.5 12 0v-5M21 8v6"/>'
  },
  teacher: {
    title: "Giảng viên dẫn dắt",
    subtitle: "Lecturer",
    description: "Xây dựng bài giảng lý thuyết, giao đề vẽ kèm tiêu chí, chấm bài trực quan bằng lưới 1/3 & soi sáng–tối, và theo dõi biểu đồ thành tích lớp.",
    features: ["Quản lý bài giảng lý thuyết", "Giao đề vẽ & hạn nộp", "Chấm bài & nhận xét 4 tiêu chí", "Phân tích thành tích lớp"],
    icon: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4M8 21h8M7 9h10M7 13h6"/>'
  },
  admin: {
    title: "Quản trị viên Server",
    subtitle: "Administrator",
    description: "Cai quản toàn bộ hệ thống ArtCanvas: quản lý tài khoản & phân lớp, bật/tắt quyền Khách, chế độ bảo trì, cấu hình thể loại/cọ và nhật ký server.",
    features: ["Giám sát Server & bảo trì", "Quản lý tài khoản & lớp (CRUD)", "Cấu hình thể loại & nét bút", "Nhật ký & sao lưu db.json"],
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

/* Thử thách sáng tạo hôm nay */
const dailyPrompts = [
  {
    title: "Hoàng hôn phản chiếu trên mặt hồ yên tĩnh",
    level: "Cơ bản · 5 phút",
    tip: "Đặt đường chân trời ở vạch 1/3 dưới, dùng màu nóng cho bầu trời và nét ngang nhẹ cho mặt nước.",
    guide: "thirds",
    palette: ["#243B55", "#5C6F91", "#E98B5A", "#F6D399"]
  },
  {
    title: "Chiếc bình gốm và hai quả cam trên bàn gỗ",
    level: "Ánh sáng · 5 phút",
    tip: "Chọn một hướng sáng từ trái sang phải. Nhớ thêm bóng đổ dưới đáy bình để đồ vật bám chắc trên mặt bàn.",
    guide: "thirds",
    palette: ["#2B2D42", "#4659E8", "#F18A4E", "#F4EAD5"]
  },
  {
    title: "Cánh bướm hoặc mặt nạ họa tiết đối xứng",
    level: "Đối xứng · 3 phút",
    tip: "Bật chế độ Vẽ đối xứng dọc trong Studio — chỉ cần vẽ nửa bên trái, nửa bên phải sẽ tự hoàn thiện cân đối!",
    guide: "symmetry",
    palette: ["#1D3557", "#457B9D", "#E63946", "#F4D35E"]
  },
  {
    title: "Con phố nhỏ dẫn về chân trời một điểm tụ",
    level: "Phối cảnh · 5 phút",
    tip: "Bật lưới Phối cảnh 1 điểm tụ trong Studio: mọi mái nhà, vỉa hè và hàng cây đều hội tụ về tâm chân trời.",
    guide: "perspective",
    palette: ["#283845", "#5B8E7D", "#F4A259", "#F7EDE2"]
  },
  {
    title: "Bức tranh trừu tượng thể hiện giai điệu vui tươi",
    level: "Cảm xúc · 3 phút",
    tip: "Kết hợp hình tròn, tam giác và đường cong lặp lại có biến đổi kích thước theo tỷ lệ màu 60–30–10.",
    guide: "golden",
    palette: ["#1F2041", "#4B3F72", "#FFC857", "#E65F5C"]
  },
  {
    title: "Ngọn hải đăng giữa đêm sao phong cách Ấn tượng",
    level: "Màu tương phản · 5 phút",
    tip: "Dùng cặp màu bổ sung Xanh đậm – Vàng ấm và các nét cọ ngắn rời để tạo cảm giác bầu trời đang chuyển động.",
    guide: "thirds",
    palette: ["#173A73", "#416FAE", "#E7C95B", "#F2E8C8"]
  },
  {
    title: "Cá chép trông trăng cách điệu theo tranh dân gian Đông Hồ",
    level: "Dân gian · 6 phút",
    tip: "Đi nét viền đen chắc tay trước, sau đó tô các mảng màu phẳng ấm (đỏ son, vàng nghệ, xanh chàm) trên nền giấy điệp.",
    guide: "golden",
    palette: ["#8A2F22", "#E8C457", "#2F5D46", "#F4EAD5"]
  },
  {
    title: "Phác thảo khối cầu & tách trà đơn sắc luyện 5 vùng sáng–tối",
    level: "Sắc độ · 4 phút",
    tip: "Chỉ dùng 1 tông màu đậm–nhạt và bật chế độ Soi Sáng–Tối (phím G) để kiểm tra rõ 5 vùng Highlight đến Cast Shadow.",
    guide: "thirds",
    palette: ["#1B1E2C", "#4A5168", "#9BA3B8", "#F4F1EA"]
  },
  {
    title: "Góc quán cà phê sáng với bảng màu tương đồng ấm áp",
    level: "Màu tương đồng · 5 phút",
    tip: "Chọn 3 sắc độ gần nhau trên vòng màu (nâu đất, cam mật ong, vàng kem) và chừa 10% xanh lam nhạt làm điểm nhấn mát mắt.",
    guide: "perspective",
    palette: ["#5C3A21", "#C67D3B", "#F2C97D", "#5B8E9B"]
  }
];

const today = new Date();
const localDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000;
let currentPromptIndex = localDay % dailyPrompts.length;

function renderDailyPrompt() {
  const prompt = dailyPrompts[currentPromptIndex];
  const titleEl = document.getElementById("promptTitle");
  const levelEl = document.getElementById("promptLevel");
  const tipEl = document.getElementById("promptTip");
  const swatchesEl = document.getElementById("promptSwatches");
  if (!titleEl || !swatchesEl) return;
  titleEl.textContent = prompt.title;
  levelEl.textContent = prompt.level;
  tipEl.textContent = `Mẹo: ${prompt.tip}`;
  swatchesEl.innerHTML = prompt.palette
    .map((color) => `<span class="prompt-swatch" data-swatch="${color}" title="${color}"><em>${color}</em></span>`)
    .join("");
}

const shufflePromptBtn = document.getElementById("shufflePrompt");
if (shufflePromptBtn) {
  shufflePromptBtn.addEventListener("click", () => {
    currentPromptIndex = (currentPromptIndex + 1) % dailyPrompts.length;
    renderDailyPrompt();
  });
}

const startPromptBtn = document.getElementById("startPromptStudio");
if (startPromptBtn) {
  startPromptBtn.addEventListener("click", () => {
    const prompt = dailyPrompts[currentPromptIndex];
    try {
      localStorage.setItem("artcanvas.studioPalette.v1", JSON.stringify(prompt.palette));
      localStorage.setItem(studioPromptKey, JSON.stringify(prompt));
    } catch {
      // ignore storage errors
    }
    flash(`Đã nạp thử thách “${prompt.title}” vào Studio!`);
    location.href = "student-canvas.html";
  });
}

renderDailyPrompt();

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
