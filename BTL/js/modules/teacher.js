/* Phòng chấm bài */

const teacherGate = document.getElementById("teacherGate");
const teacherStats = document.getElementById("teacherStats");
const teacherQueue = document.getElementById("teacherQueue");
const teacherCount = document.getElementById("teacherCount");
const teacherFilters = document.getElementById("teacherFilters");
const teacherSort = document.getElementById("teacherSort");
let teacherFilter = "all";

function isTeacher() {
  const session = readSession();
  return !!session && (session.role === "teacher" || session.role === "admin");
}

function renderTeacher() {
  const session = readSession();
  const teacher = isTeacher();
  const uploads = readGallery().filter((item) => item.kind === "upload");
  const grades = readGrades();
  const graded = uploads.filter((item) => grades[item.id]);
  const pending = uploads.length - graded.length;
  const avg = graded.length ? graded.reduce((sum, item) => sum + grades[item.id].avg, 0) / graded.length : null;

  teacherGate.innerHTML = teacher
    ? `<div class="teacher-banner on"><span class="banner-dot"></span><p>Đang chấm bài với tư cách <strong>${escapeHtml(session.name)} (${roleLabels[session.role] || "Giảng viên"})</strong>. Điểm và nhận xét sẽ hiện ngay trên Gallery của sinh viên.</p></div>`
    : `<div class="teacher-banner"><span class="banner-dot warn"></span><p>${session ? `Tài khoản <strong>${escapeHtml(session.name)}</strong> đang ở vai trò ${roleLabels[session.role] || "Sinh viên"} nên chỉ xem được hàng chờ.` : "Khách tham quan chỉ xem được hàng chờ chấm bài."} Đăng nhập tài khoản Giảng viên để chấm điểm và gửi nhận xét.</p><a class="button button-small button-primary" href="login.html">Đăng nhập Giảng viên</a></div>`;

  teacherStats.innerHTML = `
    <div class="teacher-stat"><strong>${uploads.length}</strong><span>tác phẩm đăng tải</span></div>
    <div class="teacher-stat stat-warn"><strong>${pending}</strong><span>đang chờ chấm</span></div>
    <div class="teacher-stat stat-good"><strong>${graded.length}</strong><span>đã chấm &amp; nhận xét</span></div>
    <div class="teacher-stat stat-blue"><strong>${avg === null ? "—" : avg.toFixed(1)}</strong><span>điểm trung bình</span></div>
  `;

  let list = uploads.slice();
  if (teacherFilter === "pending") list = list.filter((item) => !grades[item.id]);
  if (teacherFilter === "graded") list = list.filter((item) => grades[item.id]);
  if (teacherSort.value === "high") list.sort((a, b) => (grades[b.id] ? grades[b.id].avg : -1) - (grades[a.id] ? grades[a.id].avg : -1));
  else if (teacherSort.value === "low") list.sort((a, b) => (grades[a.id] ? grades[a.id].avg : 99) - (grades[b.id] ? grades[b.id].avg : 99));
  else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  teacherCount.textContent = `${list.length} tác phẩm`;

  if (!uploads.length) {
    teacherQueue.innerHTML = `
      <div class="teacher-empty">
        <span class="empty-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 0a2 2 0 0 0 2 2h13"/><path d="m9 11 2 2 4-4"/></svg></span>
        <h3>Hàng chờ đang trống</h3>
        <p>Chưa có tác phẩm đăng tải nào. Hãy đăng tải một bức vẽ để bắt đầu chấm bài.</p>
        <button class="button button-light" type="button" data-open-upload>Đăng tải tác phẩm</button>
      </div>
    `;
    return;
  }
  if (!list.length) {
    teacherQueue.innerHTML = `<div class="teacher-empty slim"><p>Không có tác phẩm nào trong bộ lọc này. Thử chọn “Tất cả”.</p></div>`;
    return;
  }

  const assignmentsMap = new Map((window.ArtDB ? ArtDB.getAssignments() : []).map((a) => [a.id, a]));
  teacherQueue.innerHTML = list.map((item) => {
    const grade = grades[item.id];
    const safeId = escapeHtml(item.id);
    const asg = item.assignmentId ? assignmentsMap.get(item.assignmentId) : null;
    const extraMeta = [item.genre, asg ? `Đề: ${asg.title}` : ""].filter(Boolean).join(" · ");
    return `
      <article class="teacher-row">
        <div class="teacher-thumb"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy"></div>
        <div class="teacher-row-main"><h3>${escapeHtml(item.title)}</h3><span>${escapeHtml(item.author || "Ẩn danh")} · Đăng ngày ${formatDay(item.createdAt)}${extraMeta ? ` · ${escapeHtml(extraMeta)}` : ""}</span></div>
        <span class="teacher-status ${grade ? "graded" : "pending"}">${grade ? "Đã chấm" : "Chờ chấm"}</span>
        <span class="teacher-row-score ${grade ? `tone-${gradeTone(grade.avg)}` : "none"}">${grade ? grade.avg.toFixed(1) : "—"}</span>
        ${teacher ? `<button class="button button-small ${grade ? "button-ghost" : "button-primary"}" type="button" data-grade="${safeId}">${grade ? "Sửa chấm" : "Chấm bài"}</button>` : ""}
      </article>
    `;
  }).join("");
}

teacherFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-teacher-filter]");
  if (!button) return;
  teacherFilter = button.dataset.teacherFilter;
  teacherFilters.querySelectorAll("button").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderTeacher();
});

teacherSort.addEventListener("change", renderTeacher);

teacherGate.addEventListener("click", (event) => {
  if (event.target.closest("[data-teacher-auth]")) {
    setRegisterRole("teacher");
    openAuth("register");
  }
});

teacherQueue.addEventListener("click", (event) => {
  if (event.target.closest("[data-open-upload]")) {
    location.href = "student-submission.html";
    return;
  }
  const button = event.target.closest("[data-grade]");
  if (button) openGradeDialog(button.dataset.grade);
});


const gradeDialog = document.getElementById("gradeDialog");
const gradeImage = document.getElementById("gradeImage");
const gradeDialogTitle = document.getElementById("gradeDialogTitle");
const gradeDialogMeta = document.getElementById("gradeDialogMeta");
const gradeAverageWrap = document.getElementById("gradeAverageWrap");
const gradeAverage = document.getElementById("gradeAverage");
const gradeLabelEl = document.getElementById("gradeLabel");
const gradeComment = document.getElementById("gradeComment");
const gradeCommentCount = document.getElementById("gradeCommentCount");
const gradeError = document.getElementById("gradeError");
const deleteGradeButton = document.getElementById("deleteGrade");
const gradeSliders = Array.from(gradeDialog.querySelectorAll("[data-rubric]"));
let gradingId = null;

function currentScores() {
  const scores = {};
  rubric.forEach((criterion, index) => {
    scores[criterion.key] = Number(gradeSliders[index].value);
  });
  return scores;
}

function syncGradePreview() {
  const scores = currentScores();
  rubric.forEach((criterion) => {
    document.getElementById(`rubricValue-${criterion.key}`).textContent = scores[criterion.key].toFixed(1);
  });
  const avg = rubric.reduce((sum, criterion) => sum + scores[criterion.key], 0) / rubric.length;
  gradeAverage.textContent = avg.toFixed(1);
  gradeLabelEl.textContent = gradeLabel(avg);
  gradeAverageWrap.dataset.tone = gradeTone(avg);
  gradeCommentCount.textContent = `${gradeComment.value.length}/400`;
}

function openGradeDialog(id) {
  if (!isTeacher()) {
    setRegisterRole("teacher");
    openAuth("register");
    return;
  }
  const item = readGallery().find((entry) => entry.id === id);
  if (!item) return;
  gradingId = id;
  const grade = readGrades()[id];
  gradeImage.src = item.image;
  gradeImage.alt = item.title;
  gradeDialogTitle.textContent = item.title;
  const asg = item.assignmentId && window.ArtDB
    ? ArtDB.getAssignments().find((a) => a.id === item.assignmentId)
    : null;
  const metaParts = [
    item.author || "Ẩn danh",
    `Đăng ngày ${formatDay(item.createdAt)}`,
    item.genre ? `Thể loại: ${item.genre}` : "",
    asg ? `Đề vẽ: ${asg.title}` : ""
  ].filter(Boolean);
  gradeDialogMeta.textContent = metaParts.join(" · ") + (item.note ? ` — Ghi chú SV: “${item.note}”` : "");
  rubric.forEach((criterion, index) => {
    gradeSliders[index].value = grade ? grade.scores[criterion.key] : 7.5;
  });
  gradeComment.value = grade ? grade.comment : "";
  deleteGradeButton.hidden = !grade;
  gradeError.hidden = true;
  const gGridBtn = document.getElementById("gradeGridToggle");
  const gGrayBtn = document.getElementById("gradeGrayToggle");
  const gGridEl = document.getElementById("gradeArtGrid");
  if (gGridBtn && gGridEl) {
    gGridBtn.classList.remove("active");
    gGridBtn.setAttribute("aria-pressed", "false");
    gGridEl.hidden = true;
  }
  if (gGrayBtn) {
    gGrayBtn.classList.remove("active");
    gGrayBtn.setAttribute("aria-pressed", "false");
    gradeImage.classList.remove("is-grayscale");
  }
  syncGradePreview();
  gradeDialog.showModal();
}

