/* Studio vẽ thông minh */

const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const overlayCanvas = document.getElementById("overlayCanvas");
const octx = overlayCanvas.getContext("2d");
const canvasPaper = document.getElementById("canvasPaper");
const canvasGuideSvg = document.getElementById("canvasGuideSvg");
const canvasTraceImg = document.getElementById("canvasTraceImg");
const brushCursor = document.getElementById("brushCursor");

const brushColor = document.getElementById("brushColor");
const brushSize = document.getElementById("brushSize");
const brushOpacity = document.getElementById("brushOpacity");
const fillShapeToggle = document.getElementById("fillShapeToggle");
const fillShapeWrap = document.getElementById("fillShapeWrap");
const artworkTitle = document.getElementById("artworkTitle");
const submitForGrading = document.getElementById("submitForGrading");
const undoButton = document.getElementById("undoStroke");
const redoButton = document.getElementById("redoStroke");
const statusTool = document.getElementById("statusTool");
const statusSize = document.getElementById("statusSize");
const statusPos = document.getElementById("statusPos");

const guideSelect = document.getElementById("guideSelect");
const symmetrySelect = document.getElementById("symmetrySelect");
const paperSelect = document.getElementById("paperSelect");
const toggleValueCheck = document.getElementById("toggleValueCheck");
const toggleFlipView = document.getElementById("toggleFlipView");

const toolNames = {
  brush: "Bút vẽ",
  pencil: "Bút chì",
  soft: "Cọ mềm",
  marker: "Dạ quang",
  spray: "Phun sơn",
  line: "Đường thẳng",
  rect: "Chữ nhật",
  ellipse: "Elip",
  fill: "Đổ màu",
  eyedropper: "Hút màu",
  eraser: "Tẩy"
};
const shapeTools = ["marker", "line", "rect", "ellipse"];
const studioPaletteKey = "artcanvas.studioPalette.v1";
const studioDraftKey = "artcanvas.studioDraft.v1";
const defaultQuickPalette = ["#1B1E2C", "#345B68", "#4659E8", "#7CA47D", "#E8C457", "#F18A4E", "#E2453F", "#F4EAD5"];

let currentTool = "brush";
let paperColor = "#FFFFFF";
let symmetryMode = "none";
let drawing = false;
let lastPoint = null;
let prevMidPoint = null;
let startPoint = null;
let strokePoints = [];
let sprayTimer = null;
let history = [];
let redoStack = [];
let recentColors = [];
let draftTimer = null;

function resetCanvas() {
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function setPaperColor(hex) {
  paperColor = hex;
  canvasPaper.style.background = hex;
  paperSelect.value = hex;
}

function compositeExportCanvas() {
  const out = document.createElement("canvas");
  out.width = canvas.width;
  out.height = canvas.height;
  const outCtx = out.getContext("2d");
  outCtx.fillStyle = paperColor;
  outCtx.fillRect(0, 0, out.width, out.height);
  outCtx.drawImage(canvas, 0, 0);
  return out;
}

function canvasPoint(event) {
  const rect = overlayCanvas.getBoundingClientRect();
  let nx = (event.clientX - rect.left) / rect.width;
  if (canvasPaper.classList.contains("is-flipped")) {
    nx = 1 - nx;
  }
  const ny = (event.clientY - rect.top) / rect.height;
  return {
    x: Math.min(canvas.width, Math.max(0, nx * canvas.width)),
    y: Math.min(canvas.height, Math.max(0, ny * canvas.height))
  };
}

function getSymmetryPoints(point) {
  const w = canvas.width;
  const h = canvas.height;
  if (symmetryMode === "vertical") {
    return [point, { x: w - point.x, y: point.y }];
  }
  if (symmetryMode === "quad") {
    return [
      point,
      { x: w - point.x, y: point.y },
      { x: point.x, y: h - point.y },
      { x: w - point.x, y: h - point.y }
    ];
  }
  return [point];
}

function updateHistoryButtons() {
  undoButton.disabled = history.length === 0;
  redoButton.disabled = redoStack.length === 0;
}

function scheduleDraftSave() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    try {
      const payload = {
        image: canvas.toDataURL("image/png"),
        paper: paperColor,
        title: artworkTitle.value.trim(),
        savedAt: Date.now()
      };
      localStorage.setItem(studioDraftKey, JSON.stringify(payload));
    } catch {
      // ignore quota limits for draft
    }
  }, 1100);
}

function saveCanvasState() {
  history.push(canvas.toDataURL("image/png"));
  if (history.length > 18) history.shift();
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
  scheduleDraftSave();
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
  scheduleDraftSave();
}

function recordRecentColor(hex) {
  const normalized = normalizeHex(hex);
  if (!normalized) return;
  recentColors = [normalized, ...recentColors.filter((c) => c !== normalized)].slice(0, 7);
  renderRecentColors();
}

function renderRecentColors() {
  const group = document.getElementById("recentColorsGroup");
  const wrap = document.getElementById("recentPalette");
  if (!group || !wrap) return;
  group.hidden = recentColors.length === 0;
  wrap.innerHTML = recentColors.map((color) => `
    <button class="studio-swatch" type="button" data-studio-color="${color}" style="background:${color}" title="${color}" aria-label="Dùng lại màu ${color}"></button>
  `).join("");
}

function toolAlpha() {
  const opacity = Number(brushOpacity.value) / 100;
  if (currentTool === "marker") return opacity * 0.42;
  if (currentTool === "soft") return opacity * 0.28;
  if (currentTool === "pencil") return opacity * 0.72;
  return opacity;
}

