/* Học tập: flashcard, quiz, xưởng phối màu */

const flashcards = [
  {
    term: "Phối màu",
    definition: "Cách kết hợp các màu sao cho hài hòa, tạo cảm xúc và làm nổi bật chủ thể.",
    img: "assets/artworks/water-lilies.jpg", focus: "50% 50%", credit: "Claude Monet · Hoa súng, 1906",
  },
  {
    term: "Điểm nhấn",
    definition: "Vị trí hoặc chi tiết thu hút ánh nhìn đầu tiên nhờ độ tương phản, màu sắc hoặc vị trí đặc biệt.",
    img: "assets/artworks/pearl-earring.jpg", focus: "50% 35%", credit: "Johannes Vermeer · Thiếu nữ đeo ngọc trai, 1665",
  },
  {
    term: "Tỉ lệ vàng",
    definition: "Cách chia không gian theo tỷ lệ gần 1:1,618 để tạo sự cân bằng và dễ chịu cho mắt.",
    img: "assets/artworks/nautilus.jpg", focus: "35% 50%", credit: "Ốc anh vũ · mặt cắt xoắn ốc vàng",
  },
  {
    term: "Phối cảnh",
    definition: "Kỹ thuật thể hiện độ sâu và khoảng cách, giúp vật thể xa dần nhỏ hơn và các đường dẫn về điểm biến mất.",
    img: "assets/artworks/hobbema.jpg", focus: "50% 60%", credit: "Meindert Hobbema · Đại lộ Middelharnis, 1689",
  },
  {
    term: "Màu bổ sung",
    definition: "Hai màu đối diện nhau trên vòng màu, thường tạo độ tương phản cao khi đặt cạnh nhau.",
    img: "assets/artworks/night-cafe.jpg", focus: "50% 55%", credit: "Vincent van Gogh · Quán cà phê đêm, 1888",
  },
  {
    term: "Sáng tối",
    definition: "Quan hệ giữa vùng sáng và vùng tối giúp vật thể nổi khối, có chiều sâu và hướng ánh sáng rõ ràng.",
    img: "assets/artworks/caravaggio.jpg", focus: "50% 45%", credit: "Caravaggio · Tiếng gọi Thánh Matthêu, 1600",
  },
  {
    term: "Quy tắc một phần ba",
    definition: "Chia khung hình thành lưới 3×3 và đặt chủ thể ở giao điểm các đường để bố cục tự nhiên, giàu sức sống hơn.",
    img: "assets/artworks/great-wave.jpg", focus: "50% 45%", credit: "Katsushika Hokusai · Sóng lớn Kanagawa, 1831",
  },
  {
    term: "Chất cảm",
    definition: "Cảm giác bề mặt của vật thể được gợi ra bằng nét vẽ: thô ráp, mềm mại, bóng hay lì — dù tranh chỉ có hai chiều.",
    img: "assets/artworks/starry-night.jpg", focus: "40% 35%", credit: "Vincent van Gogh · Đêm sao, 1889",
  }
];


const quizQuestions = [
  {
    question: "Cặp màu nào tạo cảm giác tương phản mạnh nhất?",
    options: ["Xanh lá và vàng", "Đỏ và xanh ngọc", "Hồng nhạt và đỏ nhạt"],
    correct: 1,
    feedback: "Đỏ và xanh ngọc nằm gần đối diện trên vòng màu nên tạo điểm nhấn rõ ràng."
  },
  {
    question: "Điều nào giúp một bố cục cảm thấy cân bằng?",
    options: ["Tất cả vật thể có kích thước bằng nhau", "Phân bổ trọng lượng thị giác hợp lý", "Đặt mọi thứ chính giữa"],
    correct: 1,
    feedback: "Cân bằng thị giác phụ thuộc vào màu sắc, kích thước, vị trí và độ tương phản."
  },
  {
    question: "Điểm nhấn trong tác phẩm thường được dùng để làm gì?",
    options: ["Làm mờ hồn cảnh", "Thu hút ánh nhìn vào chi tiết quan trọng", "Xóa bỏ chủ thể"],
    correct: 1,
    feedback: "Điểm nhấn tạo lộ trình nhìn và nhấn mạnh ý tưởng chính của tác phẩm."
  }
];


