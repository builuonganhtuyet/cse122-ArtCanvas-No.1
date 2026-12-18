/* Học tập: flashcard, quiz, xưởng phối màu */

const flashcards = [
  {
    term: "Phối màu",
    definition: "Cách kết hợp các màu sao cho hài hòa, tạo cảm xúc và làm nổi bật chủ thể.",
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/water-lilies.jpg") : "assets/artworks/water-lilies.jpg"), focus: "50% 50%", credit: "Claude Monet · Hoa súng, 1906",
  },
  {
    term: "Điểm nhấn",
    definition: "Vị trí hoặc chi tiết thu hút ánh nhìn đầu tiên nhờ độ tương phản, màu sắc hoặc vị trí đặc biệt.",
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/pearl-earring.jpg") : "assets/artworks/pearl-earring.jpg"), focus: "50% 35%", credit: "Johannes Vermeer · Thiếu nữ đeo ngọc trai, 1665",
  },
  {
    term: "Tỉ lệ vàng",
    definition: "Cách chia không gian theo tỷ lệ gần 1:1,618 để tạo sự cân bằng và dễ chịu cho mắt.",
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/nautilus.jpg") : "assets/artworks/nautilus.jpg"), focus: "35% 50%", credit: "Ốc anh vũ · mặt cắt xoắn ốc vàng",
  },
  {
    term: "Phối cảnh",
    definition: "Kỹ thuật thể hiện độ sâu và khoảng cách, giúp vật thể xa dần nhỏ hơn và các đường dẫn về điểm biến mất.",
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/hobbema.jpg") : "assets/artworks/hobbema.jpg"), focus: "50% 60%", credit: "Meindert Hobbema · Đại lộ Middelharnis, 1689",
  },
  {
    term: "Màu bổ sung",
    definition: "Hai màu đối diện nhau trên vòng màu, thường tạo độ tương phản cao khi đặt cạnh nhau.",
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/night-cafe.jpg") : "assets/artworks/night-cafe.jpg"), focus: "50% 55%", credit: "Vincent van Gogh · Quán cà phê đêm, 1888",
  },
  {
    term: "Sáng tối",
    definition: "Quan hệ giữa vùng sáng và vùng tối giúp vật thể nổi khối, có chiều sâu và hướng ánh sáng rõ ràng.",
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/caravaggio.jpg") : "assets/artworks/caravaggio.jpg"), focus: "50% 45%", credit: "Caravaggio · Tiếng gọi Thánh Matthêu, 1600",
  },
  {
    term: "Quy tắc một phần ba",
    definition: "Chia khung hình thành lưới 3×3 và đặt chủ thể ở giao điểm các đường để bố cục tự nhiên, giàu sức sống hơn.",
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/great-wave.jpg") : "assets/artworks/great-wave.jpg"), focus: "50% 45%", credit: "Katsushika Hokusai · Sóng lớn Kanagawa, 1831",
  },
  {
    term: "Chất cảm",
    definition: "Cảm giác bề mặt của vật thể được gợi ra bằng nét vẽ: thô ráp, mềm mại, bóng hay lì — dù tranh chỉ có hai chiều.",
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/starry-night.jpg") : "assets/artworks/starry-night.jpg"), focus: "40% 35%", credit: "Vincent van Gogh · Đêm sao, 1889",
  }
];


const quizQuestions = [
  {
    question: "Cặp màu nào tạo cảm giác tương phản mạnh nhất?",
    swatches: ["#E2453F", "#2AA198"],
    options: ["Xanh lá và vàng", "Đỏ và xanh ngọc", "Hồng nhạt và đỏ nhạt"],
    correct: 1,
    feedback: "Đỏ và xanh ngọc nằm đối diện nhau trên vòng tròn màu nên tạo điểm nhấn thị giác mạnh mẽ."
  },
  {
    question: "Điều nào giúp một bố cục cảm thấy cân bằng tự nhiên?",
    options: ["Tất cả vật thể có kích thước bằng nhau", "Phân bổ trọng lượng thị giác hợp lý", "Đặt mọi thứ chính giữa khung hình"],
    correct: 1,
    feedback: "Cân bằng thị giác đến từ sự hài hòa giữa kích thước, sắc độ, màu sắc và khoảng trống (negative space)."
  },
  {
    question: "Trong quy tắc phối màu 60–30–10, 10% nên dành cho yếu tố nào?",
    swatches: ["#F4EAD5", "#345B68", "#F18A4E"],
    options: ["Màu nền lớn nhất", "Màu nhấn nổi bật ở chi tiết quan trọng", "Màu của đường viền ngoài"],
    correct: 1,
    feedback: "60% là màu chủ đạo/nền, 30% là màu bổ trợ và 10% là màu nhấn giúp thu hút ánh nhìn đầu tiên."
  },
  {
    question: "Khi vẽ phong cảnh có chiều sâu không khí, lớp núi ở xa nhất nên vẽ thế nào?",
    options: ["Đậm màu và sắc nét hơn tiền cảnh", "Nhạt dần, ít tương phản và hơi ngả lạnh", "Dùng màu đen tuyền để dễ thấy"],
    correct: 1,
    feedback: "Phối cảnh không khí làm vật ở xa mất dần độ tương phản và hòa vào sắc xanh/nhạt của bầu trời."
  },
  {
    question: "Tại sao họa sĩ thường chuyển tranh sang đen trắng (Value Check) khi đang vẽ?",
    options: ["Để kiểm tra độ tương phản sáng–tối mà không bị màu sắc đánh lừa", "Để tiết kiệm mực in", "Vì tranh đen trắng luôn đẹp hơn tranh màu"],
    correct: 0,
    feedback: "Sắc độ (Value) quyết định cấu trúc và độ rõ khối — nếu bản đen trắng rõ ràng thì tranh màu sẽ rất chắc."
  },
  {
    question: "Vùng 'Ánh sáng phản quang' (Reflected Light) nằm ở đâu trên một khối cầu?",
    options: ["Ngay chính giữa điểm sáng nhất", "Ở viền vùng tối, do ánh sáng bật ngược từ mặt bàn hắt lên", "Trên trần nhà"],
    correct: 1,
    feedback: "Ánh sáng phản quang làm phần tối của vật thể trở nên mềm mại và chân thực hơn, không bao giờ sáng hơn vùng sáng chính."
  }
];


