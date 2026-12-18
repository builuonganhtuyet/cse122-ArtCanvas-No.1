/* Triển lãm: gallery, đăng tải, nhận xét */

let galleryFilter = "all";
let activeLightboxItem = null;

function renderGallery() {
  const allGallery = readGallery();
  const grades = readGrades();
  const gallery = allGallery.filter((item) => {
    if (galleryFilter === "studio") return item.source === "studio" || item.kind !== "upload";
    if (galleryFilter === "upload") return item.kind === "upload" && item.source !== "studio";
    if (galleryFilter === "graded") return Boolean(grades[item.id]);
    return true;
  });
  const galleryGrid = document.getElementById("galleryGrid");
  document.getElementById("galleryCount").textContent = `${gallery.length} tác phẩm`;
  if (!gallery.length) {
    galleryGrid.innerHTML = `
      <div class="gallery-empty">
        <div>
          <span class="empty-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg></span>
          <h3>${allGallery.length ? "Không có tác phẩm nào trong mục lọc này" : "Triển lãm đang chờ tác phẩm đầu tiên"}</h3>
          <p>${allGallery.length ? "Hãy thử chuyển sang mục “Tất cả” hoặc tạo thêm tác phẩm mới." : "Mở studio vẽ một ý tưởng nhỏ rồi nhấn “Lưu vào gallery”, hoặc đăng tải bức ảnh có sẵn của bạn."}</p>
          <div class="gallery-empty-actions">
            <a class="button button-primary" href="${window.artPageHref ? window.artPageHref('studio.html') : 'studio.html'}">Bắt đầu vẽ</a>
            <button class="button button-light" type="button" data-open-upload>Đăng tải ảnh</button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  galleryGrid.innerHTML = gallery.map((item) => {
    const date = formatDay(item.createdAt);
    const safeTitle = escapeHtml(item.title);
    const safeId = escapeHtml(item.id);
    const safeImage = escapeHtml(item.image);
    const isUpload = item.kind === "upload";
    const isFromStudio = item.source === "studio" || !isUpload;
    const grade = grades[item.id];
    const meta = item.author ? `${escapeHtml(item.author)} · ${date}` : `Lưu ngày ${date}`;
    const badgeLabel = isFromStudio ? (isUpload ? "Studio · Nộp chấm" : "Studio") : "Đăng tải";
    const status = isUpload
      ? grade
        ? `<span class="gallery-score tone-${gradeTone(grade.avg)}" title="Điểm giáo viên chấm">${grade.avg.toFixed(1)}</span>`
        : `<span class="gallery-pending">Chờ chấm</span>`
      : "";
    const feedback = grade
      ? `<button class="gallery-feedback" type="button" data-feedback="${safeId}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l2.2 4.9 5.3.6-4 3.6 1.1 5.2-4.6-2.7-4.6 2.7 1.1-5.2-4-3.6 5.3-.6Z"/></svg> Nhận xét</button>`
      : "";
    return `
      <article class="gallery-card">
        <div class="gallery-card-image" data-view-artwork="${safeId}" role="button" tabindex="0" aria-label="Xem phóng lớn tác phẩm ${safeTitle}"><img src="${safeImage}" alt="${safeTitle}"><span class="gallery-badge">${badgeLabel}</span>${status}</div>
        <div class="gallery-card-info">
          <div><h3>${safeTitle}</h3><span>${meta}</span></div>
          <div class="gallery-card-actions">${feedback}<button class="icon-button" type="button" data-delete-artwork="${safeId}" aria-label="Xóa tác phẩm ${safeTitle}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></svg></button></div>
        </div>
      </article>
    `;
  }).join("");
}

const galleryFilters = document.getElementById("galleryFilters");
if (galleryFilters) {
  galleryFilters.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-gallery-filter]");
    if (!btn) return;
    galleryFilter = btn.dataset.galleryFilter;
    galleryFilters.querySelectorAll("button").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderGallery();
  });
}

const lightboxDialog = document.getElementById("lightboxDialog");
function openLightbox(id) {
  const item = readGallery().find((entry) => entry.id === id);
  if (!item || !lightboxDialog) return;
  activeLightboxItem = item;
  document.getElementById("lightboxImage").src = item.image;
  document.getElementById("lightboxImage").alt = item.title;
  document.getElementById("lightboxTitle").textContent = item.title;
  document.getElementById("lightboxMeta").textContent = `${item.author || "Ẩn danh"} · ${formatDay(item.createdAt)}`;
  const dl = document.getElementById("lightboxDownload");
  dl.href = item.image;
  dl.download = `${item.title.replace(/\s+/g, "-").toLowerCase() || "tac-pham"}.jpg`;
  lightboxDialog.showModal();
}

if (lightboxDialog) {
  document.getElementById("closeLightbox").addEventListener("click", () => lightboxDialog.close());
  lightboxDialog.addEventListener("click", (event) => {
    if (event.target === lightboxDialog) lightboxDialog.close();
  });
  document.getElementById("lightboxStudyBtn").addEventListener("click", () => {
    if (!activeLightboxItem) return;
    try {
      localStorage.setItem(studioReferenceKey, JSON.stringify({ src: activeLightboxItem.image, title: activeLightboxItem.title }));
    } catch {
      // ignore
    }
    lightboxDialog.close();
    flash(`Đã mở “${activeLightboxItem.title}” làm ảnh mẫu trong Studio!`);
    location.href = window.artPageHref ? window.artPageHref("studio.html") : "studio.html";
  });
}


document.getElementById("galleryGrid").addEventListener("click", (event) => {
  if (event.target.closest("[data-open-upload]")) {
    openUploadDialog();
    return;
  }
  const viewArea = event.target.closest("[data-view-artwork]");
  if (viewArea) {
    openLightbox(viewArea.dataset.viewArtwork);
    return;
  }
  const feedbackButton = event.target.closest("[data-feedback]");
  if (feedbackButton) {
    openFeedback(feedbackButton.dataset.feedback);
    return;
  }
  const button = event.target.closest("[data-delete-artwork]");
  if (!button) return;
  const id = button.dataset.deleteArtwork;
  const gallery = readGallery().filter((item) => item.id !== id);
  localStorage.setItem(galleryStorageKey, JSON.stringify(gallery));
  const grades = readGrades();
  if (grades[id]) {
    delete grades[id];
    try {
      writeGrades(grades);
    } catch {
      return;
    }
  }
  renderGallery();
  showToast("Đã xóa tác phẩm khỏi triển lãm.");
});


const uploadDialog = document.getElementById("uploadDialog");
const uploadFile = document.getElementById("uploadFile");
const uploadDrop = document.getElementById("uploadDrop");
const uploadPreview = document.getElementById("uploadPreview");
const uploadPreviewImg = document.getElementById("uploadPreviewImg");
const uploadTitle = document.getElementById("uploadTitle");
const uploadAuthor = document.getElementById("uploadAuthor");
const uploadError = document.getElementById("uploadError");
const submitUpload = document.getElementById("submitUpload");
let uploadDraft = null;

function openUploadDialog() {
  if (!readSession()) {
    showToast("Đăng ký tài khoản để đăng tải tác phẩm.");
    openAuth("register");
    return;
  }
  uploadDraft = null;
  uploadFile.value = "";
  uploadPreview.hidden = true;
  uploadDrop.hidden = false;
  uploadTitle.value = "";
  uploadAuthor.value = (readSession() || {}).name || "";
  uploadError.hidden = true;
  submitUpload.disabled = true;
  uploadDialog.showModal();
}

function showUploadError(message) {
  uploadError.textContent = message;
  uploadError.hidden = false;
}

function syncUploadSubmit() {
  submitUpload.disabled = !(uploadDraft && uploadTitle.value.trim());
}

function handleUploadFile(file) {
  if (!file) return;
  uploadError.hidden = true;
  if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)) {
    showUploadError("Định dạng chưa hỗ trợ. Hãy chọn ảnh PNG, JPG, WEBP hoặc GIF.");
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    showUploadError("Ảnh vượt quá 8MB. Hãy chọn ảnh nhẹ hơn.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
      const offscreen = document.createElement("canvas");
      offscreen.width = Math.max(1, Math.round(image.width * scale));
      offscreen.height = Math.max(1, Math.round(image.height * scale));
      const context = offscreen.getContext("2d");
      context.fillStyle = "#fffdf8";
      context.fillRect(0, 0, offscreen.width, offscreen.height);
      context.drawImage(image, 0, 0, offscreen.width, offscreen.height);
      uploadDraft = offscreen.toDataURL("image/jpeg", 0.85);
      uploadPreviewImg.src = uploadDraft;
      uploadPreview.hidden = false;
      uploadDrop.hidden = true;
      syncUploadSubmit();
    };
    image.onerror = () => showUploadError("Không đọc được ảnh này. Hãy thử tệp khác.");
    image.src = reader.result;
  };
  reader.onerror = () => showUploadError("Không đọc được tệp. Hãy thử lại.");
  reader.readAsDataURL(file);
}

document.getElementById("openUpload").addEventListener("click", openUploadDialog);
document.getElementById("closeUploadDialog").addEventListener("click", () => uploadDialog.close());
uploadDialog.addEventListener("click", (event) => {
  if (event.target === uploadDialog) uploadDialog.close();
});
uploadFile.addEventListener("change", () => handleUploadFile(uploadFile.files[0]));
uploadDrop.addEventListener("dragover", (event) => {
  event.preventDefault();
  uploadDrop.classList.add("drag");
});
uploadDrop.addEventListener("dragleave", () => uploadDrop.classList.remove("drag"));
uploadDrop.addEventListener("drop", (event) => {
  event.preventDefault();
  uploadDrop.classList.remove("drag");
  handleUploadFile(event.dataTransfer.files[0]);
});
document.getElementById("uploadClear").addEventListener("click", () => {
  uploadDraft = null;
  uploadFile.value = "";
  uploadPreview.hidden = true;
  uploadDrop.hidden = false;
  syncUploadSubmit();
});
uploadTitle.addEventListener("input", syncUploadSubmit);
submitUpload.addEventListener("click", () => {
  if (!uploadDraft || !uploadTitle.value.trim()) return;
  const gallery = readGallery();
  gallery.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    kind: "upload",
    title: uploadTitle.value.trim(),
    author: uploadAuthor.value.trim() || "Ẩn danh",
    image: uploadDraft,
    createdAt: new Date().toISOString()
  });
  try {
    localStorage.setItem(galleryStorageKey, JSON.stringify(gallery.slice(0, 12)));
    uploadDialog.close();
    renderGallery();
    showToast("Đã đăng tải tác phẩm lên triển lãm của bạn.");
  } catch {
    showUploadError("Bộ nhớ trình duyệt đã đầy. Hãy xóa bớt tác phẩm cũ rồi thử lại.");
  }
});


const feedbackDialog = document.getElementById("feedbackDialog");

function openFeedback(id) {
  const item = readGallery().find((entry) => entry.id === id);
  const grade = readGrades()[id];
  if (!item || !grade) return;
  document.getElementById("feedbackImage").src = item.image;
  document.getElementById("feedbackImage").alt = item.title;
  document.getElementById("feedbackDialogTitle").textContent = item.title;
  document.getElementById("feedbackMeta").textContent = `${item.author || "Ẩn danh"} · Đăng ngày ${formatDay(item.createdAt)}`;
  document.getElementById("feedbackScore").textContent = grade.avg.toFixed(1);
  document.getElementById("feedbackScoreLabel").textContent = gradeLabel(grade.avg);
  document.getElementById("feedbackAverageWrap").dataset.tone = gradeTone(grade.avg);
  document.getElementById("feedbackRubric").innerHTML = rubric.map((criterion) => `
    <div class="feedback-rubric-row">
      <span>${criterion.label}</span>
      <div class="feedback-bar"><i style="width:${grade.scores[criterion.key] * 10}%"></i></div>
      <strong>${grade.scores[criterion.key].toFixed(1)}</strong>
    </div>
  `).join("");
  document.getElementById("feedbackComment").textContent = grade.comment;
  document.getElementById("feedbackTeacher").textContent = `${grade.teacher} · chấm ngày ${formatDay(grade.gradedAt)}`;
  feedbackDialog.showModal();
}

document.getElementById("closeFeedbackDialog").addEventListener("click", () => feedbackDialog.close());
feedbackDialog.addEventListener("click", (event) => {
  if (event.target === feedbackDialog) feedbackDialog.close();
});


renderGallery();
