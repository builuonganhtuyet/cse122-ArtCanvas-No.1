/* Studio vẽ */

const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const overlayCanvas = document.getElementById("overlayCanvas");
const octx = overlayCanvas.getContext("2d");
const brushColor = document.getElementById("brushColor");
const brushSize = document.getElementById("brushSize");
const brushOpacity = document.getElementById("brushOpacity");
const artworkTitle = document.getElementById("artworkTitle");
const undoButton = document.getElementById("undoStroke");
const redoButton = document.getElementById("redoStroke");
const statusTool = document.getElementById("statusTool");
const statusSize = document.getElementById("statusSize");
const statusPos = document.getElementById("statusPos");
const toolNames = {
  brush: "Bút vẽ",
  marker: "Dạ quang",
  spray: "Phun sơn",
  line: "Đường thẳng",
  rect: "Chữ nhật",
  ellipse: "Elip",
  fill: "Đổ màu",
  eraser: "Tẩy"
};
const shapeTools = ["marker", "line", "rect", "ellipse"];
let currentTool = "brush";
let drawing = false;
let lastPoint = null;
let startPoint = null;
let strokePoints = [];
let sprayTimer = null;
let history = [];
let redoStack = [];

function resetCanvas() {
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function canvasPoint(event) {
  const rect = overlayCanvas.getBoundingClientRect();
  return {
    x: Math.min(canvas.width, Math.max(0, (event.clientX - rect.left) * (canvas.width / rect.width))),
    y: Math.min(canvas.height, Math.max(0, (event.clientY - rect.top) * (canvas.height / rect.height)))
  };
}

function updateHistoryButtons() {
  undoButton.disabled = history.length === 0;
  redoButton.disabled = redoStack.length === 0;
}

function saveCanvasState() {
  history.push(canvas.toDataURL("image/png"));
  if (history.length > 14) history.shift();
  redoStack = [];
  updateHistoryButtons();
}

function restoreCanvasState(dataUrl) {
  const image = new Image();
  image.onload = () => {
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  };
  image.src = dataUrl;
}

function undoCanvas() {
  const previous = history.pop();
  if (!previous) {
    showToast("Chưa có nét vẽ nào để hoàn tác.");
    return;
  }
  redoStack.push(canvas.toDataURL("image/png"));
  restoreCanvasState(previous);
  updateHistoryButtons();
}

function redoCanvas() {
  const next = redoStack.pop();
  if (!next) {
    showToast("Không còn thao tác nào để làm lại.");
    return;
  }
  history.push(canvas.toDataURL("image/png"));
  restoreCanvasState(next);
  updateHistoryButtons();
}

function toolAlpha() {
  const opacity = Number(brushOpacity.value) / 100;
  return currentTool === "marker" ? opacity * 0.45 : opacity;
}

function toolWidth() {
  const size = Number(brushSize.value);
  return currentTool === "marker" ? size * 2.4 : size;
}

function drawShape(context, points, alpha) {
  context.globalCompositeOperation = "source-over";
  context.globalAlpha = alpha;
  context.strokeStyle = brushColor.value;
  context.fillStyle = brushColor.value;
  context.lineWidth = toolWidth();
  context.lineCap = "round";
  context.lineJoin = "round";
  const first = points[0];
  const last = points[points.length - 1];
  if (currentTool === "marker") {
    if (points.length === 1) {
      context.beginPath();
      context.arc(first.x, first.y, toolWidth() / 2, 0, Math.PI * 2);
      context.fill();
      return;
    }
    context.beginPath();
    context.moveTo(first.x, first.y);
    points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
    context.stroke();
    return;
  }
  if (currentTool === "line") {
    context.beginPath();
    context.moveTo(first.x, first.y);
    context.lineTo(last.x, last.y);
    context.stroke();
    return;
  }
  if (currentTool === "rect") {
    context.strokeRect(Math.min(first.x, last.x), Math.min(first.y, last.y), Math.abs(last.x - first.x), Math.abs(last.y - first.y));
    return;
  }
  if (currentTool === "ellipse") {
    context.beginPath();
    context.ellipse((first.x + last.x) / 2, (first.y + last.y) / 2, Math.abs(last.x - first.x) / 2, Math.abs(last.y - first.y) / 2, 0, 0, Math.PI * 2);
    context.stroke();
  }
}

function clearOverlay() {
  octx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
}

function sprayAt(point) {
  const size = Number(brushSize.value);
  const radius = size * 1.5;
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = (Number(brushOpacity.value) / 100) * 0.4;
  ctx.fillStyle = brushColor.value;
  for (let i = 0; i < size * 2; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.sqrt(Math.random()) * radius;
    ctx.fillRect(point.x + Math.cos(angle) * distance, point.y + Math.sin(angle) * distance, 1.6, 1.6);
  }
}

function floodFill(point) {
  const startX = Math.round(point.x);
  const startY = Math.round(point.y);
  if (startX < 0 || startY < 0 || startX >= canvas.width || startY >= canvas.height) return;
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const width = canvas.width;
  const height = canvas.height;
  const startIndex = (startY * width + startX) * 4;
  const target = [data[startIndex], data[startIndex + 1], data[startIndex + 2], data[startIndex + 3]];
  const rgb = hexToRgb(brushColor.value);
  if (!rgb) return;
  const alpha = Number(brushOpacity.value) / 100;
  const fill = [
    Math.round(rgb.r * alpha + target[0] * (1 - alpha)),
    Math.round(rgb.g * alpha + target[1] * (1 - alpha)),
    Math.round(rgb.b * alpha + target[2] * (1 - alpha)),
    255
  ];
  const tolerance = 32;
  const matches = (index) =>
    Math.abs(data[index] - target[0]) <= tolerance &&
    Math.abs(data[index + 1] - target[1]) <= tolerance &&
    Math.abs(data[index + 2] - target[2]) <= tolerance &&
    Math.abs(data[index + 3] - target[3]) <= tolerance;
  if (matches(startIndex) && fill[0] === target[0] && fill[1] === target[1] && fill[2] === target[2]) return;
  const visited = new Uint8Array(width * height);
  const stack = [[startX, startY]];
  while (stack.length) {
    const [x, y] = stack.pop();
    let currentX = x;
    let index = (y * width + currentX) * 4;
    while (currentX >= 0 && !visited[y * width + currentX] && matches(index)) {
      currentX -= 1;
      index -= 4;
    }
    currentX += 1;
    index += 4;
    let spanUp = false;
    let spanDown = false;
    while (currentX < width && !visited[y * width + currentX] && matches(index)) {
      visited[y * width + currentX] = 1;
      data[index] = fill[0];
      data[index + 1] = fill[1];
      data[index + 2] = fill[2];
      data[index + 3] = fill[3];
      if (y > 0) {
        const upIndex = index - width * 4;
        const upOpen = !visited[(y - 1) * width + currentX] && matches(upIndex);
        if (upOpen && !spanUp) { stack.push([currentX, y - 1]); spanUp = true; }
        if (!upOpen) spanUp = false;
      }
      if (y < height - 1) {
        const downIndex = index + width * 4;
        const downOpen = !visited[(y + 1) * width + currentX] && matches(downIndex);
        if (downOpen && !spanDown) { stack.push([currentX, y + 1]); spanDown = true; }
        if (!downOpen) spanDown = false;
      }
      currentX += 1;
      index += 4;
    }
  }
  ctx.putImageData(imageData, 0, 0);
}

function stopSpray() {
  if (sprayTimer) {
    clearInterval(sprayTimer);
    sprayTimer = null;
  }
}

function beginStroke(event) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  event.preventDefault();
  overlayCanvas.setPointerCapture(event.pointerId);
  const point = canvasPoint(event);
  if (currentTool === "fill") {
    saveCanvasState();
    floodFill(point);
    return;
  }
  drawing = true;
  saveCanvasState();
  lastPoint = point;
  startPoint = point;
  strokePoints = [point];
  if (currentTool === "spray") {
    sprayAt(point);
    sprayTimer = setInterval(() => { if (lastPoint) sprayAt(lastPoint); }, 40);
    return;
  }
  if (shapeTools.includes(currentTool)) return;
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = currentTool === "eraser" ? 1 : Number(brushOpacity.value) / 100;
  ctx.fillStyle = currentTool === "eraser" ? "#FFFFFF" : brushColor.value;
  ctx.beginPath();
  ctx.arc(point.x, point.y, Number(brushSize.value) / 2, 0, Math.PI * 2);
  ctx.fill();
}