function toolWidth() {
  const size = Number(brushSize.value);
  if (currentTool === "marker") return size * 2.3;
  if (currentTool === "soft") return size * 1.65;
  if (currentTool === "pencil") return Math.max(1.5, size * 0.55);
  return size;
}

function drawSingleShape(context, pts, alpha) {
  context.globalCompositeOperation = "source-over";
  context.globalAlpha = alpha;
  context.strokeStyle = brushColor.value;
  context.fillStyle = brushColor.value;
  context.lineWidth = toolWidth();
  context.lineCap = "round";
  context.lineJoin = "round";
  context.shadowBlur = 0;

  const first = pts[0];
  const last = pts[pts.length - 1];
  const filled = fillShapeToggle && fillShapeToggle.checked;

  if (currentTool === "marker") {
    if (pts.length === 1) {
      context.beginPath();
      context.arc(first.x, first.y, toolWidth() / 2, 0, Math.PI * 2);
      context.fill();
      return;
    }
    context.beginPath();
    context.moveTo(first.x, first.y);
    for (let i = 1; i < pts.length - 1; i += 1) {
      const mx = (pts[i].x + pts[i + 1].x) / 2;
      const my = (pts[i].y + pts[i + 1].y) / 2;
      context.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    context.lineTo(last.x, last.y);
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
    const rx = Math.min(first.x, last.x);
    const ry = Math.min(first.y, last.y);
    const rw = Math.abs(last.x - first.x);
    const rh = Math.abs(last.y - first.y);
    if (filled) context.fillRect(rx, ry, rw, rh);
    else context.strokeRect(rx, ry, rw, rh);
    return;
  }
  if (currentTool === "ellipse") {
    context.beginPath();
    context.ellipse((first.x + last.x) / 2, (first.y + last.y) / 2, Math.abs(last.x - first.x) / 2, Math.abs(last.y - first.y) / 2, 0, 0, Math.PI * 2);
    if (filled) context.fill();
    else context.stroke();
  }
}

function drawShape(context, points, alpha) {
  if (symmetryMode === "none") {
    drawSingleShape(context, points, alpha);
    return;
  }
  const count = symmetryMode === "quad" ? 4 : 2;
  for (let s = 0; s < count; s += 1) {
    const mirrored = points.map((p) => getSymmetryPoints(p)[s]);
    drawSingleShape(context, mirrored, alpha);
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
  ctx.shadowBlur = 0;
  getSymmetryPoints(point).forEach((p) => {
    for (let i = 0; i < size * 2; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random()) * radius;
      ctx.fillRect(p.x + Math.cos(angle) * distance, p.y + Math.sin(angle) * distance, 1.8, 1.8);
    }
  });
}

function drawPencilSegment(from, to) {
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const steps = Math.max(1, Math.ceil(dist / 2));
  const w = toolWidth();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = brushColor.value;
  ctx.shadowBlur = 0;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const bx = from.x + (to.x - from.x) * t;
    const by = from.y + (to.y - from.y) * t;
    const grains = Math.max(3, Math.round(w * 1.5));
    for (let g = 0; g < grains; g += 1) {
      const jitterX = (Math.random() - 0.5) * w * 1.3;
      const jitterY = (Math.random() - 0.5) * w * 1.3;
      ctx.globalAlpha = toolAlpha() * (0.25 + Math.random() * 0.45);
      ctx.fillRect(bx + jitterX, by + jitterY, 1.5, 1.5);
    }
  }
}