const flashcard = document.getElementById("flashcard");
const flashCounter = document.getElementById("flashCounter");
const flashTerm = document.getElementById("flashTerm");
const flashDefinition = document.getElementById("flashDefinition");
const flashArt = document.getElementById("flashArt");
const flashDots = document.getElementById("flashDots");
const flashMasterBtn = document.getElementById("flashMasterBtn");
const flashMasterKey = "artcanvas.flashMastered.v1";
let flashIndex = 0;

function readMasteredFlashcards() {
  try {
    const val = JSON.parse(localStorage.getItem(flashMasterKey) || "[]");
    return Array.isArray(val) ? val : [];
  } catch {
    return [];
  }
}

function renderFlashcard() {
  const item = flashcards[flashIndex];
  const mastered = readMasteredFlashcards();
  const isMastered = mastered.includes(item.term);
  flashcard.classList.remove("flipped");
  flashcard.setAttribute("aria-pressed", "false");
  flashCounter.textContent = `${String(flashIndex + 1).padStart(2, "0")} / ${String(flashcards.length).padStart(2, "0")} · Đã nhớ ${mastered.length}`;
  flashTerm.textContent = item.term;
  flashDefinition.textContent = item.definition;
  flashArt.innerHTML = `<img src="${item.img}" alt="" style="object-position:${item.focus || "50% 50%"}"><span class="flash-credit">${item.credit}</span>`;
  flashDots.innerHTML = flashcards.map((fc, index) => `<span class="${index === flashIndex ? "active" : ""} ${mastered.includes(fc.term) ? "mastered" : ""}"></span>`).join("");
  if (flashMasterBtn) {
    flashMasterBtn.classList.toggle("is-mastered", isMastered);
    flashMasterBtn.setAttribute("aria-pressed", String(isMastered));
    flashMasterBtn.textContent = isMastered ? "✓ Đã thuộc thẻ này" : "✓ Đánh dấu đã nhớ";
  }
}

flashcard.addEventListener("click", () => {
  const flipped = flashcard.classList.toggle("flipped");
  flashcard.setAttribute("aria-pressed", String(flipped));
});
if (flashMasterBtn) {
  flashMasterBtn.addEventListener("click", () => {
    const term = flashcards[flashIndex].term;
    let mastered = readMasteredFlashcards();
    if (mastered.includes(term)) mastered = mastered.filter((t) => t !== term);
    else mastered.push(term);
    try {
      localStorage.setItem(flashMasterKey, JSON.stringify(mastered));
    } catch {
      // ignore
    }
    renderFlashcard();
  });
}
document.getElementById("flashPrev").addEventListener("click", () => {
  flashIndex = (flashIndex - 1 + flashcards.length) % flashcards.length;
  renderFlashcard();
});
document.getElementById("flashNext").addEventListener("click", () => {
  flashIndex = (flashIndex + 1) % flashcards.length;
  renderFlashcard();
});


const quizContent = document.getElementById("quizContent");
const quizScore = document.getElementById("quizScore");
let quizIndex = 0;
let quizTotal = 0;
let quizAnswered = false;