function continueStroke(event) {
  const point = canvasPoint(event);
  statusPos.textContent = `${Math.round(point.x)}, ${Math.round(point.y)}`;
  if (!drawing) return;
  event.preventDefault();
  if (currentTool === "spray") {
    lastPoint = point;
    return;
  }
  if (shapeTools.includes(currentTool)) {
    if (currentTool === "marker") strokePoints.push(point);
    else strokePoints = [startPoint, point];
    clearOverlay();
    drawShape(octx, strokePoints, Math.min(1, toolAlpha() + 0.25));
    lastPoint = point;
    return;
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = currentTool === "eraser" ? 1 : Number(brushOpacity.value) / 100;
  ctx.strokeStyle = currentTool === "eraser" ? "#FFFFFF" : brushColor.value;
  ctx.lineWidth = Number(brushSize.value);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(lastPoint.x, lastPoint.y);
  ctx.lineTo(point.x, point.y);
  ctx.stroke();
  lastPoint = point;
}

function endStroke() {
  if (!drawing) return;
  drawing = false;
  stopSpray();
  if (shapeTools.includes(currentTool) && strokePoints.length) {
    clearOverlay();
    drawShape(ctx, strokePoints, toolAlpha());
  }
  lastPoint = null;
  startPoint = null;
  strokePoints = [];
  markLearningStep("studio");
}

overlayCanvas.addEventListener("pointerdown", beginStroke);
overlayCanvas.addEventListener("pointermove", continueStroke);
overlayCanvas.addEventListener("pointerup", endStroke);
overlayCanvas.addEventListener("pointercancel", endStroke);
overlayCanvas.addEventListener("pointerleave", () => {
  statusPos.textContent = "—";
});

function setTool(tool) {
  const button = document.querySelector(`[data-tool="${tool}"]`);
  if (!button) return;
  endStroke();
  clearOverlay();
  currentTool = tool;
  document.querySelectorAll("[data-tool]").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  overlayCanvas.style.cursor = tool === "fill" ? "cell" : "crosshair";
  statusTool.textContent = toolNames[tool];
}

document.querySelectorAll("[data-tool]").forEach((button) => {
  button.addEventListener("click", () => setTool(button.dataset.tool));
});

function updateStudioStatus() {
  document.getElementById("brushSizeValue").textContent = brushSize.value;
  document.getElementById("brushOpacityValue").textContent = `${brushOpacity.value}%`;
  statusSize.textContent = `${brushSize.value} px · ${brushOpacity.value}%`;
}

brushSize.addEventListener("input", updateStudioStatus);
brushOpacity.addEventListener("input", updateStudioStatus);
undoButton.addEventListener("click", undoCanvas);
redoButton.addEventListener("click", redoCanvas);
document.getElementById("clearCanvas").addEventListener("click", () => {
  saveCanvasState();
  resetCanvas();
  showToast("Đã xóa tranh. Bạn vẫn có thể hoàn tác.");
});

document.addEventListener("keydown", (event) => {
  const tag = document.activeElement && document.activeElement.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
  if (document.querySelector("dialog[open]")) return;
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
    event.preventDefault();
    if (event.shiftKey) redoCanvas();
    else undoCanvas();
    return;
  }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "y") {
    event.preventDefault();
    redoCanvas();
    return;
  }
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const shortcuts = { b: "brush", m: "marker", s: "spray", l: "line", r: "rect", o: "ellipse", f: "fill", e: "eraser" };
  const tool = shortcuts[event.key.toLowerCase()];
  if (tool) {
    setTool(tool);
    return;
  }
  if (event.key === "[" || event.key === "]") {
    const delta = event.key === "]" ? 2 : -2;
    brushSize.value = Math.min(50, Math.max(1, Number(brushSize.value) + delta));
    updateStudioStatus();
  }
});