function drawSmoothStrokeSegment(fromMid, control, toMid) {
  const isEraser = currentTool === "eraser";
  ctx.globalCompositeOperation = isEraser ? "destination-out" : "source-over";
  ctx.globalAlpha = isEraser ? 1 : toolAlpha();
  ctx.strokeStyle = isEraser ? "#000000" : brushColor.value;
  ctx.lineWidth = isEraser ? Number(brushSize.value) * 1.2 : toolWidth();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (currentTool === "soft" && !isEraser) {
    ctx.shadowColor = brushColor.value;
    ctx.shadowBlur = Math.max(6, Number(brushSize.value) * 0.65);
  } else {
    ctx.shadowBlur = 0;
  }

  const fromPts = getSymmetryPoints(fromMid);
  const ctrlPts = getSymmetryPoints(control);
  const toPts = getSymmetryPoints(toMid);
  for (let i = 0; i < fromPts.length; i += 1) {
    ctx.beginPath();
    ctx.moveTo(fromPts[i].x, fromPts[i].y);
    ctx.quadraticCurveTo(ctrlPts[i].x, ctrlPts[i].y, toPts[i].x, toPts[i].y);
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
}

function pickColorAtCanvas(point) {
  const merged = compositeExportCanvas();
  const px = merged.getContext("2d").getImageData(Math.min(canvas.width - 1, Math.round(point.x)), Math.min(canvas.height - 1, Math.round(point.y)), 1, 1).data;
  const hex = rgbToHex(px[0], px[1], px[2]);
  brushColor.value = hex.toLowerCase();
  recordRecentColor(hex);
  setTool("brush");
  showToast(`Đã hút màu ${hex} vào bút vẽ.`);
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
  const fill = target[3] === 0
    ? [rgb.r, rgb.g, rgb.b, Math.round(255 * alpha)]
    : [
        Math.round(rgb.r * alpha + target[0] * (1 - alpha)),
        Math.round(rgb.g * alpha + target[1] * (1 - alpha)),
        Math.round(rgb.b * alpha + target[2] * (1 - alpha)),
        255
      ];
  const tolerance = 34;
  const matches = (index) => {
    if (target[3] < 20) return data[index + 3] < 20;
    return (
      Math.abs(data[index] - target[0]) <= tolerance &&
      Math.abs(data[index + 1] - target[1]) <= tolerance &&
      Math.abs(data[index + 2] - target[2]) <= tolerance &&
      Math.abs(data[index + 3] - target[3]) <= tolerance
    );
  };
  if (matches(startIndex) && fill[0] === target[0] && fill[1] === target[1] && fill[2] === target[2] && fill[3] === target[3]) return;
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
  recordRecentColor(brushColor.value);
  scheduleDraftSave();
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
  if (currentTool === "eyedropper") {
    pickColorAtCanvas(point);
    return;
  }
  if (currentTool === "fill") {
    saveCanvasState();
    floodFill(point);
    return;
  }
  drawing = true;
  saveCanvasState();
  lastPoint = point;
  prevMidPoint = point;
  startPoint = point;
  strokePoints = [point];
  if (currentTool !== "eraser") recordRecentColor(brushColor.value);

  if (currentTool === "spray") {
    sprayAt(point);
    sprayTimer = setInterval(() => { if (lastPoint) sprayAt(lastPoint); }, 40);
    return;
  }
  if (shapeTools.includes(currentTool)) return;
  if (currentTool === "pencil") {
    getSymmetryPoints(point).forEach((p) => drawPencilSegment(p, p));
    return;
  }

  const isEraser = currentTool === "eraser";
  ctx.globalCompositeOperation = isEraser ? "destination-out" : "source-over";
  ctx.globalAlpha = isEraser ? 1 : toolAlpha();
  ctx.fillStyle = isEraser ? "#000000" : brushColor.value;
  ctx.shadowBlur = currentTool === "soft" && !isEraser ? Math.max(6, Number(brushSize.value) * 0.65) : 0;
  ctx.shadowColor = brushColor.value;
  const r = (isEraser ? Number(brushSize.value) * 1.2 : toolWidth()) / 2;
  getSymmetryPoints(point).forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.shadowBlur = 0;
}

function updateBrushCursor(event) {
  if (event.pointerType === "touch" || currentTool === "fill" || currentTool === "eyedropper") {
    brushCursor.hidden = true;
    return;
  }
  const rect = canvasPaper.getBoundingClientRect();
  const scale = rect.width / canvas.width;
  const diameter = Math.max(8, (currentTool === "eraser" ? Number(brushSize.value) * 1.2 : toolWidth()) * scale);
  brushCursor.hidden = false;
  brushCursor.style.width = `${diameter}px`;
  brushCursor.style.height = `${diameter}px`;
  brushCursor.style.left = `${event.clientX - rect.left}px`;
  brushCursor.style.top = `${event.clientY - rect.top}px`;
  brushCursor.style.borderColor = currentTool === "eraser" ? "#1b1e2c" : brushColor.value;
}

function continueStroke(event) {
  updateBrushCursor(event);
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
    drawShape(octx, strokePoints, Math.min(1, toolAlpha() + 0.22));
    lastPoint = point;
    return;
  }
  if (currentTool === "pencil") {
    const fromPts = getSymmetryPoints(lastPoint);
    const toPts = getSymmetryPoints(point);
    for (let i = 0; i < fromPts.length; i += 1) {
      drawPencilSegment(fromPts[i], toPts[i]);
    }
    lastPoint = point;
    return;
  }

  const mid = { x: (lastPoint.x + point.x) / 2, y: (lastPoint.y + point.y) / 2 };
  drawSmoothStrokeSegment(prevMidPoint, lastPoint, mid);
  prevMidPoint = mid;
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
  prevMidPoint = null;
  startPoint = null;
  strokePoints = [];
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  markLearningStep("studio");
  scheduleDraftSave();
}

overlayCanvas.addEventListener("pointerdown", beginStroke);
overlayCanvas.addEventListener("pointermove", continueStroke);
overlayCanvas.addEventListener("pointerup", endStroke);
overlayCanvas.addEventListener("pointercancel", endStroke);
overlayCanvas.addEventListener("pointerleave", () => {
  statusPos.textContent = "—";
  brushCursor.hidden = true;
});

function setTool(tool) {
  const button = document.querySelector(`[data-tool="${tool}"]`);
  if (!button || button.hidden) return;
  endStroke();
  clearOverlay();
  currentTool = tool;
  document.querySelectorAll("[data-tool]").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  overlayCanvas.style.cursor = tool === "fill" ? "cell" : tool === "eyedropper" ? "copy" : "crosshair";
  if (fillShapeWrap) {
    fillShapeWrap.classList.toggle("is-relevant", tool === "rect" || tool === "ellipse");
  }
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
  scheduleDraftSave();
  showToast("Đã xóa tranh. Bạn vẫn có thể hoàn tác (Ctrl+Z).");
});