function renderQuiz() {
  quizAnswered = false;
  if (quizIndex >= quizQuestions.length) {
    quizContent.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-result-ring">${quizTotal}/${quizQuestions.length}</div>
        <h3>${quizTotal === quizQuestions.length ? "Bạn có một đôi mắt nhìn nghệ thuật rất tốt!" : "Mỗi câu trả lời là một bước tiến!"}</h3>
        <p>Hãy thử lại để ghi nhớ các nguyên tắc phối màu và bố cục.</p>
        <button class="quiz-next" type="button" data-quiz-action="restart">Làm lại</button>
      </div>
    `;
    return;
  }

  const question = quizQuestions[quizIndex];
  const swatchClue = question.swatches
    ? `<div class="quiz-clue-swatches" aria-hidden="true">${question.swatches.map((c) => `<span style="background:${c}"></span>`).join("")}</div>`
    : "";
  quizContent.innerHTML = `
    <div class="quiz-question">
      <small>CÂU ${quizIndex + 1} / ${quizQuestions.length}</small>
      <h3>${question.question}</h3>
      ${swatchClue}
      <div class="quiz-options">
        ${question.options.map((option, index) => `<button class="quiz-option" type="button" data-answer="${index}">${option}</button>`).join("")}
      </div>
      <p class="quiz-feedback" id="quizFeedback"></p>
      <button class="quiz-next" type="button" data-quiz-action="next" hidden>${quizIndex === quizQuestions.length - 1 ? "Xem kết quả" : "Câu tiếp theo"}</button>
    </div>
  `;
}

quizContent.addEventListener("click", (event) => {
  const answerButton = event.target.closest("[data-answer]");
  if (answerButton && !quizAnswered) {
    quizAnswered = true;
    const selected = Number(answerButton.dataset.answer);
    const question = quizQuestions[quizIndex];
    const options = quizContent.querySelectorAll("[data-answer]");
    options.forEach((option, index) => {
      option.disabled = true;
      if (index === question.correct) option.classList.add("correct");
      if (index === selected && selected !== question.correct) option.classList.add("wrong");
    });
    if (selected === question.correct) quizTotal += 1;
    quizScore.textContent = `${quizTotal} / ${quizQuestions.length}`;
    document.getElementById("quizFeedback").textContent = question.feedback;
    quizContent.querySelector("[data-quiz-action='next']").hidden = false;
    return;
  }

  const actionButton = event.target.closest("[data-quiz-action]");
  if (!actionButton) return;
  if (actionButton.dataset.quizAction === "restart") {
    quizIndex = 0;
    quizTotal = 0;
    quizScore.textContent = `0 / ${quizQuestions.length}`;
  } else {
    quizIndex += 1;
  }
  renderQuiz();
});


const baseColor = document.getElementById("baseColor");
const hexInput = document.getElementById("hexInput");
const colorPreview = document.getElementById("colorPreview");
const harmonyList = document.getElementById("harmonyList");
const swatchGrid = document.getElementById("swatchGrid");
const posterPreview = document.getElementById("posterPreview");
let currentHarmony = "complementary";
let currentColors = [];

const harmonyInfo = {
  complementary: {
    label: "TƯƠNG PHẢN",
    title: "Đối lập.<br>Thu hút.",
    description: "Hai màu đối diện trên vòng màu tạo độ tương phản cao, phù hợp cho điểm nhấn.",
    names: ["Màu chính", "Tương phản", "Phụ điệu", "Tông ấm", "Nền nhẹ"]
  },
  analogous: {
    label: "TƯƠNG ĐỒNG",
    title: "Êm dịu.<br>Gần gũi.",
    description: "Các màu nằm cạnh nhau trên vòng màu tạo cảm giác hài hòa, tự nhiên và dễ chịu.",
    names: ["Gốc trái", "Màu chính", "Gốc phải", "Gần màu", "Nền nhẹ"]
  },
  triadic: {
    label: "TAM GIÁC",
    title: "Vui tươi.<br>Cân bằng.",
    description: "Ba màu cách đều 120° trên vòng màu tạo bảng màu giàu năng lượng nhưng vẫn cân bằng.",
    names: ["Màu chính", "Nhịp 120°", "Nhịp 240°", "Gần màu", "Nền nhẹ"]
  },
  split: {
    label: "BỔ SUNG TÁCH",
    title: "Tương phản.<br>Dịu mắt.",
    description: "Chọn màu chính kết hợp hai màu nằm cạnh màu đối diện — giữ được độ nổi bật nhưng mềm mại hơn tương phản trực tiếp.",
    names: ["Màu chính", "Tách trái", "Tách phải", "Sáng phụ", "Nền nhẹ"]
  },
  tetradic: {
    label: "BỘ TỨ 90°",
    title: "Phong phú.<br>Sống động.",
    description: "Hai cặp màu bổ sung tạo nên 4 điểm sắc độ đa dạng — hãy chọn 1 màu làm chủ đạo 60% để tránh rối mắt.",
    names: ["Màu chính", "Nhịp 90°", "Đối 180°", "Nhịp 270°", "Nền nhẹ"]
  },
  monochrome: {
    label: "ĐƠN SẮC",
    title: "Tinh tế.<br>Sâu lắng.",
    description: "Nhiều sắc độ của cùng một màu tạo chiều sâu, sự thanh lịch và tập trung.",
    names: ["Sáng nhất", "Sáng", "Màu chính", "Trung bình", "Đậm"]
  },
  extract: {
    label: "TRÍCH TỪ ẢNH",
    title: "Cảm hứng từ<br>thế giới thật.",
    description: "Bảng màu được trích tự động từ ảnh mẫu — rất hữu ích để học cách các danh họa hoặc nhiếp ảnh gia cân bằng sắc độ.",
    names: ["Màu 1", "Màu 2", "Màu 3", "Màu 4", "Màu 5"]
  },
  custom: {
    label: "TỰ PHỐI",
    title: "Màu của<br>riêng bạn.",
    description: "Bảng màu do bạn tự chọn từng màu — không theo quy tắc nào ngoài cảm xúc của bạn.",
    names: ["Màu 1", "Màu 2", "Màu 3", "Màu 4", "Màu 5", "Màu 6"]
  }
};

function renderValueCheckStrip(colors) {
  const strip = document.getElementById("valueStrip");
  const hint = document.getElementById("valueContrastHint");
  if (!strip || !hint || !colors.length) return;

  const vals = colors.map((c) => colorLuminancePercent(c));
  const spread = Math.max(...vals) - Math.min(...vals);
  if (spread >= 55) {
    hint.textContent = `Tương phản rất tốt (chênh ${spread}%) — dễ tách chủ thể`;
    hint.dataset.quality = "good";
  } else if (spread >= 32) {
    hint.textContent = `Tương phản khá (chênh ${spread}%) — cân bằng dịu`;
    hint.dataset.quality = "ok";
  } else {
    hint.textContent = `Chênh sáng–tối thấp (${spread}%) — nên thêm 1 màu đậm hoặc sáng hơn`;
    hint.dataset.quality = "warn";
  }

  strip.style.gridTemplateColumns = `repeat(${colors.length}, minmax(0, 1fr))`;
  strip.innerHTML = colors.map((color) => {
    const lum = colorLuminancePercent(color);
    const gray = toGrayscaleHex(color);
    const temp = colorTemperature(color);
    return `
      <div class="value-cell" style="background:${gray};color:${contrastText(gray)}">
        <strong>${lum}%</strong>
        <span class="temp-pill temp-${temp.tone}">${temp.label}</span>
      </div>
    `;
  }).join("");
}

function applyColorOutput(colors, info) {
  currentColors = colors;
  const slot = (index) => colors[Math.min(index, colors.length - 1)];
  for (let index = 0; index < 5; index += 1) {
    posterPreview.style.setProperty(`--c${index + 1}`, slot(index));
  }
  posterPreview.style.setProperty("--poster-text", contrastText(colors[0]));
  document.getElementById("posterKicker").textContent = info.label;
  document.getElementById("posterTitle").innerHTML = info.title;
  document.getElementById("harmonyDescription").textContent = info.description;

  const r60 = document.getElementById("ratio60");
  const r30 = document.getElementById("ratio30");
  const r10 = document.getElementById("ratio10");
  if (r60 && r30 && r10) {
    r60.style.background = slot(colors.length - 1);
    r30.style.background = slot(0);
    r10.style.background = slot(1);
  }

  swatchGrid.style.gridTemplateColumns = `repeat(${colors.length}, minmax(0, 1fr))`;
  swatchGrid.innerHTML = colors.map((color, index) => `
    <button class="swatch" type="button" data-copy-color="${color}" style="background:${color};--swatch-text:${contrastText(color)}" aria-label="Sao chép màu ${color}">
      <span class="swatch-copy"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></svg></span>
      <span class="swatch-code">${color}</span>
      <span class="swatch-name">${info.names[index] || `Màu ${index + 1}`}</span>
    </button>
  `).join("");

  renderValueCheckStrip(colors);
}

/* Vòng tròn màu tương tác (Interactive Color Wheel) */
const wheelCanvas = document.getElementById("colorWheelCanvas");
const wctx = wheelCanvas ? wheelCanvas.getContext("2d") : null;
let wheelBaseBitmap = null;
let draggingWheel = false;

function buildWheelBitmap() {
  if (!wheelCanvas || !wctx) return;
  const w = wheelCanvas.width;
  const h = wheelCanvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const radius = w / 2 - 12;
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d");
  const img = octx.createImageData(w, h);
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist <= radius) {
        const angle = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
        const sat = Math.min(100, (dist / radius) * 100);
        const hex = hslToRgb(angle, sat, 52);
        const rgb = hexToRgb(hex);
        const idx = (y * w + x) * 4;
        img.data[idx] = rgb.r;
        img.data[idx + 1] = rgb.g;
        img.data[idx + 2] = rgb.b;
        img.data[idx + 3] = dist > radius - 1.5 ? Math.round((radius - dist + 1.5) / 1.5 * 255) : 255;
      }
    }
  }
  octx.putImageData(img, 0, 0);
  wheelBaseBitmap = off;
}

function drawColorWheel(hex, harmony) {
  if (!wheelCanvas || !wctx) return;
  if (!wheelBaseBitmap) buildWheelBitmap();
  const w = wheelCanvas.width;
  const h = wheelCanvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const radius = w / 2 - 12;
  wctx.clearRect(0, 0, w, h);
  wctx.drawImage(wheelBaseBitmap, 0, 0);

  const { r, g, b } = hexToRgb(hex);
  const { h: baseH, s: baseS } = rgbToHsl(r, g, b);
  const offsets = harmony === "complementary" ? [0, 180]
    : harmony === "analogous" ? [-35, 0, 35]
    : harmony === "triadic" ? [0, 120, 240]
    : harmony === "split" ? [0, 150, 210]
    : harmony === "tetradic" ? [0, 90, 180, 270]
    : [0];

  const dist = Math.max(18, (Math.min(100, baseS) / 100) * radius);
  const nodes = offsets.map((off) => {
    const rad = ((baseH + off + 360) % 360) * Math.PI / 180;
    return {
      x: cx + Math.cos(rad) * dist,
      y: cy + Math.sin(rad) * dist,
      color: hslToRgb(baseH + off, baseS, 52),
      isBase: off === 0
    };
  });

  wctx.strokeStyle = "rgba(255,255,255,0.85)";
  wctx.lineWidth = 1.8;
  wctx.beginPath();
  nodes.forEach((node) => {
    wctx.moveTo(cx, cy);
    wctx.lineTo(node.x, node.y);
  });
  wctx.stroke();

  if (nodes.length >= 3) {
    wctx.strokeStyle = "rgba(255,255,255,0.4)";
    wctx.setLineDash([4, 3]);
    wctx.beginPath();
    nodes.forEach((node, idx) => {
      if (idx === 0) wctx.moveTo(node.x, node.y);
      else wctx.lineTo(node.x, node.y);
    });
    wctx.closePath();
    wctx.stroke();
    wctx.setLineDash([]);
  }

  nodes.forEach((node) => {
    wctx.beginPath();
    wctx.arc(node.x, node.y, node.isBase ? 9 : 6.5, 0, Math.PI * 2);
    wctx.fillStyle = node.color;
    wctx.fill();
    wctx.lineWidth = node.isBase ? 3 : 2;
    wctx.strokeStyle = "#ffffff";
    wctx.stroke();
  });
}

function pickWheelColor(event) {
  const rect = wheelCanvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (wheelCanvas.width / rect.width);
  const y = (event.clientY - rect.top) * (wheelCanvas.height / rect.height);
  const cx = wheelCanvas.width / 2;
  const cy = wheelCanvas.height / 2;
  const radius = wheelCanvas.width / 2 - 12;
  const dx = x - cx;
  const dy = y - cy;
  const dist = Math.min(radius, Math.hypot(dx, dy));
  const angle = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
  const sat = Math.max(12, Math.round((dist / radius) * 100));
  const hex = hslToRgb(angle, sat, 48);
  baseColor.value = hex.toLowerCase();
  updateColorStudio();
}

if (wheelCanvas) {
  wheelCanvas.addEventListener("pointerdown", (event) => {
    draggingWheel = true;
    wheelCanvas.setPointerCapture(event.pointerId);
    pickWheelColor(event);
  });
  wheelCanvas.addEventListener("pointermove", (event) => {
    if (draggingWheel) pickWheelColor(event);
  });
  wheelCanvas.addEventListener("pointerup", () => { draggingWheel = false; });
  wheelCanvas.addEventListener("pointercancel", () => { draggingWheel = false; });
}

let extractedColors = ["#173A73", "#416FAE", "#6B8FB5", "#E7C95B", "#F2E8C8"];

function updateColorStudio() {
  if (colorMode === "custom") {
    applyColorOutput([...customColors], harmonyInfo.custom);
    return;
  }
  if (colorMode === "extract") {
    applyColorOutput([...extractedColors], harmonyInfo.extract);
    return;
  }
  const hex = normalizeHex(baseColor.value) || "#345B68";
  baseColor.value = hex.toLowerCase();
  hexInput.value = hex.replace("#", "");
  colorPreview.style.background = hex;
  drawColorWheel(hex, currentHarmony);
  applyColorOutput(generatePalette(hex, currentHarmony), harmonyInfo[currentHarmony]);
}

const colorModeSwitch = document.getElementById("colorModeSwitch");
const suggestControls = document.getElementById("suggestControls");
const extractControls = document.getElementById("extractControls");
const customControls = document.getElementById("customControls");
let colorMode = "suggest";
const customDefault = ["#345B68", "#F18A4E", "#E8C457"];
let customColors = [...customDefault];

function setColorMode(mode) {
  colorMode = mode;
  suggestControls.hidden = mode !== "suggest";
  if (extractControls) extractControls.hidden = mode !== "extract";
  customControls.hidden = mode !== "custom";
  colorModeSwitch.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (mode === "custom") renderCustomList();
  updateColorStudio();
}

/* Trích màu từ ảnh */
const extractFileInput = document.getElementById("extractFileInput");
const extractPreviewWrap = document.getElementById("extractPreviewWrap");
const extractPreviewImg = document.getElementById("extractPreviewImg");

function runPaletteExtraction(src, label) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    const palette = extractPaletteFromImage(img, 5);
    if (palette.length) {
      extractedColors = palette;
      extractPreviewImg.src = src;
      extractPreviewWrap.hidden = false;
      updateColorStudio();
      markLearningStep("mau-sac");
      showToast(`Đã trích xuất ${palette.length} màu chủ đạo từ “${label}”.`);
    }
  };
  img.onerror = () => showToast("Không thể đọc ảnh này để trích màu.");
  img.src = src;
}

if (extractFileInput) {
  extractFileInput.addEventListener("change", () => {
    const file = extractFileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => runPaletteExtraction(reader.result, file.name);
    reader.readAsDataURL(file);
  });
}

const extractSamples = document.getElementById("extractSamples");
if (extractSamples) {
  extractSamples.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-extract-src]");
    if (!btn) return;
    runPaletteExtraction(btn.dataset.extractSrc, btn.dataset.extractName);
  });
}

const saveExtractedBtn = document.getElementById("saveExtractedPalette");
if (saveExtractedBtn) {
  saveExtractedBtn.addEventListener("click", () => {
    const palettes = readPalettes();
    const signature = extractedColors.join(",");
    if (palettes.some((p) => p.colors.join(",") === signature)) {
      showToast("Bảng màu này đã có trong bộ sưu tập.");
      return;
    }
    palettes.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      base: extractedColors[0],
      harmony: "extract",
      colors: [...extractedColors],
      createdAt: new Date().toISOString()
    });
    try {
      localStorage.setItem(paletteStorageKey, JSON.stringify(palettes.slice(0, 12)));
      renderSavedPalettes();
      markLearningStep("mau-sac");
      showToast("Đã lưu bảng màu trích từ ảnh vào bộ sưu tập.");
    } catch {
      showToast("Trình duyệt không thể lưu thêm bảng màu.");
    }
  });
}

colorModeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode]");
  if (button && button.dataset.mode !== colorMode) setColorMode(button.dataset.mode);
});

const presets = [
  { name: "Biển đêm", base: "#173A73", harmony: "complementary" },
  { name: "Hoàng hôn", base: "#E2703A", harmony: "analogous" },
  { name: "Rừng sâu", base: "#2F5D46", harmony: "monochrome" },
  { name: "Ngọt ngào", base: "#D96C9F", harmony: "triadic" }
];

const presetList = document.getElementById("presetList");
presetList.innerHTML = presets.map((preset, index) => {
  const colors = generatePalette(preset.base, preset.harmony).slice(0, 3);
  return `
    <button class="preset-chip" type="button" data-preset="${index}" aria-label="Áp dụng gợi ý ${preset.name}">
      <span class="preset-dots">${colors.map((color) => `<i style="background:${color}"></i>`).join("")}</span>
      <span>${preset.name}</span>
    </button>
  `;
}).join("");

presetList.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-preset]");
  if (!chip) return;
  const preset = presets[Number(chip.dataset.preset)];
  baseColor.value = preset.base;
  setHarmony(preset.harmony);
  updateColorStudio();
  showToast(`Đã áp dụng gợi ý “${preset.name}”.`);
});

const customList = document.getElementById("customList");
const customPicker = document.getElementById("customPicker");
const customHex = document.getElementById("customHex");
const customPreview = document.getElementById("customPreview");

function syncCustomDraft() {
  const hex = normalizeHex(customPicker.value) || "#F18A4E";
  customPicker.value = hex.toLowerCase();
  customHex.value = hex.replace("#", "");
  customPreview.style.background = hex;
  return hex;
}

function renderCustomList() {
  customList.innerHTML = customColors.map((color, index) => `
    <div class="custom-row">
      <label class="custom-row-picker" style="--row-color:${color}">
        <input type="color" value="${color.toLowerCase()}" data-edit-color="${index}" aria-label="Đổi màu thứ ${index + 1}">
      </label>
      <span class="custom-row-hex">${color}</span>
      <span class="custom-row-name">Màu ${index + 1}</span>
      <button class="custom-row-remove" type="button" data-remove-color="${index}" aria-label="Xóa màu ${color}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    </div>
  `).join("");
}

customPicker.addEventListener("input", syncCustomDraft);
customHex.addEventListener("input", () => {
  const hex = normalizeHex(customHex.value);
  if (hex) {
    customPicker.value = hex;
    syncCustomDraft();
  }
});
customHex.addEventListener("blur", () => {
  if (!normalizeHex(customHex.value)) {
    showToast("Mã HEX cần gồm 6 ký tự từ 0–9 và A–F.");
    syncCustomDraft();
  }
});

document.getElementById("addCustomColor").addEventListener("click", () => {
  if (customColors.length >= 6) {
    showToast("Bảng màu đã đủ 6 màu. Hãy xóa bớt trước khi thêm.");
    return;
  }
  const hex = syncCustomDraft();
  if (customColors.includes(hex)) {
    showToast("Màu này đã có trong bảng.");
    return;
  }
  customColors.push(hex);
  renderCustomList();
  updateColorStudio();
  showToast(`Đã thêm ${hex} vào bảng màu.`);
});

customList.addEventListener("input", (event) => {
  const input = event.target.closest("[data-edit-color]");
  if (!input) return;
  const hex = normalizeHex(input.value);
  if (!hex) return;
  customColors[Number(input.dataset.editColor)] = hex;
  const row = input.closest(".custom-row");
  row.querySelector(".custom-row-picker").style.setProperty("--row-color", hex);
  row.querySelector(".custom-row-hex").textContent = hex;
  updateColorStudio();
});

customList.addEventListener("click", (event) => {
  const remove = event.target.closest("[data-remove-color]");
  if (!remove) return;
  if (customColors.length <= 2) {
    showToast("Bảng màu cần ít nhất 2 màu.");
    return;
  }
  customColors.splice(Number(remove.dataset.removeColor), 1);
  renderCustomList();
  updateColorStudio();
});

document.getElementById("randomCustom").addEventListener("click", () => {
  const hue = Math.floor(Math.random() * 360);
  customColors = Array.from({ length: 4 }, (_, index) => hslToRgb(
    (hue + index * 90 + Math.random() * 26 - 13 + 360) % 360,
    45 + Math.random() * 35,
    32 + Math.random() * 36
  ));
  renderCustomList();
  updateColorStudio();
  showToast("Đã tạo một bảng màu ngẫu nhiên.");
});

document.getElementById("resetCustom").addEventListener("click", () => {
  customColors = [...customDefault];
  renderCustomList();
  updateColorStudio();
  showToast("Đã trở về bảng màu mặc định.");
});

function setHarmony(harmony) {
  currentHarmony = harmony;
  harmonyList.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.harmony === harmony;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

baseColor.addEventListener("input", updateColorStudio);
hexInput.addEventListener("input", () => {
  const hex = normalizeHex(hexInput.value);
  if (hex) {
    baseColor.value = hex;
    updateColorStudio();
  }
});
hexInput.addEventListener("blur", () => {
  if (!normalizeHex(hexInput.value)) {
    showToast("Mã HEX cần gồm 6 ký tự từ 0–9 và A–F.");
    updateColorStudio();
  }
});
harmonyList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-harmony]");
  if (!button) return;
  setHarmony(button.dataset.harmony);
  updateColorStudio();
});
document.getElementById("randomColor").addEventListener("click", () => {
  const h = Math.floor(Math.random() * 360);
  const s = 45 + Math.floor(Math.random() * 40);
  const l = 30 + Math.floor(Math.random() * 40);
  baseColor.value = hslToRgb(h, s, l);
  updateColorStudio();
});
swatchGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy-color]");
  if (button) copyText(button.dataset.copyColor);
});
document.getElementById("copyPalette").addEventListener("click", () => {
  copyText(currentColors.join(", "));
  markLearningStep("mau-sac");
});

const paletteStorageKey = "artcanvas.palettes.v1";

function readPalettes() {
  try {
    const value = JSON.parse(localStorage.getItem(paletteStorageKey) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((palette) => palette && normalizeHex(palette.base) && harmonyInfo[palette.harmony] && Array.isArray(palette.colors)).map((palette) => ({
      ...palette,
      id: escapeHtml(palette.id || ""),
      base: normalizeHex(palette.base),
      colors: palette.colors.slice(0, 6).map((color) => normalizeHex(color) || "#FFFFFF")
    }));
  } catch {
    return [];
  }
}

function renderSavedPalettes() {
  const palettes = readPalettes();
  const wrap = document.getElementById("savedPalettesWrap");
  wrap.hidden = palettes.length === 0;
  document.getElementById("savedPalettes").innerHTML = palettes.map((palette) => `
    <button class="saved-palette" type="button" data-load-palette="${escapeHtml(palette.id)}" style="grid-template-columns:repeat(${palette.colors.length},1fr)" aria-label="Mở bảng màu ${palette.colors.join(", ")}">
      ${palette.colors.map((color) => `<span style="background:${color}"></span>`).join("")}
    </button>
  `).join("");
}

document.getElementById("savePalette").addEventListener("click", () => {
  const palettes = readPalettes();
  const duplicate = palettes.some((palette) => palette.base === baseColor.value.toUpperCase() && palette.harmony === currentHarmony);
  if (duplicate) {
    showToast("Bảng màu này đã có trong bộ sưu tập.");
    return;
  }
  palettes.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    base: baseColor.value.toUpperCase(),
    harmony: currentHarmony,
    colors: [...currentColors],
    createdAt: new Date().toISOString()
  });
  try {
    localStorage.setItem(paletteStorageKey, JSON.stringify(palettes.slice(0, 12)));
    renderSavedPalettes();
    markLearningStep("mau-sac");
    showToast("Đã lưu bảng màu vào bộ sưu tập.");
  } catch {
    showToast("Trình duyệt không thể lưu thêm bảng màu.");
  }
});

document.getElementById("saveCustomPalette").addEventListener("click", () => {
  const palettes = readPalettes();
  const signature = customColors.join(",");
  if (palettes.some((palette) => palette.colors.join(",") === signature)) {
    showToast("Bảng màu này đã có trong bộ sưu tập.");
    return;
  }
  palettes.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    base: customColors[0],
    harmony: "custom",
    colors: [...customColors],
    createdAt: new Date().toISOString()
  });
  try {
    localStorage.setItem(paletteStorageKey, JSON.stringify(palettes.slice(0, 12)));
    renderSavedPalettes();
    markLearningStep("mau-sac");
    showToast("Đã lưu bảng màu tự phối vào bộ sưu tập.");
  } catch {
    showToast("Trình duyệt không thể lưu thêm bảng màu.");
  }
});

document.getElementById("savedPalettes").addEventListener("click", (event) => {
  const button = event.target.closest("[data-load-palette]");
  if (!button) return;
  const palette = readPalettes().find((item) => item.id === button.dataset.loadPalette);
  if (!palette) return;
  if (palette.harmony === "custom") {
    customColors = palette.colors.length >= 2 ? [...palette.colors] : [...customDefault];
    setColorMode("custom");
  } else if (palette.harmony === "extract") {
    extractedColors = palette.colors.length >= 2 ? [...palette.colors] : extractedColors;
    setColorMode("extract");
  } else {
    baseColor.value = palette.base;
    setHarmony(palette.harmony);
    setColorMode("suggest");
  }
  showToast("Đã mở bảng màu đã lưu.");
});

document.getElementById("clearPalettes").addEventListener("click", () => {
  if (!window.confirm("Xóa tất cả bảng màu đã lưu trên trình duyệt này?")) return;
  localStorage.removeItem(paletteStorageKey);
  renderSavedPalettes();
  showToast("Đã xóa các bảng màu đã lưu.");
});


const studioPaletteKey = "artcanvas.studioPalette.v1";

document.getElementById("applyPaletteToStudio").addEventListener("click", () => {
  const colors = currentColors.slice(0, 6).map((color) => normalizeHex(String(color))).filter(Boolean);
  if (!colors.length) return;
  try {
    localStorage.setItem(studioPaletteKey, JSON.stringify(colors));
  } catch {
    showToast("Trình duyệt không thể lưu bảng màu.");
    return;
  }
  flash("Đã đưa bảng màu vào Studio. Chọn ô màu trên thanh bảng màu để đổi cọ.");
  location.href = window.artPageHref ? window.artPageHref("studio.html") : "studio.html";
});


const pendingColor = localStorage.getItem(pendingColorKey);
if (pendingColor) {
  baseColor.value = pendingColor;
  setHarmony("complementary");
  setColorMode("suggest");
  localStorage.removeItem(pendingColorKey);
}
/* Phòng thí nghiệm Ánh sáng & Khối cầu 3D */
const lightingCanvas = document.getElementById("lightingCanvas");
const lctx = lightingCanvas ? lightingCanvas.getContext("2d") : null;
const lightAngleInput = document.getElementById("lightAngle");
const lightContrastInput = document.getElementById("lightContrast");
const lightLabelsToggle = document.getElementById("lightLabelsToggle");

function renderLightingLab() {
  if (!lightingCanvas || !lctx) return;
  const w = lightingCanvas.width;
  const h = lightingCanvas.height;
  const deg = Number(lightAngleInput.value);
  const contrast = Number(lightContrastInput.value) / 100;
  const showLabels = lightLabelsToggle.checked;
  document.getElementById("lightAngleValue").textContent = `${deg}°`;
  document.getElementById("lightContrastValue").textContent = `${Math.round(contrast * 100)}%`;

  const rad = (deg * Math.PI) / 180;
  const lx = Math.cos(rad);
  const ly = Math.sin(rad);

  // Studio backdrop & table
  const bg = lctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#1c2032");
  bg.addColorStop(0.66, "#282e46");
  bg.addColorStop(0.665, "#3a3630");
  bg.addColorStop(1, "#272320");
  lctx.fillStyle = bg;
  lctx.fillRect(0, 0, w, h);

  const cx = w * 0.5;
  const cy = h * 0.54;
  const r = 108;

  // Light source indicator
  const sunX = cx + lx * 188;
  const sunY = Math.min(cy + 40, Math.max(38, cy + ly * 165));
  const glow = lctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 68);
  glow.addColorStop(0, "rgba(255, 224, 150, 0.95)");
  glow.addColorStop(0.35, "rgba(255, 200, 110, 0.25)");
  glow.addColorStop(1, "rgba(255, 200, 110, 0)");
  lctx.fillStyle = glow;
  lctx.beginPath();
  lctx.arc(sunX, sunY, 68, 0, Math.PI * 2);
  lctx.fill();

  lctx.fillStyle = "#ffe89e";
  lctx.beginPath();
  lctx.arc(sunX, sunY, 10, 0, Math.PI * 2);
  lctx.fill();

  // Cast shadow opposite light
  const shadowOffsetX = -lx * 78;
  const shadowStretch = 1 + Math.abs(lx) * 0.45;
  const shadowY = cy + r - 4;
  lctx.save();
  const shGrad = lctx.createRadialGradient(cx + shadowOffsetX * 0.35, shadowY, 12, cx + shadowOffsetX, shadowY, r * shadowStretch);
  shGrad.addColorStop(0, `rgba(10, 10, 14, ${0.72 * contrast})`);
  shGrad.addColorStop(0.65, `rgba(10, 10, 14, ${0.36 * contrast})`);
  shGrad.addColorStop(1, "rgba(10, 10, 14, 0)");
  lctx.fillStyle = shGrad;
  lctx.beginPath();
  lctx.ellipse(cx + shadowOffsetX * 0.72, shadowY + 6, r * shadowStretch, 28, 0, 0, Math.PI * 2);
  lctx.fill();
  lctx.restore();

  // Sphere shading
  const hx = cx + lx * r * 0.44;
  const hy = cy + ly * r * 0.44;
  const sphereGrad = lctx.createRadialGradient(hx, hy, r * 0.06, cx, cy, r * 1.12);
  const darkLum = Math.round(36 - contrast * 22);
  sphereGrad.addColorStop(0, "#fff8ec");
  sphereGrad.addColorStop(0.24, "#e6c39c");
  sphereGrad.addColorStop(0.56, "#9c7c63");
  sphereGrad.addColorStop(0.84, `rgb(${darkLum}, ${darkLum + 4}, ${darkLum + 14})`);
  sphereGrad.addColorStop(1, `rgb(${darkLum + 26}, ${darkLum + 28}, ${darkLum + 38})`);

  lctx.save();
  lctx.beginPath();
  lctx.arc(cx, cy, r, 0, Math.PI * 2);
  lctx.fillStyle = sphereGrad;
  lctx.fill();

  // Subtle reflected light rim near table
  lctx.clip();
  const bounce = lctx.createRadialGradient(cx - lx * r * 0.4, cy + r * 0.92, 6, cx - lx * r * 0.3, cy + r * 0.75, r * 0.75);
  bounce.addColorStop(0, "rgba(244, 214, 175, 0.28)");
  bounce.addColorStop(1, "rgba(244, 214, 175, 0)");
  lctx.fillStyle = bounce;
  lctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  lctx.restore();

  if (showLabels) {
    const drawCallout = (px, py, tx, ty, text) => {
      lctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
      lctx.lineWidth = 1.4;
      lctx.beginPath();
      lctx.moveTo(px, py);
      lctx.lineTo(tx, ty);
      lctx.stroke();

      lctx.fillStyle = "#f18a4e";
      lctx.beginPath();
      lctx.arc(px, py, 4, 0, Math.PI * 2);
      lctx.fill();

      lctx.font = "600 12px 'Be Vietnam Pro', sans-serif";
      const padX = 9;
      const textW = lctx.measureText(text).width;
      const bx = tx > cx ? tx + 4 : tx - textW - padX * 2 - 4;
      const by = ty - 12;
      lctx.fillStyle = "rgba(23, 26, 41, 0.88)";
      lctx.beginPath();
      lctx.roundRect(bx, by, textW + padX * 2, 24, 999);
      lctx.fill();
      lctx.fillStyle = "#fffdf8";
      lctx.fillText(text, bx + padX, by + 16);
    };

    drawCallout(hx, hy, hx + (lx >= 0 ? 52 : -52), Math.max(30, hy - 34), "1. Điểm sáng mạnh");
    drawCallout(cx + lx * 8, cy + ly * 8 - 10, cx + (lx >= 0 ? -95 : 95), cy - 58, "2. Trung gian");
    drawCallout(cx - lx * r * 0.45, cy - ly * r * 0.35, cx + (lx >= 0 ? -115 : 115), cy + 16, "3. Tối lõi");
    drawCallout(cx - lx * r * 0.65, cy + r * 0.58, cx + (lx >= 0 ? -118 : 118), cy + 78, "4. Phản quang");
    drawCallout(cx + shadowOffsetX * 0.85, shadowY + 6, cx + (shadowOffsetX >= 0 ? 112 : -112), shadowY + 34, "5. Bóng đổ");
  }
}

if (lightingCanvas) {
  lightAngleInput.addEventListener("input", renderLightingLab);
  lightContrastInput.addEventListener("input", renderLightingLab);
  lightLabelsToggle.addEventListener("change", renderLightingLab);
  document.querySelectorAll("[data-light-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [a, c] = btn.dataset.lightPreset.split(",");
      lightAngleInput.value = a;
      lightContrastInput.value = c;
      renderLightingLab();
    });
  });
  renderLightingLab();
}

renderFlashcard();
renderQuiz();
updateColorStudio();
renderSavedPalettes();
syncCustomDraft();
renderCustomList();