function artworkFilename() {
  const title = artworkTitle.value.trim() || "tac-pham-artcanvas";
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "tac-pham-artcanvas";
}

document.getElementById("downloadArtwork").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = `${artworkFilename()}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast("Đã chuẩn bị tác phẩm PNG để tải xuống.");
});


document.getElementById("saveArtwork").addEventListener("click", () => {
  if (!readSession()) {
    showToast("Đăng ký tài khoản để lưu tác phẩm vào gallery.");
    openAuth("register");
    return;
  }
  const gallery = readGallery();
  const item = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: artworkTitle.value.trim() || "Tác phẩm chưa đặt tên",
    image: canvas.toDataURL("image/jpeg", 0.92),
    createdAt: new Date().toISOString()
  };
  gallery.unshift(item);
  try {
    localStorage.setItem(galleryStorageKey, JSON.stringify(gallery.slice(0, 12)));
    markLearningStep("studio");
    showToast("Đã lưu tác phẩm vào triển lãm của bạn.");
  } catch {
    showToast("Bộ nhớ trình duyệt đã đầy. Hãy xóa bớt tác phẩm cũ.");
  }
});


const studioPaletteKey = "artcanvas.studioPalette.v1";

function readStudioPalette() {
  try {
    const value = JSON.parse(localStorage.getItem(studioPaletteKey) || "[]");
    return Array.isArray(value) ? value.map((color) => normalizeHex(String(color))).filter(Boolean).slice(0, 6) : [];
  } catch {
    return [];
  }
}

function renderStudioPalette() {
  const bar = document.getElementById("studioPaletteBar");
  const wrap = document.getElementById("studioPalette");
  if (!bar || !wrap) return;
  const colors = readStudioPalette();
  bar.hidden = colors.length === 0;
  wrap.innerHTML = colors.map((color) => `
    <button class="studio-swatch" type="button" data-studio-color="${color}" style="background:${color}" title="${color}" aria-label="Dùng màu ${color} để vẽ"></button>
  `).join("");
}

document.getElementById("studioPalette").addEventListener("click", (event) => {
  const button = event.target.closest("[data-studio-color]");
  if (!button) return;
  brushColor.value = button.dataset.studioColor.toLowerCase();
  showToast(`Đã chọn màu ${button.dataset.studioColor} cho cọ.`);
});


const toggleGridButton = document.getElementById("toggleGrid");
const canvasGrid = document.getElementById("canvasGrid");
toggleGridButton.addEventListener("click", () => {
  const enabled = toggleGridButton.getAttribute("aria-pressed") !== "true";
  toggleGridButton.setAttribute("aria-pressed", String(enabled));
  toggleGridButton.classList.toggle("active", enabled);
  canvasGrid.hidden = !enabled;
  const lessonGridButton = document.querySelector('[data-lesson-action="grid"]');
  if (lessonGridButton) lessonGridButton.textContent = enabled ? "Tắt lưới 3×3" : "Bật lưới 3×3";
});

const studioShell = document.querySelector(".studio-shell");
const toggleFullscreenButton = document.getElementById("toggleFullscreen");
toggleFullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (studioShell.requestFullscreen) {
      await studioShell.requestFullscreen();
    } else {
      showToast("Trình duyệt này không hỗ trợ toàn màn hình.");
    }
  } catch {
    showToast("Không thể bật toàn màn hình trên thiết bị này.");
  }
});
document.addEventListener("fullscreenchange", () => {
  toggleFullscreenButton.setAttribute("aria-pressed", String(Boolean(document.fullscreenElement)));
});


const lessonKey = "artcanvas.lesson.v1";
const lessonStepIds = ["nen", "mang-mau", "chi-tiet"];
const lessonStepNames = {
  nen: "Nền & bố cục",
  "mang-mau": "Mảng màu lớn",
  "chi-tiet": "Chi tiết & điểm nhấn"
};

function readLessonState() {
  try {
    const value = JSON.parse(localStorage.getItem(lessonKey) || "[]");
    return Array.isArray(value) ? value.filter((id) => lessonStepIds.includes(id)) : [];
  } catch {
    return [];
  }
}

function writeLessonState(done) {
  try {
    localStorage.setItem(lessonKey, JSON.stringify(done));
    return true;
  } catch {
    return false;
  }
}

function renderLesson() {
  const list = document.getElementById("lessonSteps");
  if (!list) return;
  const done = readLessonState();
  const active = lessonStepIds.find((id) => !done.includes(id));
  list.querySelectorAll("[data-lesson-step]").forEach((step) => {
    const id = step.dataset.lessonStep;
    step.classList.toggle("is-done", done.includes(id));
    step.classList.toggle("is-active", id === active);
    step.querySelector(".lesson-check").textContent = done.includes(id) ? "✓" : "";
  });
  document.getElementById("lessonCount").textContent = `${done.length}/${lessonStepIds.length}`;
  document.getElementById("lessonComplete").hidden = done.length < lessonStepIds.length;
  const gridButton = list.querySelector('[data-lesson-action="grid"]');
  if (gridButton) {
    gridButton.textContent = toggleGridButton.getAttribute("aria-pressed") === "true" ? "Tắt lưới 3×3" : "Bật lưới 3×3";
  }
}

function markLessonStep(id) {
  const done = readLessonState();
  if (done.includes(id)) return;
  done.push(id);
  if (!writeLessonState(done)) {
    showToast("Trình duyệt không lưu được tiến độ bài học.");
    return;
  }
  renderLesson();
  const next = lessonStepIds.find((step) => !done.includes(step));
  if (next) {
    showToast(`Xong bước ${done.length}. Tiếp theo: ${lessonStepNames[next]}.`);
  } else {
    showToast("Đủ 3 bước rồi! Lưu tác phẩm để giáo viên chấm và nhận xét.");
    markLearningStep("studio");
  }
}

document.getElementById("lessonSteps").addEventListener("click", (event) => {
  const doneButton = event.target.closest("[data-lesson-done]");
  if (doneButton) {
    markLessonStep(doneButton.dataset.lessonDone);
    return;
  }
  const swatch = event.target.closest("[data-lesson-color]");
  if (swatch) {
    brushColor.value = swatch.dataset.lessonColor.toLowerCase();
    document.querySelectorAll(".lesson-swatch").forEach((item) => item.classList.toggle("is-picked", item === swatch));
    showToast("Đã chọn màu cho mảng lớn. Tô kín một vùng trước khi sang bước 3.");
    return;
  }
  const action = event.target.closest("[data-lesson-action]");
  if (!action) return;
  if (action.dataset.lessonAction === "grid") {
    toggleGridButton.click();
    return;
  }
  if (action.dataset.lessonAction === "detail") {
    brushSize.value = "6";
    brushSize.dispatchEvent(new Event("input", { bubbles: true }));
    brushColor.value = "#22303c";
    showToast("Đã đặt cọ nhỏ (6 px) và màu đậm cho phần chi tiết.");
  }
});

document.getElementById("lessonReset").addEventListener("click", () => {
  try {
    localStorage.removeItem(lessonKey);
  } catch {
    return;
  }
  if (toggleGridButton.getAttribute("aria-pressed") === "true") {
    toggleGridButton.click();
  }
  document.querySelectorAll(".lesson-swatch").forEach((item) => item.classList.remove("is-picked"));
  renderLesson();
  showToast("Đã làm mới bài học 3 bước.");
});

renderLesson();
renderStudioPalette();
resetCanvas();
updateStudioStatus();
updateHistoryButtons();
setTool("brush");
const pendingBrush = localStorage.getItem(pendingBrushKey);
if (pendingBrush) {
  brushColor.value = pendingBrush.toLowerCase();
  localStorage.removeItem(pendingBrushKey);
}