/* Lưới bố cục SVG thông minh */
function renderGuideOverlay(type) {
  if (!type || type === "none") {
    canvasGuideSvg.hidden = true;
    canvasGuideSvg.innerHTML = "";
    return;
  }
  canvasGuideSvg.hidden = false;
  let markup = "";
  if (type === "thirds") {
    markup = `
      <line x1="400" y1="0" x2="400" y2="800"/><line x1="800" y1="0" x2="800" y2="800"/>
      <line x1="0" y1="266.7" x2="1200" y2="266.7"/><line x1="0" y1="533.3" x2="1200" y2="533.3"/>
      <circle cx="400" cy="266.7" r="7"/><circle cx="800" cy="266.7" r="7"/>
      <circle cx="400" cy="533.3" r="7"/><circle cx="800" cy="533.3" r="7"/>
    `;
  } else if (type === "golden") {
    markup = `
      <line x1="458" y1="0" x2="458" y2="800"/><line x1="742" y1="0" x2="742" y2="800"/>
      <line x1="0" y1="305" x2="1200" y2="305"/><line x1="0" y1="495" x2="1200" y2="495"/>
      <path class="guide-accent" d="M 742 800 A 742 742 0 0 1 0 58 M 742 0 A 458 458 0 0 1 1200 458 M 1200 458 A 342 342 0 0 1 858 800 M 858 800 A 212 212 0 0 1 646 588"/>
    `;
  } else if (type === "square") {
    for (let x = 200; x < 1200; x += 200) markup += `<line x1="${x}" y1="0" x2="${x}" y2="800"/>`;
    for (let y = 200; y < 800; y += 200) markup += `<line x1="0" y1="${y}" x2="1200" y2="${y}"/>`;
  } else if (type === "perspective") {
    markup = `
      <line class="guide-accent" x1="0" y1="400" x2="1200" y2="400"/>
      <line x1="600" y1="400" x2="0" y2="0"/><line x1="600" y1="400" x2="1200" y2="0"/>
      <line x1="600" y1="400" x2="0" y2="800"/><line x1="600" y1="400" x2="1200" y2="800"/>
      <line x1="600" y1="400" x2="300" y2="0"/><line x1="600" y1="400" x2="900" y2="0"/>
      <line x1="600" y1="400" x2="300" y2="800"/><line x1="600" y1="400" x2="900" y2="800"/>
      <line x1="600" y1="400" x2="0" y2="200"/><line x1="600" y1="400" x2="1200" y2="200"/>
      <line x1="600" y1="400" x2="0" y2="600"/><line x1="600" y1="400" x2="1200" y2="600"/>
      <circle cx="600" cy="400" r="8"/>
    `;
  } else if (type === "symmetry") {
    markup = `
      <line class="guide-accent" x1="600" y1="0" x2="600" y2="800"/>
      ${symmetryMode === "quad" ? '<line class="guide-accent" x1="0" y1="400" x2="1200" y2="400"/>' : ""}
    `;
  }
  canvasGuideSvg.innerHTML = markup;
}

guideSelect.addEventListener("change", () => {
  renderGuideOverlay(guideSelect.value);
});

symmetrySelect.addEventListener("change", () => {
  symmetryMode = symmetrySelect.value;
  if (symmetryMode !== "none") {
    guideSelect.value = "symmetry";
    renderGuideOverlay("symmetry");
    showToast(symmetryMode === "quad" ? "Đã bật vẽ đối xứng Mandala 4 chiều!" : "Đã bật vẽ đối xứng dọc 2 bên!");
  } else if (guideSelect.value === "symmetry") {
    guideSelect.value = "none";
    renderGuideOverlay("none");
  }
});

paperSelect.addEventListener("change", () => {
  setPaperColor(paperSelect.value);
  scheduleDraftSave();
});

toggleValueCheck.addEventListener("click", () => {
  const on = toggleValueCheck.getAttribute("aria-pressed") !== "true";
  toggleValueCheck.setAttribute("aria-pressed", String(on));
  toggleValueCheck.classList.toggle("active", on);
  canvasPaper.classList.toggle("is-grayscale", on);
  showToast(on ? "Chế độ Soi Sáng–Tối: quan sát độ tương phản không bị màu làm nhiễu." : "Đã tắt chế độ Soi Sáng–Tối.");
});

toggleFlipView.addEventListener("click", () => {
  const on = toggleFlipView.getAttribute("aria-pressed") !== "true";
  toggleFlipView.setAttribute("aria-pressed", String(on));
  toggleFlipView.classList.toggle("active", on);
  canvasPaper.classList.toggle("is-flipped", on);
  showToast(on ? "Đã lật ngang khung nhìn để kiểm tra cân đối bố cục." : "Đã trở về hướng nhìn bình thường.");
});

/* Phím tắt */
const shortcutsDialog = document.getElementById("shortcutsDialog");
document.getElementById("openShortcuts").addEventListener("click", () => shortcutsDialog.showModal());
document.getElementById("closeShortcuts").addEventListener("click", () => shortcutsDialog.close());
shortcutsDialog.addEventListener("click", (event) => {
  if (event.target === shortcutsDialog) shortcutsDialog.close();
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
  const key = event.key.toLowerCase();
  const shortcuts = {
    b: "brush", p: "pencil", w: "soft", m: "marker", s: "spray",
    l: "line", r: "rect", o: "ellipse", f: "fill", i: "eyedropper", e: "eraser"
  };
  if (shortcuts[key]) {
    setTool(shortcuts[key]);
    return;
  }
  if (key === "g") {
    toggleValueCheck.click();
    return;
  }
  if (key === "h") {
    toggleFlipView.click();
    return;
  }
  if (event.key === "?") {
    shortcutsDialog.showModal();
    return;
  }
  if (event.key === "[" || event.key === "]") {
    const delta = event.key === "]" ? 2 : -2;
    brushSize.value = Math.min(60, Math.max(1, Number(brushSize.value) + delta));
    updateStudioStatus();
  }
});

/* Lưu & tải xuống */
function artworkFilename() {
  const title = artworkTitle.value.trim() || "tac-pham-artcanvas";
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase() || "tac-pham-artcanvas";
}