const gradeGridToggle = document.getElementById("gradeGridToggle");
const gradeGrayToggle = document.getElementById("gradeGrayToggle");
if (gradeGridToggle) {
  gradeGridToggle.addEventListener("click", () => {
    const on = gradeGridToggle.getAttribute("aria-pressed") !== "true";
    gradeGridToggle.setAttribute("aria-pressed", String(on));
    gradeGridToggle.classList.toggle("active", on);
    document.getElementById("gradeArtGrid").hidden = !on;
  });
}
if (gradeGrayToggle) {
  gradeGrayToggle.addEventListener("click", () => {
    const on = gradeGrayToggle.getAttribute("aria-pressed") !== "true";
    gradeGrayToggle.setAttribute("aria-pressed", String(on));
    gradeGrayToggle.classList.toggle("active", on);
    gradeImage.classList.toggle("is-grayscale", on);
  });
}

gradeSliders.forEach((slider) => slider.addEventListener("input", syncGradePreview));
gradeComment.addEventListener("input", () => {
  gradeError.hidden = true;
  syncGradePreview();
});

document.getElementById("gradePhrases").addEventListener("click", (event) => {
  const button = event.target.closest("[data-phrase]");
  if (!button) return;
  const current = gradeComment.value.trim();
  gradeComment.value = current ? `${current} ${button.dataset.phrase}` : button.dataset.phrase;
  gradeError.hidden = true;
  syncGradePreview();
});

document.getElementById("closeGradeDialog").addEventListener("click", () => gradeDialog.close());
gradeDialog.addEventListener("click", (event) => {
  if (event.target === gradeDialog) gradeDialog.close();
});

document.getElementById("submitGrade").addEventListener("click", () => {
  const submitBtn = document.getElementById("submitGrade");
  const comment = gradeComment.value.trim();
  if (comment.length < 5) {
    gradeError.textContent = "Hãy viết nhận xét ngắn (từ 5 ký tự) để sinh viên biết mình làm tốt điều gì và cần sửa gì.";
    gradeError.hidden = false;
    return;
  }
  const scores = currentScores();
  const avg = Math.round((rubric.reduce((sum, criterion) => sum + scores[criterion.key], 0) / rubric.length) * 10) / 10;
  const grades = readGrades();
  const existed = !!grades[gradingId];
  const session = readSession();
  grades[gradingId] = {
    scores,
    avg,
    comment,
    teacher: session ? session.name : "Giảng viên",
    gradedAt: new Date().toISOString()
  };
  submitBtn.disabled = true;
  submitBtn.classList.add("is-loading");
  submitBtn.textContent = "Đang lưu điểm…";
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.classList.remove("is-loading");
    submitBtn.textContent = "Lưu điểm & nhận xét";
    try {
      writeGrades(grades);
    } catch {
      gradeError.textContent = "Bộ nhớ trình duyệt đã đầy. Hãy xóa bớt tác phẩm cũ rồi thử lại.";
      gradeError.hidden = false;
      return;
    }
    const title = gradeDialogTitle.textContent;
    if (window.ArtDB) {
      ArtDB.addLog(
        `${session ? session.name : "Giảng viên"} (Giảng viên)`,
        `${existed ? "Cập nhật điểm" : "Chấm điểm"} “${title}” — ${avg.toFixed(1)} điểm`
      );
    }
    gradeDialog.close();
    renderTeacher();
    showToast(existed ? "Đã cập nhật điểm và nhận xét." : `Đã chấm “${title}”: ${avg.toFixed(1)} điểm.`);
  }, 180);
});

deleteGradeButton.addEventListener("click", () => {
  const grades = readGrades();
  const title = gradeDialogTitle.textContent;
  delete grades[gradingId];
  try {
    writeGrades(grades);
  } catch {
    return;
  }
  if (window.ArtDB) {
    const session = readSession();
    ArtDB.addLog(`${session ? session.name : "Giảng viên"} (Giảng viên)`, `Xóa chấm điểm tác phẩm “${title}”`);
  }
  gradeDialog.close();
  renderTeacher();
  showToast("Đã xóa điểm và nhận xét của tác phẩm này.");
});


renderTeacher();
const requestedArtId = new URLSearchParams(location.search).get("artId");
if (requestedArtId && isTeacher()) {
  openGradeDialog(requestedArtId);
}
document.addEventListener("artcanvas:sessionchange", renderTeacher);