const flashcard = document.getElementById("flashcard");
const flashCounter = document.getElementById("flashCounter");
const flashTerm = document.getElementById("flashTerm");
const flashDefinition = document.getElementById("flashDefinition");
const flashArt = document.getElementById("flashArt");
const flashDots = document.getElementById("flashDots");
let flashIndex = 0;

function renderFlashcard() {
  const item = flashcards[flashIndex];
  flashcard.classList.remove("flipped");
  flashcard.setAttribute("aria-pressed", "false");
  flashCounter.textContent = `${String(flashIndex + 1).padStart(2, "0")} / ${String(flashcards.length).padStart(2, "0")}`;
  flashTerm.textContent = item.term;
  flashDefinition.textContent = item.definition;
  flashArt.innerHTML = `<img src="${item.img}" alt="" style="object-position:${item.focus || "50% 50%"}"><span class="flash-credit">${item.credit}</span>`;
  flashDots.innerHTML = flashcards.map((_, index) => `<span class="${index === flashIndex ? "active" : ""}"></span>`).join("");
}

flashcard.addEventListener("click", () => {
  const flipped = flashcard.classList.toggle("flipped");
  flashcard.setAttribute("aria-pressed", String(flipped));
});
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
  quizContent.innerHTML = `
    <div class="quiz-question">
      <small>CÂU ${quizIndex + 1} / ${quizQuestions.length}</small>
      <h3>${question.question}</h3>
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
    description: "Ba màu cách đều trên vòng màu tạo bảng màu giàu năng lượng nhưng vẫn cân bằng.",
    names: ["Màu chính", "Nhịp 120°", "Nhịp 240°", "Gần màu", "Nền nhẹ"]
  },
  monochrome: {
    label: "ĐƠN SẮC",
    title: "Tinh tế.<br>Sâu lắng.",
    description: "Nhiều sắc độ của cùng một màu tạo chiều sâu, sự thanh lịch và tập trung.",
    names: ["Sáng nhất", "Sáng", "Màu chính", "Trung bình", "Đậm"]
  },
  custom: {
    label: "TỰ PHỐI",
    title: "Màu của<br>riêng bạn.",
    description: "Bảng màu do bạn tự chọn từng màu — không theo quy tắc nào ngoài cảm xúc của bạn.",
    names: ["Màu 1", "Màu 2", "Màu 3", "Màu 4", "Màu 5", "Màu 6"]
  }
};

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

  swatchGrid.style.gridTemplateColumns = `repeat(${colors.length}, minmax(0, 1fr))`;
  swatchGrid.innerHTML = colors.map((color, index) => `
    <button class="swatch" type="button" data-copy-color="${color}" style="background:${color};--swatch-text:${contrastText(color)}" aria-label="Sao chép màu ${color}">
      <span class="swatch-copy"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></svg></span>
      <span class="swatch-code">${color}</span>
      <span class="swatch-name">${info.names[index] || `Màu ${index + 1}`}</span>
    </button>
  `).join("");
}

function updateColorStudio() {
  if (colorMode === "custom") {
    applyColorOutput([...customColors], harmonyInfo.custom);
    return;
  }
  const hex = normalizeHex(baseColor.value) || "#345B68";
  baseColor.value = hex.toLowerCase();
  hexInput.value = hex.replace("#", "");
  colorPreview.style.background = hex;
  applyColorOutput(generatePalette(hex, currentHarmony), harmonyInfo[currentHarmony]);
}

const colorModeSwitch = document.getElementById("colorModeSwitch");
const suggestControls = document.getElementById("suggestControls");
const customControls = document.getElementById("customControls");
let colorMode = "suggest";
const customDefault = ["#345B68", "#F18A4E", "#E8C457"];
let customColors = [...customDefault];

function setColorMode(mode) {
  colorMode = mode;
  suggestControls.hidden = mode !== "suggest";
  customControls.hidden = mode !== "custom";
  colorModeSwitch.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (mode === "custom") renderCustomList();
  updateColorStudio();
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
  location.href = "studio.html";
});


const pendingColor = localStorage.getItem(pendingColorKey);
if (pendingColor) {
  baseColor.value = pendingColor;
  setHarmony("complementary");
  setColorMode("suggest");
  localStorage.removeItem(pendingColorKey);
}
renderFlashcard();
renderQuiz();
updateColorStudio();
renderSavedPalettes();
syncCustomDraft();
renderCustomList();