document.getElementById("downloadArtwork").addEventListener("click", () => {
  const merged = compositeExportCanvas();
  const link = document.createElement("a");
  link.download = `${artworkFilename()}.png`;
  link.href = merged.toDataURL("image/png");
  link.click();
  showToast("Đã tải tác phẩm PNG về máy.");
});

document.getElementById("saveArtwork").addEventListener("click", () => {
  const session = readSession();
  if (!session) {
    showToast("Đăng nhập hoặc tạo tài khoản (có tài khoản mẫu 1 chạm) để lưu vào gallery.");
    openAuth("login");
    return;
  }
  const merged = compositeExportCanvas();
  const gallery = readGallery();
  const sendToTeacher = submitForGrading && submitForGrading.checked;
  const item = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    kind: sendToTeacher ? "upload" : "studio",
    source: "studio",
    title: artworkTitle.value.trim() || "Tác phẩm chưa đặt tên",
    author: session.name || "Học sinh",
    image: merged.toDataURL("image/jpeg", 0.92),
    createdAt: new Date().toISOString()
  };
  gallery.unshift(item);
  try {
    localStorage.setItem(galleryStorageKey, JSON.stringify(gallery.slice(0, 14)));
    markLearningStep("studio");
    showToast(sendToTeacher
      ? "Đã lưu vào Triển lãm và gửi vào Phòng chấm bài của giáo viên!"
      : "Đã lưu tác phẩm vào Triển lãm cá nhân.");
  } catch {
    showToast("Bộ nhớ trình duyệt đã đầy. Hãy xóa bớt tác phẩm cũ trong Triển lãm.");
  }
});

/* Khôi phục bản nháp */
const restoreDraftBtn = document.getElementById("restoreDraft");
function checkSavedDraft() {
  try {
    const raw = localStorage.getItem(studioDraftKey);
    if (!raw) return;
    const draft = JSON.parse(raw);
    if (draft && draft.image) {
      restoreDraftBtn.hidden = false;
    }
  } catch {
    // ignore
  }
}

restoreDraftBtn.addEventListener("click", () => {
  try {
    const draft = JSON.parse(localStorage.getItem(studioDraftKey) || "null");
    if (!draft || !draft.image) return;
    saveCanvasState();
    if (draft.paper) setPaperColor(draft.paper);
    if (draft.title && !artworkTitle.value.trim()) artworkTitle.value = draft.title;
    restoreCanvasState(draft.image);
    restoreDraftBtn.hidden = true;
    showToast("Đã khôi phục bản vẽ nháp gần nhất.");
  } catch {
    showToast("Không thể khôi phục bản nháp.");
  }
});

/* Bảng màu nhanh + từ xưởng phối màu */
function readStudioPalette() {
  try {
    const value = JSON.parse(localStorage.getItem(studioPaletteKey) || "[]");
    return Array.isArray(value) ? value.map((color) => normalizeHex(String(color))).filter(Boolean).slice(0, 8) : [];
  } catch {
    return [];
  }
}

function renderStudioPalette() {
  const label = document.getElementById("studioPaletteLabel");
  const wrap = document.getElementById("studioPalette");
  if (!wrap) return;
  const imported = readStudioPalette();
  const colors = imported.length ? imported : defaultQuickPalette;
  if (label) label.textContent = imported.length ? "BẢNG MÀU ĐÃ NẠP" : "BẢNG MÀU NHANH";
  wrap.innerHTML = colors.map((color) => `
    <button class="studio-swatch" type="button" data-studio-color="${color}" style="background:${color}" title="${color}" aria-label="Dùng màu ${color} để vẽ"></button>
  `).join("");
}

document.getElementById("studioPaletteBar").addEventListener("click", (event) => {
  const button = event.target.closest("[data-studio-color]");
  if (!button) return;
  brushColor.value = button.dataset.studioColor.toLowerCase();
  if (currentTool === "eraser" || currentTool === "eyedropper") setTool("brush");
  showToast(`Đã chọn màu ${button.dataset.studioColor} cho cọ.`);
});

/* Toàn màn hình */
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

