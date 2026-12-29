/* ArtCanvas Mock API Layer (tương thích MockAPI.io + db.json + LocalStorage) */

(function initArtDB() {
  const MOCKAPI_USERS_URL = "https://6b32fe50bd82a1468495de67.mockapi.io/api/v1/user";

  const KEYS = {
    users: "artcanvas.users.v1",
    gallery: "artcanvas.gallery.v1",
    grades: "artcanvas.grades.v1",
    genres: "artcanvas.genres.v1",
    lessons: "artcanvas.lessons.v1",
    assignments: "artcanvas.assignments.v1",
    brushPresets: "artcanvas.brushPresets.v1",
    feedbacks: "artcanvas.feedbacks.v1",
    serverConfig: "artcanvas.serverConfig.v1",
    logs: "artcanvas.logs.v1",
    aiReports: "artcanvas.aiReports.v1"
  };

  const DEFAULT_DATA = {
    users: [
      { id: "u-sv-1", name: "Nguyễn Minh Anh", email: "sinhvien@artcanvas.edu.vn", role: "student", className: "65CNTT1", status: "active", salt: "seed-sv-1", passwordPlainDemo: "123456", createdAt: "2026-11-01T08:00:00.000Z" },
      { id: "u-sv-2", name: "Trần Quốc Bảo", email: "quocbao@artcanvas.edu.vn", role: "student", className: "65CNTT1", status: "active", salt: "seed-sv-2", passwordPlainDemo: "123456", createdAt: "2026-11-03T09:15:00.000Z" },
      { id: "u-sv-3", name: "Lê Thu Hà", email: "thuha@artcanvas.edu.vn", role: "student", className: "65CNTT2", status: "active", salt: "seed-sv-3", passwordPlainDemo: "123456", createdAt: "2026-11-05T10:30:00.000Z" },
      { id: "u-gv-1", name: "ThS. Trần Lan Hương", email: "giangvien@artcanvas.edu.vn", role: "teacher", className: "Khoa Mỹ thuật", status: "active", salt: "seed-gv-1", passwordPlainDemo: "123456", createdAt: "2026-10-20T07:30:00.000Z" },
      { id: "u-gv-2", name: "GV. Phạm Đức Minh", email: "ducminh@artcanvas.edu.vn", role: "teacher", className: "Khoa Mỹ thuật", status: "active", salt: "seed-gv-2", passwordPlainDemo: "123456", createdAt: "2026-10-25T08:00:00.000Z" },
      { id: "u-ad-1", name: "Quản trị Hệ thống", email: "admin@artcanvas.edu.vn", role: "admin", className: "Quản trị Server", status: "active", salt: "seed-ad-1", passwordPlainDemo: "admin2026", createdAt: "2026-10-01T07:00:00.000Z" }
    ],
    genres: [
      { id: "g-phong-canh", name: "Phong cảnh", en: "Landscape", description: "Ba lớp không gian tiền cảnh – trung cảnh – hậu cảnh cùng phối cảnh không khí.", palette: ["#243B55", "#5C6F91", "#E98B5A", "#F6D399"], enabled: true },
      { id: "g-tinh-vat", name: "Tĩnh vật", en: "Still Life", description: "Nghiên cứu hình khối cơ bản (cầu, trụ, hộp), hướng sáng và bóng đổ mỏ neo.", palette: ["#F7F4ED", "#4659E8", "#E2453F", "#345B68"], enabled: true },
      { id: "g-chan-dung", name: "Chân dung", en: "Portrait", description: "Tỷ lệ khuôn mặt, ánh sáng Rembrandt và biểu cảm ánh mắt.", palette: ["#241D18", "#C98D5A", "#E8B87E", "#FFE2CF"], enabled: true },
      { id: "g-phoi-canh", name: "Phối cảnh kiến trúc", en: "Perspective", description: "Đường chân trời, điểm tụ 1–2 điểm và tỷ lệ thu nhỏ theo chiều sâu.", palette: ["#283845", "#5B8E7D", "#F4A259", "#F7EDE2"], enabled: true },
      { id: "g-truu-tuong", name: "Trừu tượng & Cảm xúc", en: "Abstract", description: "Nhịp điệu đường nét, mảng khối và hòa sắc theo tâm trạng.", palette: ["#1F2041", "#4659E8", "#FFC857", "#E65F5C"], enabled: true },
      { id: "g-dan-gian", name: "Tranh dân gian Việt Nam", en: "Folk Art", description: "Nét viền chắc, mảng màu phẳng ấm áp phong cách Đông Hồ & Hàng Trống.", palette: ["#8A2F22", "#E8C457", "#2F5D46", "#F4EAD5"], enabled: true }
    ],
    lessons: [
      { id: "les-1", title: "Quy tắc Một phần ba (Rule of Thirds) & Điểm nhấn", category: "Bố cục", level: "Cơ bản", duration: "15 phút", summary: "Chia khung hình thành lưới 3×3 và đặt chủ thể vào 4 giao điểm vàng để bố cục giàu sức sống.", objectives: ["Nhận biết 4 điểm mạnh trên lưới 3×3", "Đặt đường chân trời ở vạch 1/3 trên hoặc dưới", "Ứng dụng lưới 1/3 trong Studio Canvas"], author: "ThS. Trần Lan Hương", status: "published", updatedAt: "2026-11-28T09:00:00.000Z" },
      { id: "les-2", title: "Vòng tròn màu, Quy tắc 60–30–10 & Độ tương phản Sáng–Tối", category: "Màu sắc", level: "Cơ bản", duration: "20 phút", summary: "Phân biệt phối màu Tương phản, Tương đồng, Tam giác và kiểm tra sắc độ đen trắng (Value Check).", objectives: ["Vận dụng 6 quy tắc phối màu", "Phân bổ tỷ lệ 60–30–10", "Kiểm tra tương phản bằng chế độ Soi Sáng–Tối"], author: "ThS. Trần Lan Hương", status: "published", updatedAt: "2026-11-30T10:30:00.000Z" },
      { id: "les-3", title: "Phối cảnh 1 điểm tụ: Từ đường chân trời đến khối nhà có chiều sâu", category: "Phối cảnh", level: "Trung cấp", duration: "25 phút", summary: "Nắm vững 4 bước dựng hình phối cảnh 1 điểm tụ: đường tầm mắt, tia dẫn hội tụ, dựng khối và tô mảng sáng–tối.", objectives: ["Xác định đường chân trời & điểm tụ", "Vẽ tia dẫn hội tụ chính xác", "Tạo chiều sâu không khí"], author: "GV. Phạm Đức Minh", status: "published", updatedAt: "2026-12-02T14:00:00.000Z" },
      { id: "les-4", title: "5 vùng Sáng – Tối trên hình khối & Ánh sáng Rembrandt", category: "Ánh sáng", level: "Trung cấp", duration: "20 phút", summary: "Phân tích Điểm sáng mạnh, Trung gian, Tối lõi, Phản quang và Bóng đổ trên khối cầu 3D.", objectives: ["Chỉ đúng 5 vùng sáng–tối", "Vẽ bóng đổ làm mỏ neo", "Điều chỉnh tương phản tạo kịch tính"], author: "ThS. Trần Lan Hương", status: "published", updatedAt: "2026-12-04T08:45:00.000Z" }
    ],
    assignments: [
      { id: "asg-1", title: "Phong cảnh hoàng hôn theo quy tắc 1/3", genre: "Phong cảnh", dueDate: "2026-12-18", criteria: "Đặt đường chân trời ở vạch 1/3, tách rõ 3 lớp không gian và dùng bảng màu ấm – lạnh hài hòa.", maxScore: 10, author: "ThS. Trần Lan Hương", status: "open", createdAt: "2026-12-01T08:00:00.000Z" },
      { id: "asg-2", title: "Tĩnh vật bình hoa & quả với ánh sáng nghiêng 45°", genre: "Tĩnh vật", dueDate: "2026-12-22", criteria: "Sắp xếp số lẻ, thể hiện đủ 5 vùng sáng–tối trên khối và có bóng đổ rõ trên mặt bàn.", maxScore: 10, author: "ThS. Trần Lan Hương", status: "open", createdAt: "2026-12-03T09:00:00.000Z" },
      { id: "asg-3", title: "Phác thảo góc phố phối cảnh 1 điểm tụ", genre: "Phối cảnh kiến trúc", dueDate: "2026-12-28", criteria: "Bật lưới 1 điểm tụ trong Studio, các đường mái và vỉa hè hội tụ chuẩn về điểm tụ trung tâm.", maxScore: 10, author: "GV. Phạm Đức Minh", status: "open", createdAt: "2026-12-05T10:00:00.000Z" }
    ],
    gallery: [
      { id: "seed-hoang-hon", kind: "upload", source: "studio", title: "Hoàng hôn quê em", author: "Nguyễn Minh Anh", authorEmail: "sinhvien@artcanvas.edu.vn", genre: "Phong cảnh", assignmentId: "asg-1", visibility: "public", note: "Áp dụng lưới 1/3 và cặp màu nóng lạnh hoàng hôn.", image: "assets/artworks/student-sunset.jpg", createdAt: "2026-12-04T09:30:00.000Z" },
      { id: "seed-binh-hoa", kind: "upload", source: "upload", title: "Bình hoa ngày nắng", author: "Trần Quốc Bảo", authorEmail: "quocbao@artcanvas.edu.vn", genre: "Tĩnh vật", assignmentId: "asg-2", visibility: "public", note: "Nghiên cứu ánh sáng tự nhiên chiếu từ cửa sổ bên trái.", image: "assets/artworks/student-flowers.jpg", createdAt: "2026-12-05T14:20:00.000Z" },
      { id: "seed-ban-cung-ban", kind: "upload", source: "upload", title: "Bạn cùng bàn", author: "Lê Thu Hà", authorEmail: "thuha@artcanvas.edu.vn", genre: "Chân dung", assignmentId: "asg-1", visibility: "public", note: "Ký họa chân dung bán thân với tông màu ấm.", image: "assets/artworks/student-portrait.jpg", createdAt: "2026-12-06T16:10:00.000Z" }
    ],
    grades: {
      "seed-hoang-hon": { scores: { layout: 8.5, color: 9.0, idea: 8.5, finish: 8.0 }, avg: 8.5, comment: "Bố cục 1/3 rất chắc, ánh nắng hoàng hôn chuyển sắc ấm áp. Lần sau thử đẩy đậm thêm lớp tiền cảnh để chiều sâu rõ hơn.", teacher: "ThS. Trần Lan Hương", gradedAt: "2026-12-05T10:15:00.000Z" },
      "seed-binh-hoa": { scores: { layout: 8.0, color: 8.5, idea: 8.0, finish: 7.5 }, avg: 8.0, comment: "Màu sắc tươi tắn, vị trí bình hoa cân đối. Em chú ý nhấn đậm bóng đổ sát chân bình để vật bám chắc vào mặt bàn hơn nhé.", teacher: "ThS. Trần Lan Hương", gradedAt: "2026-12-06T09:00:00.000Z" }
    },
    brushPresets: [
      { id: "bp-brush", tool: "brush", name: "Bút vẽ mượt", defaultSize: 12, defaultOpacity: 100, enabled: true },
      { id: "bp-pencil", tool: "pencil", name: "Bút chì phác thảo", defaultSize: 6, defaultOpacity: 75, enabled: true },
      { id: "bp-soft", tool: "soft", name: "Cọ mềm / Màu nước", defaultSize: 22, defaultOpacity: 65, enabled: true },
      { id: "bp-marker", tool: "marker", name: "Bút dạ quang", defaultSize: 16, defaultOpacity: 80, enabled: true },
      { id: "bp-spray", tool: "spray", name: "Bình phun sơn", defaultSize: 18, defaultOpacity: 70, enabled: true },
      { id: "bp-symmetry", tool: "symmetry", name: "Chế độ vẽ đối xứng & Mandala", defaultSize: 10, defaultOpacity: 100, enabled: true }
    ],
    feedbacks: [
      { id: "fb-1", name: "Ngọc Linh (Khách)", topic: "Phối cảnh & Không gian", content: "Rất thích bảo tàng mini và công cụ soi tỉ lệ vàng! Mong hệ thống bổ sung thêm chuyên đề phối cảnh 2 điểm tụ cho kiến trúc phố cổ.", createdAt: "2026-12-05T11:20:00.000Z" },
      { id: "fb-2", name: "Minh Tuấn (Khách)", topic: "Tranh dân gian Việt Nam", content: "Nên thêm bài phân tích bảng màu và chất liệu giấy dó trong tranh Đông Hồ để sinh viên tìm hiểu nghệ thuật truyền thống.", createdAt: "2026-12-06T15:40:00.000Z" }
    ],
    serverConfig: {
      allowGuestGallery: true,
      allowGuestFeedback: true,
      maintenanceMode: false,
      announcement: "Học kỳ 1 năm học 2026–2027 · Hạn nộp bài tập Phối cảnh 1 điểm tụ: 28/12/2026."
    },
    logs: [
      { time: "2026-12-06T16:10:00.000Z", actor: "Lê Thu Hà (Sinh viên)", action: "Nộp tác phẩm “Bạn cùng bàn” vào Triển lãm" },
      { time: "2026-12-06T09:00:00.000Z", actor: "ThS. Trần Lan Hương (Giảng viên)", action: "Chấm điểm “Bình hoa ngày nắng” — 8.0 điểm" },
      { time: "2026-12-05T10:15:00.000Z", actor: "ThS. Trần Lan Hương (Giảng viên)", action: "Chấm điểm “Hoàng hôn quê em” — 8.5 điểm" },
      { time: "2026-12-01T08:00:00.000Z", actor: "Quản trị Hệ thống (Quản trị)", action: "Khởi tạo dữ liệu học kỳ & cấu hình Server Online" }
    ]
  };

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return structuredClone ? structuredClone(fallback) : JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function seedIfMissing() {
    Object.keys(KEYS).forEach((name) => {
      try {
        if (localStorage.getItem(KEYS[name]) === null) {
          safeWrite(KEYS[name], DEFAULT_DATA[name]);
        }
      } catch {
        // ignore
      }
    });
  }

  function addLog(actor, action) {
    const logs = safeRead(KEYS.logs, DEFAULT_DATA.logs);
    logs.unshift({ time: new Date().toISOString(), actor: actor || "Hệ thống", action });
    safeWrite(KEYS.logs, logs.slice(0, 40));
  }

  function exportAllJson() {
    return {
      users: safeRead(KEYS.users, DEFAULT_DATA.users),
      genres: safeRead(KEYS.genres, DEFAULT_DATA.genres),
      lessons: safeRead(KEYS.lessons, DEFAULT_DATA.lessons),
      assignments: safeRead(KEYS.assignments, DEFAULT_DATA.assignments),
      artworks: safeRead(KEYS.gallery, DEFAULT_DATA.gallery),
      reviews: safeRead(KEYS.grades, DEFAULT_DATA.grades),
      brushPresets: safeRead(KEYS.brushPresets, DEFAULT_DATA.brushPresets),
      feedbacks: safeRead(KEYS.feedbacks, DEFAULT_DATA.feedbacks),
      serverConfig: safeRead(KEYS.serverConfig, DEFAULT_DATA.serverConfig),
      logs: safeRead(KEYS.logs, DEFAULT_DATA.logs),
      aiReports: safeRead(KEYS.aiReports, [])
    };
  }

  async function hydrateFromDbJson() {
    if (!window.fetch || location.protocol === "file:") return false;
    try {
      const res = await fetch("db.json", { cache: "no-store" });
      if (!res.ok) return false;
      const remote = await res.json();
      const map = [
        ["users", KEYS.users],
        ["genres", KEYS.genres],
        ["lessons", KEYS.lessons],
        ["assignments", KEYS.assignments],
        ["artworks", KEYS.gallery],
        ["reviews", KEYS.grades],
        ["brushPresets", KEYS.brushPresets],
        ["feedbacks", KEYS.feedbacks],
        ["serverConfig", KEYS.serverConfig],
        ["logs", KEYS.logs]
      ];
      let updated = false;
      map.forEach(([prop, key]) => {
        if (remote[prop] !== undefined && localStorage.getItem(key) === null) {
          safeWrite(key, remote[prop]);
          updated = true;
        }
      });
      if (updated) {
        document.dispatchEvent(new CustomEvent("artcanvas:dbhydrated"));
      }
      return true;
    } catch {
      return false;
    }
  }

  function getAiReports() {
    return safeRead(KEYS.aiReports, []);
  }

  function saveAiReport(report) {
    const list = getAiReports();
    const item = {
      id: report.id || `ai-${Date.now()}`,
      createdAt: report.createdAt || new Date().toISOString(),
      ...report
    };
    list.unshift(item);
    safeWrite(KEYS.aiReports, list.slice(0, 50));
    addLog(item.author || "Sinh viên", `Lưu báo cáo AI (${item.decision === "edited" ? "đã chỉnh sửa" : "chấp nhận"})`);
    return item;
  }

  function deleteAiReport(id) {
    const next = getAiReports().filter((r) => r.id !== id);
    safeWrite(KEYS.aiReports, next);
    return next;
  }

  function searchArtworks(query = "", genre = "all") {
    const q = query.trim().toLowerCase();
    return safeRead(KEYS.gallery, DEFAULT_DATA.gallery).filter((item) => {
      const matchGenre = !genre || genre === "all" || item.genre === genre;
      const matchQuery = !q ||
        (item.title || "").toLowerCase().includes(q) ||
        (item.author || "").toLowerCase().includes(q) ||
        (item.note || "").toLowerCase().includes(q);
      return matchGenre && matchQuery;
    });
  }

  function filterLessons(category = "all", query = "") {
    const q = query.trim().toLowerCase();
    return safeRead(KEYS.lessons, DEFAULT_DATA.lessons).filter((les) => {
      const matchCat = !category || category === "all" || les.category === category;
      const matchQuery = !q ||
        (les.title || "").toLowerCase().includes(q) ||
        (les.summary || "").toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }

  function resetAllData() {
    Object.keys(KEYS).forEach((name) => {
      safeWrite(KEYS[name], DEFAULT_DATA[name]);
    });
    addLog("Quản trị Hệ thống", "Khôi phục toàn bộ dữ liệu mock API về trạng thái chuẩn db.json");
  }

  function storageUsageKB() {
    let bytes = 0;
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && k.startsWith("artcanvas.")) {
          bytes += (k.length + (localStorage.getItem(k) || "").length) * 2;
        }
      }
    } catch {
      return 0;
    }
    return Math.round(bytes / 1024);
  }

  function normalizeMockUser(raw) {
    const id = String(raw.id || `mock-${Date.now()}`);
    const validRoles = ["student", "teacher", "admin"];
    const role = validRoles.includes(raw.role) ? raw.role : "student";
    const rawClass = typeof raw.className === "string" ? raw.className.trim() : "";
    const className = rawClass && !/^className\s+\d+$/i.test(rawClass) ? rawClass : "65CNTT1";
    const status = raw.status === "locked" ? "locked" : "active";
    const passwordHash = typeof raw.passwordHash === "string" && raw.passwordHash.trim() ? raw.passwordHash.trim() : "";
    const rawPass = typeof raw.passwordPlainDemo === "string" ? raw.passwordPlainDemo.trim() : "";
    const passwordPlainDemo = rawPass && !/^passwordPlainDemo\s+\d+$/i.test(rawPass)
      ? rawPass
      : (passwordHash ? "" : "123456");
    const email = (typeof raw.email === "string" && raw.email.trim())
      ? raw.email.trim().toLowerCase()
      : `user${id}@artcanvas.edu.vn`;
    const normalized = {
      ...raw,
      id,
      name: (typeof raw.name === "string" && raw.name.trim()) ? raw.name.trim() : `Người dùng #${id}`,
      email,
      role,
      className,
      status,
      salt: (typeof raw.salt === "string" && raw.salt.trim()) ? raw.salt.trim() : `mock-${id}`,
      createdAt: raw.createdAt || new Date().toISOString(),
      _source: "mockapi"
    };
    if (passwordHash) normalized.passwordHash = passwordHash;
    if (passwordPlainDemo) normalized.passwordPlainDemo = passwordPlainDemo;
    else delete normalized.passwordPlainDemo;
    return normalized;
  }

  async function syncUsersFromMockApi() {
    if (!window.fetch) return { ok: false, error: "Trình duyệt không hỗ trợ fetch." };
    try {
      const res = await fetch(MOCKAPI_USERS_URL, { cache: "no-store" });
      if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
      const remote = await res.json();
      if (!Array.isArray(remote)) return { ok: false, error: "Dữ liệu MockAPI không phải mảng JSON." };

      const existingLocal = safeRead(KEYS.users, []);
      const localByEmail = new Map(existingLocal.map((u) => [(u.email || "").toLowerCase(), u]));

      const normalized = remote.map((raw) => {
        const u = normalizeMockUser(raw);
        const prev = localByEmail.get(u.email.toLowerCase());
        if (prev && prev.passwordHash && !u.passwordHash) {
          u.passwordHash = prev.passwordHash;
          u.salt = prev.salt || u.salt;
          delete u.passwordPlainDemo;
        }
        return u;
      });
      const emailSet = new Set(normalized.map((u) => u.email.toLowerCase()));
      // Giữ lại tài khoản tạo cục bộ (khi offline) và tài khoản mặc định nếu trên MockAPI chưa có
      const localOnly = existingLocal.filter((u) => u.email && !emailSet.has(u.email.toLowerCase()) && u._source !== "mockapi");
      localOnly.forEach((u) => emailSet.add(u.email.toLowerCase()));
      const fallbackCore = DEFAULT_DATA.users.filter((u) => !emailSet.has(u.email.toLowerCase()));
      const merged = [...normalized, ...localOnly, ...fallbackCore];

      safeWrite(KEYS.users, merged);
      document.dispatchEvent(new CustomEvent("artcanvas:userssynced", { detail: { count: normalized.length } }));
      document.dispatchEvent(new CustomEvent("artcanvas:dbhydrated"));
      return { ok: true, count: normalized.length, users: merged };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : "Không kết nối được MockAPI." };
    }
  }

  async function createUserOnMockApi(user) {
    if (!window.fetch) return null;
    try {
      const payload = {
        name: user.name,
        email: user.email,
        role: user.role || "student",
        className: user.className || "65CNTT1",
        status: user.status || "active",
        salt: user.salt || `mock-${Date.now()}`,
        createdAt: user.createdAt || new Date().toISOString()
      };
      if (user.passwordHash) payload.passwordHash = user.passwordHash;
      if (user.passwordPlainDemo) payload.passwordPlainDemo = user.passwordPlainDemo;
      const res = await fetch(MOCKAPI_USERS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) return null;
      const created = normalizeMockUser(await res.json());
      if (user.passwordHash) {
        created.passwordHash = user.passwordHash;
        created.salt = user.salt || created.salt;
        delete created.passwordPlainDemo;
      }
      return created;
    } catch {
      return null;
    }
  }

  async function updateUserOnMockApi(id, patch) {
    if (!window.fetch || !id) return false;
    try {
      const res = await fetch(`${MOCKAPI_USERS_URL}/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch)
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  async function deleteUserOnMockApi(id) {
    if (!window.fetch || !id) return false;
    try {
      const res = await fetch(`${MOCKAPI_USERS_URL}/${encodeURIComponent(id)}`, {
        method: "DELETE"
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  seedIfMissing();
  hydrateFromDbJson();
  syncUsersFromMockApi();

  window.ArtDB = {
    MOCKAPI_USERS_URL,
    KEYS,
    DEFAULT_DATA,
    hydrateFromDbJson,
    syncUsersFromMockApi,
    createUserOnMockApi,
    updateUserOnMockApi,
    deleteUserOnMockApi,
    getUsers: () => safeRead(KEYS.users, DEFAULT_DATA.users),
    saveUsers: (v) => safeWrite(KEYS.users, v),
    getGenres: () => safeRead(KEYS.genres, DEFAULT_DATA.genres),
    saveGenres: (v) => safeWrite(KEYS.genres, v),
    getLessons: () => safeRead(KEYS.lessons, DEFAULT_DATA.lessons),
    saveLessons: (v) => safeWrite(KEYS.lessons, v),
    filterLessons,
    getAssignments: () => safeRead(KEYS.assignments, DEFAULT_DATA.assignments),
    saveAssignments: (v) => safeWrite(KEYS.assignments, v),
    getArtworks: () => safeRead(KEYS.gallery, DEFAULT_DATA.gallery),
    saveArtworks: (v) => safeWrite(KEYS.gallery, v),
    searchArtworks,
    getReviews: () => safeRead(KEYS.grades, DEFAULT_DATA.grades),
    saveReviews: (v) => safeWrite(KEYS.grades, v),
    getBrushPresets: () => safeRead(KEYS.brushPresets, DEFAULT_DATA.brushPresets),
    saveBrushPresets: (v) => safeWrite(KEYS.brushPresets, v),
    getFeedbacks: () => safeRead(KEYS.feedbacks, DEFAULT_DATA.feedbacks),
    saveFeedbacks: (v) => safeWrite(KEYS.feedbacks, v),
    getServerConfig: () => safeRead(KEYS.serverConfig, DEFAULT_DATA.serverConfig),
    saveServerConfig: (v) => safeWrite(KEYS.serverConfig, v),
    getLogs: () => safeRead(KEYS.logs, DEFAULT_DATA.logs),
    getAiReports,
    saveAiReport,
    deleteAiReport,
    addLog,
    exportAllJson,
    resetAllData,
    storageUsageKB
  };
})();