/* Tabs bên phải Studio */
const sideTabs = document.querySelectorAll("[data-side-tab]");
const sidePanes = document.querySelectorAll("[data-side-pane]");
function setSideTab(tabName) {
  sideTabs.forEach((tab) => {
    const active = tab.dataset.sideTab === tabName;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  sidePanes.forEach((pane) => {
    pane.hidden = pane.dataset.sidePane !== tabName;
  });
}
sideTabs.forEach((tab) => tab.addEventListener("click", () => setSideTab(tab.dataset.sideTab)));

/* Bài tập hướng dẫn 3 bước (nhiều chủ đề) */
const lessonKey = "artcanvas.lesson.v2";
const lessonPresets = {
  landscape: {
    heading: "Một khoảnh khắc,<br>ba bước vẽ.",
    steps: [
      { id: "s1", title: "Nền & bố cục 1/3", tip: "Đặt đường chân trời ở 1/3 trên hoặc dưới. Phác mảng trời, núi, sông trước khi vẽ chi tiết.", action: { type: "guide", value: "thirds", label: "Bật lưới 1/3" } },
      { id: "s2", title: "Mảng màu 3 sắc độ", tip: "Hậu cảnh nhạt, trung cảnh vừa, tiền cảnh đậm để tạo chiều sâu không khí.", swatches: ["#2F4050", "#6B8FB5", "#E8A06A"] },
      { id: "s3", title: "Chi tiết & điểm nhấn", tip: "Thu nhỏ cọ, thêm nét sắc ở tiền cảnh và bật Soi Sáng–Tối để kiểm tra tương phản.", action: { type: "detail", label: "Cọ nhỏ + màu đậm" } }
    ]
  },
  portrait: {
    heading: "Vẽ chân dung &<br>họa tiết cân đối.",
    steps: [
      { id: "s1", title: "Bật đối xứng & trục mặt", tip: "Bật chế độ Đối xứng dọc để phác khối đầu và khuôn mặt cân đối hai bên.", action: { type: "symmetry", value: "vertical", label: "Bật vẽ đối xứng" } },
      { id: "s2", title: "Đặt mắt, mũi, miệng", tip: "Mắt nằm giữa chiều cao đầu; khoảng cách hai mắt rộng xấp xỉ một con mắt.", swatches: ["#241D18", "#C98D5A", "#F0C9A4"] },
      { id: "s3", title: "Tắt đối xứng & tạo hồn", tip: "Tắt đối xứng để thêm tóc bay, ánh sáng nghiêng và biểu cảm tự nhiên.", action: { type: "symmetry", value: "none", label: "Tắt đối xứng" } }
    ]
  },
  stilllife: {
    heading: "Tĩnh vật &<br>ánh sáng nổi khối.",
    steps: [
      { id: "s1", title: "Dựng hình khối cơ bản", tip: "Dùng công cụ Elip và Đường thẳng để phác bình, quả và mép bàn.", action: { type: "tool", value: "ellipse", label: "Chọn công cụ Elip" } },
      { id: "s2", title: "Tô mảng sáng & tối lõi", tip: "Chọn 1 hướng sáng. Dùng Cọ mềm tô chuyển sắc từ vùng sáng sang vùng tối.", swatches: ["#F4EAD5", "#E2703A", "#3B2820"] },
      { id: "s3", title: "Bóng đổ & điểm sáng", tip: "Thêm bóng đổ sát đáy vật và một chấm sáng (Highlight) tạo cảm giác chất liệu.", action: { type: "tool", value: "soft", label: "Mở Cọ mềm" } }
    ]
  }
};

let currentLessonPreset = "landscape";
const lessonPresetSelect = document.getElementById("lessonPresetSelect");

function readLessonState() {
  try {
    const raw = JSON.parse(localStorage.getItem(lessonKey) || "{}");
    const list = raw[currentLessonPreset];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeLessonState(done) {
  try {
    const raw = JSON.parse(localStorage.getItem(lessonKey) || "{}");
    raw[currentLessonPreset] = done;
    localStorage.setItem(lessonKey, JSON.stringify(raw));
  } catch {
    // ignore
  }
}

function renderLesson() {
  const preset = lessonPresets[currentLessonPreset];
  const list = document.getElementById("lessonSteps");
  const heading = document.getElementById("lessonHeading");
  if (!list || !preset) return;
  heading.innerHTML = preset.heading;
  const done = readLessonState();
  const activeStep = preset.steps.find((s) => !done.includes(s.id));

  list.innerHTML = preset.steps.map((step, index) => {
    const isDone = done.includes(step.id);
    const isActive = activeStep && activeStep.id === step.id;
    return `
      <li class="lesson-step ${isDone ? "is-done" : ""} ${isActive ? "is-active" : ""}" data-lesson-step="${step.id}">
        <div class="lesson-step-head">
          <span class="lesson-index">${index + 1}</span>
          <span class="lesson-title">${step.title}</span>
          <span class="lesson-check" aria-hidden="true">${isDone ? "✓" : ""}</span>
        </div>
        <div class="lesson-body">
          <p class="lesson-tip">${step.tip}</p>
          ${step.swatches ? `<div class="lesson-swatches">${step.swatches.map((c) => `<button class="lesson-swatch" type="button" data-lesson-color="${c}" style="background:${c}" aria-label="Chọn màu ${c}"></button>`).join("")}</div>` : ""}
          <div class="lesson-actions">
            ${step.action ? `<button class="lesson-pill" type="button" data-lesson-action="${step.action.type}" data-lesson-val="${step.action.value || ""}">${step.action.label}</button>` : ""}
            <button class="lesson-done" type="button" data-lesson-done="${step.id}">Xong bước ${index + 1}</button>
          </div>
        </div>
      </li>
    `;
  }).join("");

  document.getElementById("lessonCount").textContent = `${done.length}/${preset.steps.length}`;
  document.getElementById("lessonComplete").hidden = done.length < preset.steps.length;
}

lessonPresetSelect.addEventListener("change", () => {
  currentLessonPreset = lessonPresetSelect.value;
  renderLesson();
});

document.getElementById("lessonSteps").addEventListener("click", (event) => {
  const doneButton = event.target.closest("[data-lesson-done]");
  if (doneButton) {
    const id = doneButton.dataset.lessonDone;
    const done = readLessonState();
    if (!done.includes(id)) {
      done.push(id);
      writeLessonState(done);
      renderLesson();
      if (done.length >= 3) {
        showToast("Đủ 3 bước rồi! Lưu tác phẩm để giáo viên chấm và nhận xét.");
        markLearningStep("studio");
      } else {
        showToast(`Hoàn thành bước ${done.length}!`);
      }
    }
    return;
  }
  const swatch = event.target.closest("[data-lesson-color]");
  if (swatch) {
    brushColor.value = swatch.dataset.lessonColor.toLowerCase();
    document.querySelectorAll(".lesson-swatch").forEach((item) => item.classList.toggle("is-picked", item === swatch));
    showToast(`Đã chọn màu ${swatch.dataset.lessonColor} cho cọ.`);
    return;
  }
  const action = event.target.closest("[data-lesson-action]");
  if (!action) return;
  const type = action.dataset.lessonAction;
  const val = action.dataset.lessonVal;
  if (type === "guide") {
    guideSelect.value = val;
    renderGuideOverlay(val);
    showToast("Đã bật lưới bố cục hỗ trợ.");
  } else if (type === "symmetry") {
    symmetrySelect.value = val;
    symmetrySelect.dispatchEvent(new Event("change"));
  } else if (type === "tool") {
    setTool(val);
    showToast(`Đã chuyển sang công cụ ${toolNames[val]}.`);
  } else if (type === "detail") {
    setTool("brush");
    brushSize.value = "5";
    updateStudioStatus();
    brushColor.value = "#22303c";
    showToast("Đã đặt cọ nhỏ (5 px) và màu đậm cho phần chi tiết.");
  }
});

document.getElementById("lessonReset").addEventListener("click", () => {
  writeLessonState([]);
  renderLesson();
  showToast("Đã làm mới bài tập 3 bước.");
});

/* Ảnh mẫu & Đồ nét mờ (Color Study + Grid Maker Pro) */
const refPresetSelect = document.getElementById("refPresetSelect");
const refFileInput = document.getElementById("refFileInput");
const refBox = document.getElementById("refBox");
const refCanvas = document.getElementById("refCanvas");
const rctx = refCanvas.getContext("2d", { willReadFrequently: true });
const refGridOverlay = document.getElementById("refGridOverlay");
const refGrayToggle = document.getElementById("refGrayToggle");
const refGridToggle = document.getElementById("refGridToggle");
const refClearBtn = document.getElementById("refClearBtn");
const traceOpacity = document.getElementById("traceOpacity");
const traceOpacityValue = document.getElementById("traceOpacityValue");
const refPickedChip = document.getElementById("refPickedChip");
const refPickedDot = document.getElementById("refPickedDot");
const refPickedHex = document.getElementById("refPickedHex");

function loadReferenceImage(src, title) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const ratio = img.width / img.height;
    refCanvas.width = 420;
    refCanvas.height = Math.max(180, Math.min(360, Math.round(420 / ratio)));
    rctx.clearRect(0, 0, refCanvas.width, refCanvas.height);
    rctx.drawImage(img, 0, 0, refCanvas.width, refCanvas.height);
    refBox.hidden = false;
    canvasTraceImg.src = src;
    updateTraceOverlay();
    if (title) showToast(`Đã nạp ảnh mẫu “${title}”. Nhấn lên ảnh để hút màu!`);
  };
  img.onerror = () => showToast("Không thể tải ảnh mẫu này.");
  img.src = src;
}

function updateTraceOverlay() {
  const val = Number(traceOpacity.value);
  traceOpacityValue.textContent = `${val}%`;
  if (val > 0 && canvasTraceImg.src && !refBox.hidden) {
    canvasTraceImg.hidden = false;
    canvasTraceImg.style.opacity = String(val / 100);
  } else {
    canvasTraceImg.hidden = true;
  }
}

refPresetSelect.addEventListener("change", () => {
  if (!refPresetSelect.value) return;
  const label = refPresetSelect.options[refPresetSelect.selectedIndex].textContent;
  loadReferenceImage(refPresetSelect.value, label);
});

refFileInput.addEventListener("change", () => {
  const file = refFileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    refPresetSelect.value = "";
    loadReferenceImage(reader.result, file.name);
  };
  reader.readAsDataURL(file);
});

refCanvas.addEventListener("click", (event) => {
  const rect = refCanvas.getBoundingClientRect();
  const x = Math.min(refCanvas.width - 1, Math.max(0, Math.round((event.clientX - rect.left) * (refCanvas.width / rect.width))));
  const y = Math.min(refCanvas.height - 1, Math.max(0, Math.round((event.clientY - rect.top) * (refCanvas.height / rect.height))));
  try {
    const px = rctx.getImageData(x, y, 1, 1).data;
    const hex = rgbToHex(px[0], px[1], px[2]);
    brushColor.value = hex.toLowerCase();
    recordRecentColor(hex);
    if (currentTool === "eraser" || currentTool === "eyedropper") setTool("brush");
    refPickedChip.hidden = false;
    refPickedDot.style.background = hex;
    refPickedHex.textContent = hex;
    showToast(`Đã hút màu ${hex} từ ảnh mẫu.`);
  } catch {
    showToast("Không thể hút màu từ ảnh này.");
  }
});

refGrayToggle.addEventListener("click", () => {
  const on = refGrayToggle.getAttribute("aria-pressed") !== "true";
  refGrayToggle.setAttribute("aria-pressed", String(on));
  refGrayToggle.classList.toggle("active", on);
  refCanvas.classList.toggle("is-grayscale", on);
});

refGridToggle.addEventListener("click", () => {
  const on = refGridToggle.getAttribute("aria-pressed") !== "true";
  refGridToggle.setAttribute("aria-pressed", String(on));
  refGridToggle.classList.toggle("active", on);
  refGridOverlay.hidden = !on;
});

refClearBtn.addEventListener("click", () => {
  refBox.hidden = true;
  refPresetSelect.value = "";
  refFileInput.value = "";
  traceOpacity.value = "0";
  canvasTraceImg.hidden = true;
  canvasTraceImg.removeAttribute("src");
  refPickedChip.hidden = true;
  updateTraceOverlay();
});

traceOpacity.addEventListener("input", updateTraceOverlay);

/* Đồng hồ luyện ký họa nhanh (Proko Gesture Timer) */
const timerDisplay = document.getElementById("timerDisplay");
const timerToggle = document.getElementById("timerToggle");
const timerReset = document.getElementById("timerReset");
const timerPresets = document.getElementById("timerPresets");
let timerBaseSec = 180;
let timerRemainSec = 180;
let timerInterval = null;

function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function stopSketchTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerToggle.textContent = "Bắt đầu";
}

timerPresets.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-timer-sec]");
  if (!btn) return;
  stopSketchTimer();
  timerBaseSec = Number(btn.dataset.timerSec);
  timerRemainSec = timerBaseSec;
  timerDisplay.textContent = formatTimer(timerRemainSec);
  timerPresets.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b === btn));
});

timerToggle.addEventListener("click", () => {
  if (timerInterval) {
    stopSketchTimer();
    return;
  }
  if (timerRemainSec <= 0) timerRemainSec = timerBaseSec;
  timerToggle.textContent = "Tạm dừng";
  timerInterval = setInterval(() => {
    timerRemainSec -= 1;
    timerDisplay.textContent = formatTimer(Math.max(0, timerRemainSec));
    if (timerRemainSec <= 0) {
      stopSketchTimer();
      showToast("Hết giờ luyện ký họa! Hãy lật ngang hoặc soi sáng–tối để ngắm thành quả nhé.");
    }
  }, 1000);
});

timerReset.addEventListener("click", () => {
  stopSketchTimer();
  timerRemainSec = timerBaseSec;
  timerDisplay.textContent = formatTimer(timerRemainSec);
});

const quickIdeas = [
  "Vẽ một chiếc cốc đang bốc khói bên cửa sổ mưa.",
  "Phác họa 3 hình khối (cầu, trụ, lập phương) cùng một hướng sáng.",
  "Vẽ một con mèo đang cuộn tròn ngủ trưa bằng 3 màu duy nhất.",
  "Vẽ góc phố quen thuộc với hàng cây dẫn về một điểm tụ.",
  "Vẽ bông hoa hướng dương chỉ dùng Cọ mềm và Dạ quang.",
  "Bật Đối xứng dọc và thiết kế một chiếc bình gốm cổ truyền.",
  "Vẽ bầu trời đêm chuyển sắc từ xanh lam sang vàng ấm."
];
let quickIdeaIdx = 0;
document.getElementById("rollQuickIdea").addEventListener("click", () => {
  quickIdeaIdx = (quickIdeaIdx + 1) % quickIdeas.length;
  document.getElementById("quickIdeaText").textContent = quickIdeas[quickIdeaIdx];
});

/* Nhận dữ liệu nạp từ Trang chủ / Bảo tàng / Triển lãm */
function consumeIncomingContext() {
  const pendingBrush = localStorage.getItem(pendingBrushKey);
  if (pendingBrush) {
    brushColor.value = pendingBrush.toLowerCase();
    localStorage.removeItem(pendingBrushKey);
  }

  try {
    const incomingPrompt = JSON.parse(localStorage.getItem(studioPromptKey) || "null");
    if (incomingPrompt && incomingPrompt.title) {
      localStorage.removeItem(studioPromptKey);
      artworkTitle.value = incomingPrompt.title;
      document.getElementById("studioPromptTitle").textContent = incomingPrompt.title;
      document.getElementById("studioPromptTip").textContent = incomingPrompt.tip || "";
      document.getElementById("studioPromptBanner").hidden = false;
      if (incomingPrompt.guide) {
        if (incomingPrompt.guide === "symmetry") {
          symmetrySelect.value = "vertical";
          symmetrySelect.dispatchEvent(new Event("change"));
        } else {
          guideSelect.value = incomingPrompt.guide;
          renderGuideOverlay(incomingPrompt.guide);
        }
      }
    }
  } catch {
    // ignore
  }

  try {
    const incomingRef = JSON.parse(localStorage.getItem(studioReferenceKey) || "null");
    if (incomingRef && incomingRef.src) {
      localStorage.removeItem(studioReferenceKey);
      setSideTab("reference");
      loadReferenceImage(incomingRef.src, incomingRef.title || "Ảnh mẫu");
      if (incomingRef.title && !artworkTitle.value.trim()) {
        artworkTitle.value = `Nghiên cứu: ${incomingRef.title}`;
      }
    }
  } catch {
    // ignore
  }
}

document.getElementById("dismissStudioPrompt").addEventListener("click", () => {
  document.getElementById("studioPromptBanner").hidden = true;
});

/* Khởi tạo */
renderLesson();
renderStudioPalette();
resetCanvas();
setPaperColor("#FFFFFF");
updateStudioStatus();
updateHistoryButtons();
setTool("brush");
checkSavedDraft();
consumeIncomingContext();

/* Hướng dẫn nhanh 3 bước cho người mới ở Studio */
(function initStudioOnboarding() {
  const box = document.getElementById("studioOnboarding");
  const btn = document.getElementById("dismissStudioOnboarding");
  if (!box || !btn) return;
  const key = "artcanvas.studioOnboardingDismissed.v1";
  if (localStorage.getItem(key) === "1") {
    box.hidden = true;
    return;
  }
  btn.addEventListener("click", () => {
    box.hidden = true;
    localStorage.setItem(key, "1");
  });
})();
