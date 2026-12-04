const artworks = [
  {
    id: "starry-night",
    title: "Đêm sao",
    originalTitle: "The Starry Night",
    artist: "Vincent van Gogh",
    year: "1889",
    movement: "Hậu ấn tượng",
    filter: "impressionism",
    image: "assets/artworks/starry-night.jpg",
    palette: ["#173A73", "#416FAE", "#E7C95B", "#F2E8C8"],
    description: "Van Gogh biến bầu trời đêm thành một không gian chuyển động với những nét xoáy, ngôi sao rực rỡ và ngôi làng yên bình. Bảng màu xanh lam và vàng tạo nên sự đối lập vừa mạnh mẽ vừa đầy mơ mộng.",
    observation: "Hãy nhìn theo hướng của các nét vẽ xoáy. Bạn có thấy chúng dẫn mắt từ ngôi sao lớn xuống ngôi làng không?",
    source: "https://commons.wikimedia.org/wiki/File:Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
  },
  {
    id: "great-wave",
    title: "Sóng vỗ Kanagawa",
    originalTitle: "The Great Wave off Kanagawa",
    artist: "Katsushika Hokusai",
    year: "khoảng 1831",
    movement: "Ukiyo-e",
    filter: "ukiyo",
    image: "assets/artworks/great-wave.jpg",
    palette: ["#163F65", "#2E7894", "#76B4C0", "#E8DDC4"],
    description: "Tác phẩm woodblock Nhật Bản nổi bật với đường cong mạnh mẽ của sóng lớn, những chiếc thuyền nhỏ và núi Phú Sĩ xa xa. Sự tương phản giữa màu xanh đậm, xanh nhạt và nền giấy màu be tạo nên nhịp điệu rất rõ.",
    observation: "So sánh kích thước con người, thuyền và sóng. Yếu tố nào khiến bạn cảm nhận được sức mạnh của thiên nhiên?",
    source: "https://commons.wikimedia.org/wiki/File:Great_Wave_off_Kanagawa2.jpg"
  },
  {
    id: "mona-lisa",
    title: "Mona Lisa",
    originalTitle: "Mona Lisa",
    artist: "Leonardo da Vinci",
    year: "khoảng 1503–1519",
    movement: "Phục hưng",
    filter: "classic",
    image: "assets/artworks/mona-lisa.jpg",
    palette: ["#3B4634", "#788066", "#B49A6C", "#D5C29D"],
    description: "Chân dung nổi tiếng của Leonardo sử dụng sfumato — kỹ thuật xếp lớp màu mỏng để tạo chuyển tiếp mềm mại. Ánh sáng dịu, nụ cười khó định và khung cảnh phía sau cùng tạo nên một cảm giác bí ẩn.",
    observation: "Nhìn vào hai mắt và khóe miệng. Bạn có nhận ra vẻ mặt thay đổi khi nhìn từ xa và khi nhìn gần không?",
    source: "https://commons.wikimedia.org/wiki/File:Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg"
  },
  {
    id: "pearl-earring",
    title: "Cô gái đeo khuyên tai ngọc trai",
    originalTitle: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    year: "1665",
    movement: "Vàng son Hà Lan",
    filter: "classic",
    image: "assets/artworks/pearl-earring.jpg",
    palette: ["#222A30", "#E3C06B", "#4C7EA9", "#B8A68C"],
    description: "Vermeer dùng nền tối để làm nổi bật khuôn mặt, khăn xanh vàng và viên ngọc trai sáng. Ánh sáng tự nhiên rơi vào từ bên trái, tạo điểm nhấn vào đôi mắt và viên ngọc trai.",
    observation: "Tìm nguồn sáng trong tranh. Viên ngọc trai, đôi mắt hay khăn là chi tiết thu hút bạn đầu tiên?",
    source: "https://commons.wikimedia.org/wiki/File:1665_Girl_with_a_Pearl_Earring.jpg"
  },
  {
    id: "water-lilies",
    title: "Sen",
    originalTitle: "Water Lilies",
    artist: "Claude Monet",
    year: "1906",
    movement: "Ấn tượng",
    filter: "impressionism",
    image: "assets/artworks/water-lilies.jpg",
    palette: ["#426B98", "#75957C", "#A6B99A", "#E7B1B3"],
    description: "Monet quan sát mặt hồ và ánh sáng thay đổi qua nhiều thời điểm. Những nét vẽ ngắn, màu xanh, xanh lá và hồng hòa vào nhau tạo cảm giác phản chiếu, chuyển động và không khí trong lành.",
    observation: "Không tìm đường viền rõ nét. Hãy nhìn xem các mảng màu nhỏ tạo thành bề mặt nước như thế nào.",
    source: "https://commons.wikimedia.org/wiki/File:Claude_Monet_-_Seerosen.jpg"
  }
];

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

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scrollTweens = new Map();

function tweenScroll(key, from, to, apply, duration = 600) {
  const token = (scrollTweens.get(key) || 0) + 1;
  scrollTweens.set(key, token);
  if (prefersReducedMotion || Math.abs(to - from) < 2) {
    apply(to);
    return;
  }
  const start = performance.now();
  const step = () => {
    if (scrollTweens.get(key) !== token) return;
    const t = Math.min(1, (performance.now() - start) / duration);
    apply(from + (to - from) * (1 - Math.pow(1 - t, 3)));
    if (t < 1) setTimeout(step, 16);
  };
  setTimeout(step, 16);
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 84);
  tweenScroll(window, window.scrollY, top, (value) => window.scrollTo(0, value));
}

const museumGrid = document.getElementById("museumGrid");
const museumFilters = document.getElementById("museumFilters");
const museumCount = document.getElementById("museumCount");
const artDialog = document.getElementById("artDialog");
let activeArtwork = null;

function renderMuseum(filter = "all") {
  const filtered = artworks.filter((artwork) => filter === "all" || artwork.filter === filter);
  museumCount.textContent = `${filtered.length} tác phẩm`;

  museumGrid.innerHTML = filtered.map((artwork, index) => `
    <button class="art-card ${filter === "all" && index === 0 ? "featured" : ""}" type="button" data-artwork="${artwork.id}" aria-label="Xem tác phẩm ${artwork.title}">
      <div class="art-card-media">
        <img src="${artwork.image}" alt="${artwork.originalTitle} của ${artwork.artist}" loading="lazy">
        <span class="art-tag">${artwork.movement}</span>
        <span class="art-card-arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
      </div>
      <div class="art-card-info">
        <span>${artwork.artist} · ${artwork.year}</span>
        <div class="art-card-title-row"><h3>${artwork.title}</h3><span>0${artworks.indexOf(artwork) + 1}</span></div>
      </div>
    </button>
  `).join("");
}

museumGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-artwork]");
  if (!card) return;
  activeArtwork = artworks.find((artwork) => artwork.id === card.dataset.artwork);
  openArtwork(activeArtwork);
});

museumFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  museumFilters.querySelectorAll("button").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderMuseum(button.dataset.filter);
});

function openArtwork(artwork) {
  document.getElementById("dialogImage").src = artwork.image;
  document.getElementById("dialogImage").alt = `${artwork.originalTitle} của ${artwork.artist}`;
  document.getElementById("dialogMovement").textContent = artwork.movement;
  document.getElementById("artDialogTitle").textContent = artwork.title;
  document.getElementById("dialogArtist").textContent = `${artwork.artist} · ${artwork.year}`;
  document.getElementById("dialogDescription").textContent = artwork.description;
  document.getElementById("dialogObservation").textContent = artwork.observation;
  document.getElementById("artSource").href = artwork.source;
  document.getElementById("dialogPalette").innerHTML = artwork.palette.map((color) => `
    <button class="dialog-color" type="button" data-copy-color="${color}" style="background:${color};--dialog-color-text:${contrastText(color)}" aria-label="Sao chép màu ${color}">${color.toUpperCase()}</button>
  `).join("");
  artDialog.showModal();
  markLearningStep("bao-tang");
}

document.getElementById("closeArtDialog").addEventListener("click", () => artDialog.close());
artDialog.addEventListener("click", (event) => {
  if (event.target === artDialog) artDialog.close();
});
document.getElementById("dialogPalette").addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy-color]");
  if (button) copyText(button.dataset.copyColor);
});
document.getElementById("useArtworkPalette").addEventListener("click", () => {
  if (!activeArtwork) return;
  baseColor.value = activeArtwork.palette[0];
  setHarmony("complementary");
  setColorMode("suggest");
  artDialog.close();
  scrollToSection("mau-sac");
  showToast("Đã đưa bảng màu của tác phẩm vào xưởng phối màu.");
});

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

const genres = [
  {
    id: "chan-dung",
    name: "Chân dung",
    en: "Portrait",
    group: "Con người",
    tagline: "Vẽ một khuôn mặt là kể một cuộc đời.",
    keywords: "chân dung portrait khuôn mặt người rembrandt",
    icon: '<circle cx="12" cy="9" r="4"/><path d="M5 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5"/>',
    theory: [
      "Tỷ lệ khuôn mặt: mắt nằm khoảng giữa chiều cao đầu; khoảng cách hai mắt xấp xỉ một con mắt.",
      "Ánh sáng quyết định cảm xúc: sáng một bên (Rembrandt) tạo chiều sâu kịch tính, sáng đều tạo vẻ dịu dàng.",
      "Bắt đầu bằng khối lớn — hộp sọ, hàm, cổ — trước khi vẽ mắt mũi miệng.",
      "Ánh mắt và hướng nhìn dẫn câu chuyện: nhìn thẳng gây đối thoại, nhìn xa gợi suy tư."
    ],
    examples: [
      {
        title: "Ánh sáng Rembrandt",
        note: "Tự họa 1659: nền tối, sáng xiên để lại tam giác sáng trên má tối.",
        img: "assets/artworks/rembrandt.jpg", focus: "50% 30%", credit: "Rembrandt · Tự họa, 1659",
      },
      {
        title: "Sfumato Phục hưng",
        note: "Mona Lisa: chuyển sắc mềm như khói, bố cục tam giác cân bằng.",
        img: "assets/artworks/mona-lisa.jpg", focus: "50% 30%", credit: "Leonardo da Vinci · Mona Lisa, 1503",
      }
    ],
    palette: ["#241d18", "#c98d5a", "#e8b87e", "#4659e8", "#ffe2cf"],
    tools: "Bút vẽ nét nhỏ cho mắt và môi, dạ quang cho má hồng, đổ màu cho mảng nền.",
    brush: "#c98d5a"
  },
  {
    id: "phong-canh",
    name: "Phong cảnh",
    en: "Landscape",
    group: "Thiên nhiên",
    tagline: "Ba lớp không gian làm nên một chân trời.",
    keywords: "phong cảnh landscape núi biển trời hoàng hôn thiên nhiên",
    icon: '<path d="M3 18 9 8l4 6 3-4 5 8H3Z"/><circle cx="17" cy="6" r="2.5"/>',
    theory: [
      "Ba lớp: tiền cảnh đậm và rõ nét, trung cảnh vừa phải, hậu cảnh nhạt và mờ — không khí làm màu xa nhạt dần.",
      "Đường chân trời đặt ở 1/3 trên hoặc dưới, tránh chia đôi khung hình.",
      "Một nguồn sáng duy nhất: bóng đổ và mặt sáng của mọi vật phải cùng hướng.",
      "Đường dẫn (con sông, lối mòn, hàng cây) kéo mắt người xem đi vào chiều sâu."
    ],
    examples: [
      {
        title: "Ba lớp không gian",
        note: "Tiền cảnh đậm, sương mù làm hậu cảnh nhạt dần — không khí vẽ chiều sâu.",
        img: "assets/artworks/wanderer.jpg", focus: "50% 35%", credit: "C. D. Friedrich · Lữ khách trên biển sương, 1818",
      },
      {
        title: "Ấn tượng, mặt trời mọc",
        note: "Màu ấm trên trời, lạnh dưới nước; nét cọ rời bắt ánh sáng đang đổi.",
        img: "assets/artworks/sunrise.jpg", focus: "50% 45%", credit: "Claude Monet · Ấn tượng, mặt trời mọc, 1872",
      }
    ],
    palette: ["#dfe8ff", "#9db4d6", "#7ca47d", "#2f5d46", "#e8c457"],
    tools: "Dạ quang cho lớp núi xa, phun sơn cho sương, bút lớn cho tiền cảnh.",
    brush: "#2f5d46"
  },
  {
    id: "tinh-vat",
    name: "Tĩnh vật",
    en: "Still life",
    group: "Đồ vật",
    tagline: "Những đồ vật im lặng biết nói về ánh sáng.",
    keywords: "tĩnh vật still life bình quả hoa đồ vật bàn",
    icon: '<path d="M9 3h6l-1 5c3 1 5 4 5 8a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5c0-4 2-7 5-8L9 3Z"/>',
    theory: [
      "Sắp xếp theo số lẻ (3 hoặc 5 vật) và chênh lệch chiều cao để bố cục tự nhiên.",
      "Các vật nên chồng lấn nhẹ — khoảng trống giữa mọi vật làm bố cục rời rạc.",
      "Bóng đổ là 'mỏ neo': thiếu bóng, đồ vật như trôi lơ lửng khỏi mặt bàn.",
      "Vẽ hình khối cơ bản trước: bình là trụ + cầu, quả là cầu, sách là hộp."
    ],
    examples: [
      {
        title: "Bình hướng dương",
        note: "Van Gogh: vàng trên vàng vẫn tách lớp nhờ sắc độ và nét cọ dày.",
        img: "assets/artworks/sunflowers.jpg", focus: "50% 55%", credit: "Vincent van Gogh · Hoa hướng dương, 1888",
      },
      {
        title: "Giỏ táo của Cézanne",
        note: "Mặt bàn nghiêng có chủ ý; bóng đổ là 'mỏ neo' giữ vật khỏi trôi.",
        img: "assets/artworks/apples.jpg", focus: "50% 50%", credit: "Paul Cézanne · Giỏ táo, 1893",
      }
    ],
    palette: ["#f7f4ed", "#4659e8", "#e2453f", "#f18a4e", "#345b68"],
    tools: "Công cụ elip cho miệng bình và quả, đường thẳng cho mặt bàn, đổ màu cho nền.",
    brush: "#4659e8"
  },
  {
    id: "truu-tuong",
    name: "Trừu tượng",
    en: "Abstract",
    group: "Cảm xúc",
    tagline: "Không vẽ thứ nhìn thấy — vẽ thứ cảm thấy.",
    keywords: "trừu tượng abstract cảm xúc kandinsky rothko hình khối màu",
    icon: '<circle cx="8" cy="8" r="4"/><path d="m14 5 6 10H8"/><rect x="4" y="15" width="7" height="5"/>',
    theory: [
      "Màu là cảm xúc: màu nóng tiến lại gần, màu lạnh lùi xa; màu bão hòa cao 'kêu' to hơn.",
      "Nhịp điệu đến từ lặp lại có biến đổi — hình tròn lớn nhỏ, nét dày mảnh xen kẽ.",
      "Cân bằng bất đối xứng: một mảng lớn bên này được 'đỡ' bằng vài mảng nhỏ bên kia.",
      "Chừa khoảng thở: mảng trống cũng là một hình, quan trọng như hình được vẽ."
    ],
    examples: [
      {
        title: "Composition VIII",
        note: "Kandinsky: tròn, tam giác, đường chéo cùng 'chơi nhạc' — nhịp điệu lặp có biến đổi.",
        img: "assets/artworks/kandinsky.jpg", focus: "50% 45%", credit: "Wassily Kandinsky · Composition VIII, 1923",
      },
      {
        title: "Cánh đồng màu",
        note: "Tinh thần Rothko: lớp màu chồng mờ, ranh giới mềm như đang thở.",
        img: "assets/artworks/gen-colorfield.jpg", focus: "50% 50%", credit: "Minh họa số · trường phái cánh đồng màu",
      }
    ],
    palette: ["#f7f4ed", "#4659e8", "#e2453f", "#e8c457", "#8a2f22"],
    tools: "Elip và chữ nhật cho hình khối, dạ quang cho lớp màu mờ, phun sơn cho chuyển sắc.",
    brush: "#e2453f"
  },
  {
    id: "ba-d",
    name: "3D & Isometric",
    en: "3D / Isometric",
    group: "Hình khối",
    tagline: "Thế giới ba chiều trên mặt giấy hai chiều.",
    keywords: "3d isometric khối lập phương không gian phối cảnh trục",
    icon: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="M12 12 3 7M12 12l9-5M12 12v10"/>',
    theory: [
      "Isometric: ba trục cách nhau 120°, các cạnh song song không hội tụ — không có điểm biến mất.",
      "Một khối lập phương = ba mặt hình thoi; mặt trên sáng nhất, hai bên tối dần theo hướng sáng.",
      "Vẽ lưới tam giác (30° so với phương ngang) làm 'đường ray' cho mọi cạnh.",
      "Đổ bóng nhất quán và chồng khối đúng thứ tự xa–gần để không gian không bị 'lật'."
    ],
    examples: [
      {
        title: "Thành phố thu nhỏ",
        note: "Ghép nhiều khối cùng lưới isometric thành một cảnh nhỏ.",
        img: "assets/artworks/gen-city.jpg", focus: "50% 50%", credit: "Minh họa 3D · ArtCanvas",
      },
      {
        title: "Khối lập phương",
        note: "Ba mặt, ba độ sáng: trên sáng nhất, trái vừa, phải tối.",
        img: "assets/artworks/gen-cube.jpg", focus: "50% 50%", credit: "Minh họa 3D · ArtCanvas",
      }
    ],
    palette: ["#171a29", "#e8c457", "#f18a4e", "#4659e8", "#7ca47d"],
    tools: "Đường thẳng là chủ lực; đổ màu từng mặt; chữ nhật + đường chéo để dựng lưới.",
    brush: "#f18a4e"
  },
  {
    id: "anime",
    name: "Anime & Manga",
    en: "Anime / Manga",
    group: "Con người",
    tagline: "Đôi mắt to chứa cả một bầu trời cảm xúc.",
    keywords: "anime manga chibi truyện tranh nhật bản tốc độ",
    icon: '<circle cx="12" cy="10" r="7"/><path d="M8.5 9.5h.01M15.5 9.5h.01" stroke-width="2.6"/><path d="M9 14q3 2.4 6 0"/>',
    theory: [
      "Tỷ lệ cách điệu: đầu to, mắt chiếm gần nửa khuôn mặt, mũi miệng tối giản — cảm xúc nằm ở mắt.",
      "Bóng đổ cel-shading: ranh giới sáng tối sắc, không chuyển mềm như tả thực.",
      "Tóc vẽ theo cụm lớn như dải ruy-băng, không vẽ từng sợi.",
      "Hiệu ứng truyện: đường tốc độ, khung vỡ, ký hiệu cảm xúc (giọt mồ hôi, gân chữ thập) kể chuyện thay lời."
    ],
    examples: [
      {
        title: "Nhân vật chibi",
        note: "Đầu bằng thân, mắt to hai lớp sáng, má hồng tròn; cel-shading ranh giới sắc.",
        img: "assets/artworks/gen-chibi.jpg", focus: "50% 40%", credit: "Minh họa số · ArtCanvas",
      },
      {
        title: "Khung cảnh bầu trời",
        note: "Nền anime: mây nhiều lớp, sáng rực và bão hòa — cảm xúc nằm ở ánh sáng.",
        img: "assets/artworks/gen-sky.jpg", focus: "50% 45%", credit: "Minh họa số · ArtCanvas",
      }
    ],
    palette: ["#ffe9f2", "#4659e8", "#e2453f", "#ff9eb5", "#1b1e2c"],
    tools: "Bút nét mảnh cho viền, đổ màu cho cel-shading, đường thẳng cho khung tốc độ.",
    brush: "#1b1e2c"
  },
  {
    id: "sieu-thuc",
    name: "Siêu thực",
    en: "Surrealism",
    group: "Cảm xúc",
    tagline: "Logic của giấc mơ, kỹ thuật của sự thật.",
    keywords: "siêu thực surreal dream giấc mơ dali đồng hồ ảo giác",
    icon: '<path d="M4 16c0-6 4-10 8-10s8 4 8 10"/><path d="M8 16c0-3 2-5 4-5s4 2 4 5"/><circle cx="12" cy="18.5" r="1.6"/>',
    theory: [
      "Vẽ vật quen thuộc bằng kỹ thuật tả thực, nhưng đặt chúng vào quan hệ phi lý — cái 'sai' phải thật sắc nét.",
      "Biến dạng mềm: vật cứng chảy như sáp (đồng hồ mềm của Dalí) phá vỡ kỳ vọng vật lý.",
      "Ghép đôi xa lạ: cá + bầu trời, cửa + sa mạc — khoảng cách nghĩa càng lớn, hình ảnh càng ám.",
      "Không gian mơ: phối cảnh sâu bất tận, bóng đổ dài, đường chân trời thấp tạo cảm giác mênh mang."
    ],
    examples: [
      {
        title: "Đồng hồ mềm",
        note: "Thời gian 'chảy' trên cành cây khô giữa sa mạc — vật cứng hóa mềm.",
        img: "assets/artworks/gen-melt.jpg", focus: "50% 55%", credit: "Minh họa số · hướng siêu thực",
      },
      {
        title: "Cánh cửa giữa mây",
        note: "Một cánh cửa đứng giữa trời, bậc thang dẫn vào hư không.",
        img: "assets/artworks/gen-door.jpg", focus: "50% 50%", credit: "Minh họa số · hướng siêu thực",
      }
    ],
    palette: ["#f2d8a7", "#8fb8e8", "#8a4b2f", "#e8c457", "#3a2417"],
    tools: "Bút nhỏ tả chi tiết, dạ quang cho bóng mềm, elip cho mặt đồng hồ.",
    brush: "#8a4b2f"
  },
  {
    id: "ky-hoa",
    name: "Ký họa",
    en: "Sketch",
    group: "Con người",
    tagline: "Bắt lấy dáng điệu trước khi nó kịp biến mất.",
    keywords: "ký họa sketch phác thảo bút sắt dáng người tốc độ",
    icon: '<path d="m4 20 2-6L17 3l4 4L10 18l-6 2Z"/><path d="M14 6l4 4"/>',
    theory: [
      "Đường động (gesture line): một nét cong duy nhất diễn tả toàn bộ hướng chuyển động của dáng người.",
      "Vẽ nhanh 30 giây – 2 phút: ép mắt nhìn tổng thể thay vì sa đà chi tiết.",
      "Nét có nhịp: đậm ở chỗ chịu lực và gấp khúc, mảnh và bay ở chỗ chuyển động.",
      "Gạch chéo (hatching) tạo bóng bằng mật độ nét, không cần tô đều."
    ],
    examples: [
      {
        title: "Dáng người 30 giây",
        note: "Một đường động, vài nét khối — bắt dáng, không bắt chi tiết.",
        img: "assets/artworks/gen-gesture.jpg", focus: "50% 45%", credit: "Ký họa than · minh họa ArtCanvas",
      },
      {
        title: "Góc phố bút sắt",
        note: "Viền mảnh, gạch chéo tạo bóng, chừa trắng cho ánh sáng.",
        img: "assets/artworks/gen-street.jpg", focus: "50% 50%", credit: "Ký họa bút sắt · minh họa ArtCanvas",
      }
    ],
    palette: ["#fffdf8", "#1b1e2c", "#6c6e76", "#c9c4b8", "#345b68"],
    tools: "Bút nét 1–4 px, độ mờ 60–80% cho nét bay; đường thẳng cho kiến trúc.",
    brush: "#1b1e2c"
  },
  {
    id: "dong-ho",
    name: "Tranh Đông Hồ",
    en: "Folk art",
    group: "Truyền thống",
    tagline: "Nét khắc gỗ, màu thiên nhiên, hồn Việt.",
    keywords: "đông hồ dân gian việt nam cá chép trông trăng trống đồng truyền thống",
    icon: '<circle cx="12" cy="12" r="9"/><path d="m12 7 1.6 3.4 3.4.4-2.5 2.4.6 3.6-3.1-1.7-3.1 1.7.6-3.6L7 10.8l3.4-.4Z"/>',
    theory: [
      "In khắc gỗ nhiều bản: mỗi màu một bản khắc, nét đen in sau cùng làm 'xương' cho tranh.",
      "Màu từ thiên nhiên: đen than lá tre, đỏ son, vàng hoa hòe, xanh gỉ đồng, trắng điệp vỏ sò.",
      "Giấy điệp quét vỏ điệp nghiền cho nền ánh trai lấp lánh đặc trưng.",
      "Bố cục ước lệ, đầy đặn, cân xứng; hình mang nghĩa chúc phúc — đủ đầy, sum vầy, no ấm."
    ],
    examples: [
      {
        title: "Đám cưới chuột",
        note: "Đoàn rước ước lệ, đầy đặn — hình mang nghĩa chúc phúc no ấm.",
        img: "assets/artworks/dongho-rat.jpg", focus: "50% 50%", credit: "Tranh Đông Hồ · Đám cưới chuột",
      },
      {
        title: "Cá chép trông trăng",
        note: "Cá cong như vầng trăng khuyết — ước vọng no đủ, hóa rồng.",
        img: "assets/artworks/dongho-carp.jpg", focus: "50% 25%", credit: "Tranh Đông Hồ · Cá chép trông trăng",
      }
    ],
    palette: ["#f6e3d3", "#1b1e2c", "#e2453f", "#e8c457", "#7ca47d"],
    tools: "Bút nét đều cho 'xương' nét khắc, đổ màu phẳng từng bản màu.",
    brush: "#e2453f"
  }
];

const genreGroups = ["Tất cả", "Con người", "Thiên nhiên", "Đồ vật", "Cảm xúc", "Hình khối", "Truyền thống"];
const genreGrid = document.getElementById("genreGrid");
const genreChips = document.getElementById("genreChips");
const genreSearch = document.getElementById("genreSearch");
const genreCount = document.getElementById("genreCount");
const genreEmpty = document.getElementById("genreEmpty");
const genreDialog = document.getElementById("genreDialog");
let genreGroup = "Tất cả";
let activeGenre = null;

function removeDiacritics(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
}

function renderGenreChips() {
  genreChips.innerHTML = genreGroups.map((group) => `
    <button class="${group === genreGroup ? "active" : ""}" type="button" data-genre-group="${group}" aria-pressed="${group === genreGroup}">${group}</button>
  `).join("");
}

function renderGenres() {
  const query = removeDiacritics(genreSearch.value.trim());
  const filtered = genres.filter((genre) => {
    const inGroup = genreGroup === "Tất cả" || genre.group === genreGroup;
    const haystack = removeDiacritics(`${genre.name} ${genre.en} ${genre.keywords} ${genre.tagline}`);
    return inGroup && (!query || haystack.includes(query));
  });
  genreCount.textContent = `${filtered.length} thể loại`;
  genreEmpty.hidden = filtered.length > 0;
  genreGrid.innerHTML = filtered.map((genre, index) => `
    <button class="genre-card" type="button" data-genre="${genre.id}" style="--genre-delay:${index * 60}ms" aria-label="Mở lý thuyết thể loại ${genre.name}">
      <div class="genre-card-media"><img src="${genre.examples[0].img}" alt="Minh họa thể loại ${genre.name}" loading="lazy" style="object-position:${genre.examples[0].focus || "50% 50%"}"><span class="genre-card-group">${genre.group}</span></div>
      <div class="genre-card-info">
        <span class="genre-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${genre.icon}</svg></span>
        <div><h3>${genre.name}</h3><span>${genre.en}</span></div>
        <svg class="genre-card-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </div>
      <p class="genre-card-tagline">${genre.tagline}</p>
    </button>
  `).join("");
}

genreChips.addEventListener("click", (event) => {
  const button = event.target.closest("[data-genre-group]");
  if (!button) return;
  genreGroup = button.dataset.genreGroup;
  renderGenreChips();
  renderGenres();
});
genreSearch.addEventListener("input", renderGenres);
document.getElementById("genreReset").addEventListener("click", () => {
  genreSearch.value = "";
  genreGroup = "Tất cả";
  renderGenreChips();
  renderGenres();
  genreSearch.focus();
});

genreGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-genre]");
  if (!card) return;
  activeGenre = genres.find((genre) => genre.id === card.dataset.genre);
  openGenre(activeGenre);
});

function openGenre(genre) {
  document.getElementById("genreDialogIcon").innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${genre.icon}</svg>`;
  document.getElementById("genreDialogGroup").textContent = `NHÓM ${genre.group.toUpperCase()} · ${genre.en.toUpperCase()}`;
  document.getElementById("genreDialogTitle").textContent = genre.name;
  document.getElementById("genreDialogTagline").textContent = genre.tagline;
  document.getElementById("genreTheory").innerHTML = genre.theory.map((point) => `<li>${point}</li>`).join("");
  document.getElementById("genreTools").textContent = genre.tools;
  document.getElementById("genreExamples").innerHTML = genre.examples.map((example) => `
    <figure class="genre-example">
      <div class="genre-example-art"><img src="${example.img}" alt="${example.title}" style="object-position:${example.focus || "50% 50%"}"></div>
      <figcaption><strong>${example.title}</strong><span>${example.note}</span><em class="genre-example-credit">${example.credit}</em></figcaption>
    </figure>
  `).join("");
  document.getElementById("genrePalette").innerHTML = genre.palette.map((color) => `
    <button class="dialog-color" type="button" data-copy-color="${color}" style="background:${color};--dialog-color-text:${contrastText(color)}" aria-label="Sao chép màu ${color}">${color.toUpperCase()}</button>
  `).join("");
  genreDialog.showModal();
  genreDialog.scrollTop = 0;
}

document.getElementById("closeGenreDialog").addEventListener("click", () => genreDialog.close());
genreDialog.addEventListener("click", (event) => {
  if (event.target === genreDialog) genreDialog.close();
});
document.getElementById("genrePalette").addEventListener("click", (event) => {
  const button = event.target.closest("[data-copy-color]");
  if (button) copyText(button.dataset.copyColor);
});
document.getElementById("genreTryStudio").addEventListener("click", () => {
  if (!activeGenre) return;
  document.getElementById("brushColor").value = activeGenre.brush;
  document.querySelector('[data-tool="brush"]').click();
  genreDialog.close();
  scrollToSection("studio");
  showToast(`Đã chọn màu ${activeGenre.brush.toUpperCase()} cho thể loại ${activeGenre.name}.`);
});

const periods = [
  {
    id: "trung-co",
    years: "500 – 1400",
    name: "Trung cổ",
    en: "Medieval",
    desc: "Nghệ thuật phục vụ tôn giáo: hình ước lệ, nền vàng dát, không gian phẳng. Con người chưa là trung tâm — ánh sáng thần thánh mới là nhân vật chính.",
    traits: ["Nền vàng dát", "Hình ước lệ, phẳng", "Chủ đề tôn giáo"],
    artists: "Các xưởng vẽ vô danh · Cimabue · Giotto (chuyển tiếp)",
    palette: ["#c9a227", "#7a1f1f", "#1f3a6e", "#2b2018"],
    artworkId: null,
    img: "assets/artworks/rublev.jpg", focus: "50% 45%", credit: "Andrei Rublev · Chúa Ba Ngôi, 1410",
  },
  {
    id: "phuc-hung",
    years: "1400 – 1600",
    name: "Phục hưng",
    en: "Renaissance",
    desc: "Con người trở thành trung tâm. Phối cảnh toán học, giải phẫu và ánh sáng tự nhiên đưa hội họa về với thế giới thật — đẹp, cân bằng và lý tưởng hóa.",
    traits: ["Phối cảnh một điểm tụ", "Giải phẫu chuẩn xác", "Bố cục tam giác cân bằng"],
    artists: "Leonardo da Vinci · Michelangelo · Raphael · Botticelli",
    palette: ["#5d4a2f", "#a8763e", "#345b68", "#7ca47d"],
    artworkId: "mona-lisa",
    img: "assets/artworks/mona-lisa.jpg", focus: "50% 30%", credit: "Leonardo da Vinci · Mona Lisa, 1503",
  },
  {
    id: "baroque",
    years: "1600 – 1750",
    name: "Baroque",
    en: "Baroque",
    desc: "Sân khấu của ánh sáng: tương phản sáng tối gay gắt, chuyển động xoáy, khoảnh khắc kịch tính nhất được đóng băng. Hội họa muốn khiến bạn nín thở.",
    traits: ["Tenebrism — sáng tối gắt", "Chuyển động chéo, xoáy", "Khoảnh khắc kịch tính"],
    artists: "Caravaggio · Rembrandt · Vermeer · Rubens",
    palette: ["#1a120b", "#c98d5a", "#7a1f1f", "#e8cf9a"],
    artworkId: "pearl-earring",
    img: "assets/artworks/caravaggio.jpg", focus: "50% 45%", credit: "Caravaggio · Tiếng gọi Thánh Matthêu, 1600",
  },
  {
    id: "an-tuong",
    years: "1860 – 1890",
    name: "Ấn tượng",
    en: "Impressionism",
    desc: "Rời xưởng vẽ ra ngoài trời, đuổi theo ánh sáng đang đổi từng phút. Nét cọ rời, ngắn, màu đặt cạnh nhau để mắt người xem tự 'trộn' — vẽ cảm giác, không vẽ chi tiết.",
    traits: ["Vẽ ngoài trời (en plein air)", "Nét cọ rời, ngắn", "Màu quang học, bóng có màu"],
    artists: "Claude Monet · Renoir · Degas · Pissarro",
    palette: ["#8fb8e8", "#7ca47d", "#e8c457", "#d96c9f"],
    artworkId: "water-lilies",
    img: "assets/artworks/water-lilies.jpg", focus: "50% 50%", credit: "Claude Monet · Hoa súng, 1906",
  },
  {
    id: "hau-an-tuong",
    years: "1885 – 1910",
    name: "Hậu ấn tượng",
    en: "Post-Impressionism",
    desc: "Giữ màu rực rỡ của Ấn tượng nhưng thêm cấu trúc và cảm xúc chủ quan: nét xoáy cuộn của Van Gogh, mảng hình học của Cézanne, màu biểu tượng của Gauguin.",
    traits: ["Nét cọ xoáy, dày (impasto)", "Màu cảm xúc chủ quan", "Cấu trúc hình học"],
    artists: "Vincent van Gogh · Paul Cézanne · Paul Gauguin",
    palette: ["#173a73", "#e8c457", "#4659e8", "#2f5d46"],
    artworkId: "starry-night",
    img: "assets/artworks/starry-night.jpg", focus: "40% 35%", credit: "Vincent van Gogh · Đêm sao, 1889",
  },
  {
    id: "hien-dai",
    years: "1900 – 1970",
    name: "Hiện đại",
    en: "Modern",
    desc: "Một thế kỷ phá vỡ mọi quy tắc: Lập thể nghiền không gian thành mặt phẳng, Trừu tượng bỏ luôn chủ thể, Siêu thực đi vào giấc mơ. 'Vẽ giống' không còn là thước đo.",
    traits: ["Lập thể — nhiều góc nhìn", "Trừu tượng hình học", "Màu nguyên bản, phẳng"],
    artists: "Pablo Picasso · Piet Mondrian · Salvador Dalí · Kandinsky",
    palette: ["#e2453f", "#4659e8", "#e8c457", "#1b1e2c"],
    artworkId: null,
    img: "assets/artworks/mondrian.jpg", focus: "50% 50%", credit: "Piet Mondrian · Composition, 1930",
  },
  {
    id: "duong-dai",
    years: "1970 – nay",
    name: "Đương đại",
    en: "Contemporary",
    desc: "Không còn một 'trường phái' duy nhất: sắp đặt, nghệ thuật số, AI, đường phố cùng tồn tại. Ý tưởng và câu chuyện xã hội thường quan trọng hơn kỹ thuật thể hiện.",
    traits: ["Đa phương tiện, liên ngành", "Nghệ thuật số & AI", "Ý tưởng dẫn dắt hình thức"],
    artists: "Yayoi Kusama · Banksy · Beeple · Refik Anadol",
    palette: ["#ff4fa3", "#4659e8", "#39e6b0", "#171a29"],
    artworkId: null,
    img: "assets/artworks/gen-contemporary.jpg", focus: "50% 50%", credit: "Minh họa số · sắp đặt ánh sáng đương đại",
  }
];

const periodRail = document.getElementById("periodRail");
const periodProgress = document.getElementById("periodProgress");

function renderPeriods() {
  periodRail.innerHTML = periods.map((period, index) => `
    <article class="period-card" style="--period-accent:${period.palette[0]}">
      <div class="period-card-art"><img src="${period.img}" alt="Minh họa thời kì ${period.name}" loading="lazy" style="object-position:${period.focus || "50% 50%"}"><span class="period-years">${period.years}</span><span class="period-credit">${period.credit}</span></div>
      <div class="period-card-body">
        <div class="period-card-title"><span class="period-index">${String(index + 1).padStart(2, "0")}</span><div><h3>${period.name}</h3><span>${period.en}</span></div></div>
        <p>${period.desc}</p>
        <ul class="period-traits">${period.traits.map((trait) => `<li>${trait}</li>`).join("")}</ul>
        <div class="period-artists"><span>Gương mặt tiêu biểu</span><p>${period.artists}</p></div>
        <div class="period-card-foot">
          <div class="period-palette">${period.palette.map((color) => `<i style="background:${color}" title="${color}"></i>`).join("")}</div>
          ${period.artworkId ? `<button class="text-link period-link" type="button" data-period-art="${period.artworkId}">Xem tác phẩm thật ↗</button>` : `<span class="period-note">Khám phá thêm ở thể loại vẽ</span>`}
        </div>
      </div>
    </article>
  `).join("");
}

function updatePeriodProgress() {
  const max = periodRail.scrollWidth - periodRail.clientWidth;
  const ratio = max > 0 ? periodRail.scrollLeft / max : 0;
  periodProgress.style.transform = `scaleX(${Math.min(1, Math.max(0.08, ratio))})`;
}

function scrollPeriods(direction) {
  const card = periodRail.querySelector(".period-card");
  const step = card ? card.getBoundingClientRect().width + 24 : 360;
  const max = periodRail.scrollWidth - periodRail.clientWidth;
  const target = Math.min(max, Math.max(0, periodRail.scrollLeft + direction * step));
  tweenScroll(periodRail, periodRail.scrollLeft, target, (value) => {
    periodRail.scrollLeft = value;
    updatePeriodProgress();
  }, 450);
}

document.getElementById("periodPrev").addEventListener("click", () => scrollPeriods(-1));
document.getElementById("periodNext").addEventListener("click", () => scrollPeriods(1));
periodRail.addEventListener("scroll", updatePeriodProgress, { passive: true });
periodRail.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") { event.preventDefault(); scrollPeriods(1); }
  if (event.key === "ArrowLeft") { event.preventDefault(); scrollPeriods(-1); }
});
periodRail.addEventListener("click", (event) => {
  const button = event.target.closest("[data-period-art]");
  if (!button) return;
  const artwork = artworks.find((item) => item.id === button.dataset.periodArt);
  if (artwork) openArtwork(artwork);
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

function normalizeHex(value) {
  const clean = value.trim().replace(/^#/, "");
  return /^[0-9a-fA-F]{6}$/.test(clean) ? `#${clean.toUpperCase()}` : null;
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const toHex = (value) => Math.round(Math.max(0, Math.min(255, value))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return { h, s: s * 100, l: l * 100 };
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

function contrastText(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance > 0.61 ? "#1B1E2C" : "#FFFFFF";
}

function generatePalette(hex, harmony) {
  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  const hue = (offset) => hslToRgb(h + offset, s, l);
  let colors;
  if (harmony === "analogous") {
    colors = [hue(-35), hue(0), hue(35), hue(65), hslToRgb(h, 18, 94)];
  } else if (harmony === "triadic") {
    colors = [hue(0), hue(120), hue(240), hue(30), hslToRgb(h, 18, 94)];
  } else if (harmony === "monochrome") {
    colors = [
      hslToRgb(h, Math.max(12, s - 20), 91),
      hslToRgb(h, s, Math.min(80, l + 24)),
      hex,
      hslToRgb(h, s, Math.max(28, l - 18)),
      hslToRgb(h, s, Math.max(12, l - 34))
    ];
  } else {
    colors = [
      hex,
      hslToRgb(h + 180, Math.max(48, s), Math.min(76, l + 5)),
      hslToRgb(h + 30, Math.min(92, s + 8), Math.min(86, l + 22)),
      hslToRgb(h + 205, Math.max(35, s - 10), Math.min(82, l + 14)),
      hslToRgb(h, 18, 94)
    ];
  }
  return colors;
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

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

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

const galleryStorageKey = "artcanvas.gallery.v1";

function readGallery() {
  try {
    const value = JSON.parse(localStorage.getItem(galleryStorageKey) || "[]");
    const items = Array.isArray(value) ? value : [];
    return items.map((item) => item && typeof item.image === "string"
      ? { ...item, image: item.image.replace(/^(assets\/artworks\/(?:student|gen)-[a-z-]+)\.png$/, "$1.jpg") }
      : item);
  } catch {
    return [];
  }
}

const gallerySeed = [
  { id: "seed-hoang-hon", kind: "upload", title: "Hoàng hôn quê em", author: "Minh Anh", image: "assets/artworks/student-sunset.jpg", createdAt: new Date(Date.now() - 2 * 864e5).toISOString() },
  { id: "seed-binh-hoa", kind: "upload", title: "Bình hoa ngày nắng", author: "Quốc Bảo", image: "assets/artworks/student-flowers.jpg", createdAt: new Date(Date.now() - 864e5).toISOString() },
  { id: "seed-ban-cung-ban", kind: "upload", title: "Bạn cùng bàn", author: "Thu Hà", image: "assets/artworks/student-portrait.jpg", createdAt: new Date(Date.now() - 3 * 36e5).toISOString() }
];

function ensureGallerySeed() {
  try {
    if (localStorage.getItem(galleryStorageKey) === null) {
      localStorage.setItem(galleryStorageKey, JSON.stringify(gallerySeed));
    }
  } catch {
    return;
  }
}

const gradesStorageKey = "artcanvas.grades.v1";
const rubric = [
  { key: "layout", label: "Bố cục" },
  { key: "color", label: "Màu sắc" },
  { key: "idea", label: "Sáng tạo" },
  { key: "finish", label: "Hoàn thiện" }
];

function readGrades() {
  try {
    const value = JSON.parse(localStorage.getItem(gradesStorageKey) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function writeGrades(grades) {
  localStorage.setItem(gradesStorageKey, JSON.stringify(grades));
}

function gradeLabel(avg) {
  return avg >= 9 ? "Xuất sắc" : avg >= 8 ? "Giỏi" : avg >= 6.5 ? "Khá" : avg >= 5 ? "Trung bình" : "Cần cố gắng";
}

function gradeTone(avg) {
  return avg >= 8 ? "good" : avg >= 6.5 ? "ok" : avg >= 5 ? "mid" : "low";
}

function formatDay(iso) {
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function renderGallery() {
  const gallery = readGallery();
  const grades = readGrades();
  const galleryGrid = document.getElementById("galleryGrid");
  document.getElementById("galleryCount").textContent = `${gallery.length} tác phẩm`;
  if (!gallery.length) {
    galleryGrid.innerHTML = `
      <div class="gallery-empty">
        <div>
          <span class="empty-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg></span>
          <h3>Triển lãm đang chờ tác phẩm đầu tiên</h3>
          <p>Mở studio vẽ một ý tưởng nhỏ rồi nhấn “Lưu vào gallery”, hoặc đăng tải bức ảnh có sẵn của bạn.</p>
          <div class="gallery-empty-actions">
            <a class="button button-primary" href="#studio">Bắt đầu vẽ</a>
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
    const grade = grades[item.id];
    const meta = isUpload ? `${escapeHtml(item.author || "Ẩn danh")} · Đăng ngày ${date}` : `Lưu ngày ${date}`;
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
        <div class="gallery-card-image"><img src="${safeImage}" alt="${safeTitle}"><span class="gallery-badge">${isUpload ? "Đăng tải" : "Studio"}</span>${status}</div>
        <div class="gallery-card-info">
          <div><h3>${safeTitle}</h3><span>${meta}</span></div>
          <div class="gallery-card-actions">${feedback}<button class="icon-button" type="button" data-delete-artwork="${safeId}" aria-label="Xóa tác phẩm ${safeTitle}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></svg></button></div>
        </div>
      </article>
    `;
  }).join("");
}

document.getElementById("saveArtwork").addEventListener("click", () => {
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
    renderGallery();
    renderTeacher();
    markLearningStep("studio");
    showToast("Đã lưu tác phẩm vào triển lãm của bạn.");
  } catch {
    showToast("Bộ nhớ trình duyệt đã đầy. Hãy xóa bớt tác phẩm cũ.");
  }
});

document.getElementById("galleryGrid").addEventListener("click", (event) => {
  if (event.target.closest("[data-open-upload]")) {
    openUploadDialog();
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
  renderTeacher();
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
    renderTeacher();
    showToast("Đã đăng tải tác phẩm lên triển lãm của bạn.");
  } catch {
    showUploadError("Bộ nhớ trình duyệt đã đầy. Hãy xóa bớt tác phẩm cũ rồi thử lại.");
  }
});

const teacherGate = document.getElementById("teacherGate");
const teacherStats = document.getElementById("teacherStats");
const teacherQueue = document.getElementById("teacherQueue");
const teacherCount = document.getElementById("teacherCount");
const teacherFilters = document.getElementById("teacherFilters");
const teacherSort = document.getElementById("teacherSort");
let teacherFilter = "all";

function isTeacher() {
  const session = readSession();
  return !!session && session.role === "teacher";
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
    ? `<div class="teacher-banner on"><span class="banner-dot"></span><p>Đang chấm bài với tư cách <strong>${escapeHtml(session.name)}</strong>. Điểm và nhận xét sẽ hiện ngay trên thẻ tác phẩm trong triển lãm.</p></div>`
    : `<div class="teacher-banner"><span class="banner-dot warn"></span><p>${session ? `Tài khoản <strong>${escapeHtml(session.name)}</strong> đang ở vai trò học sinh nên chỉ xem được hàng chờ.` : "Khách tham quan chỉ xem được hàng chờ chấm bài."} Đăng ký tài khoản giáo viên để chấm điểm và gửi nhận xét.</p><button class="button button-small button-primary" type="button" data-teacher-auth>Đăng ký vai trò giáo viên</button></div>`;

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

  teacherQueue.innerHTML = list.map((item) => {
    const grade = grades[item.id];
    const safeId = escapeHtml(item.id);
    return `
      <article class="teacher-row">
        <div class="teacher-thumb"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy"></div>
        <div class="teacher-row-main"><h3>${escapeHtml(item.title)}</h3><span>${escapeHtml(item.author || "Ẩn danh")} · Đăng ngày ${formatDay(item.createdAt)}</span></div>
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
    openUploadDialog();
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
  gradeDialogMeta.textContent = `${item.author || "Ẩn danh"} · Đăng ngày ${formatDay(item.createdAt)}`;
  rubric.forEach((criterion, index) => {
    gradeSliders[index].value = grade ? grade.scores[criterion.key] : 7.5;
  });
  gradeComment.value = grade ? grade.comment : "";
  deleteGradeButton.hidden = !grade;
  gradeError.hidden = true;
  syncGradePreview();
  gradeDialog.showModal();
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
  const comment = gradeComment.value.trim();
  if (comment.length < 5) {
    gradeError.textContent = "Hãy viết nhận xét ngắn (từ 5 ký tự) để học sinh biết mình làm tốt điều gì và cần sửa gì.";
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
    teacher: session ? session.name : "Giáo viên",
    gradedAt: new Date().toISOString()
  };
  try {
    writeGrades(grades);
  } catch {
    gradeError.textContent = "Bộ nhớ trình duyệt đã đầy. Hãy xóa bớt tác phẩm cũ rồi thử lại.";
    gradeError.hidden = false;
    return;
  }
  const title = gradeDialogTitle.textContent;
  gradeDialog.close();
  renderGallery();
  renderTeacher();
  showToast(existed ? "Đã cập nhật điểm và nhận xét." : `Đã chấm “${title}”: ${avg.toFixed(1)} điểm.`);
});

deleteGradeButton.addEventListener("click", () => {
  const grades = readGrades();
  delete grades[gradingId];
  try {
    writeGrades(grades);
  } catch {
    return;
  }
  gradeDialog.close();
  renderGallery();
  renderTeacher();
  showToast("Đã xóa điểm và nhận xét của tác phẩm này.");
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

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Mở menu");
  mobileNav.classList.remove("open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  mobileNav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
});
mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 980) closeMenu();
});

const siteHeader = document.getElementById("siteHeader");
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  backToTop.classList.toggle("visible", window.scrollY > 700);
}, { passive: true });
backToTop.addEventListener("click", () => tweenScroll(window, window.scrollY, 0, (value) => window.scrollTo(0, value)));

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id)) return;
    event.preventDefault();
    scrollToSection(id);
    try {
      history.replaceState(null, "", `#${id}`);
    } catch (error) {
      location.hash = id;
    }
    if (typeof closeMenu === "function") closeMenu();
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
document.querySelectorAll(".section-heading, .learning-grid, .studio-shell, .color-layout").forEach((element) => element.classList.add("reveal"));
const revealElements = Array.from(document.querySelectorAll(".reveal"));
function revealVisible() {
  revealElements.forEach((element) => {
    if (element.classList.contains("revealed")) return;
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) element.classList.add("revealed");
  });
}
if ("IntersectionObserver" in window) {
  revealElements.forEach((element) => revealObserver.observe(element));
}
revealVisible();
window.addEventListener("scroll", revealVisible, { passive: true });
window.addEventListener("resize", revealVisible);

const navSections = ["hoc-tap", "bao-tang", "the-loai", "thoi-ki", "mau-sac", "studio", "gallery", "giao-vien"];
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".desktop-nav a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-18% 0px -70% 0px", threshold: 0 });
navSections.forEach((id) => {
  const section = document.getElementById(id);
  if (section) navObserver.observe(section);
});

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    showToast(`Đã sao chép: ${text}`);
  } catch {
    showToast("Không thể sao chép tự động. Hãy chọn mã màu và sao chép thủ công.");
  }
}

const usersStorageKey = "artcanvas.users.v1";
const sessionStorageKey = "artcanvas.session.v1";
const authDialog = document.getElementById("authDialog");
const authTabs = document.getElementById("authTabs");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authButton = document.getElementById("authButton");
const accountChip = document.getElementById("accountChip");
const mobileAuthButton = document.getElementById("mobileAuthButton");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const registerRole = document.getElementById("registerRole");
const roleHint = document.getElementById("roleHint");

function setRegisterRole(role) {
  registerRole.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.roleValue === role;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  roleHint.textContent = role === "teacher"
    ? "Giáo viên: chấm điểm và nhận xét tác phẩm học sinh đăng tải."
    : "Học sinh: vẽ, lưu và đăng tải tác phẩm lên triển lãm.";
}

registerRole.addEventListener("click", (event) => {
  const button = event.target.closest("[data-role-value]");
  if (button) setRegisterRole(button.dataset.roleValue);
});

function readUsers() {
  try {
    const value = JSON.parse(localStorage.getItem(usersStorageKey) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function readSession() {
  try {
    const value = JSON.parse(localStorage.getItem(sessionStorageKey) || "null");
    return value && typeof value.name === "string" && typeof value.email === "string" ? value : null;
  } catch {
    return null;
  }
}

async function hashPassword(password, salt) {
  const text = `${salt}:${password}`;
  if (window.crypto && window.crypto.subtle) {
    const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  let hash = 5381;
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) + hash + text.charCodeAt(index)) >>> 0;
  }
  return `fb-${hash.toString(16)}`;
}

function showAuthError(element, message) {
  element.textContent = message;
  element.hidden = false;
}

function setAuthTab(tab) {
  const login = tab === "login";
  loginForm.hidden = !login;
  registerForm.hidden = login;
  authTabs.querySelectorAll("button").forEach((button) => {
    const active = button.dataset.authTab === tab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  authDialog.setAttribute("aria-labelledby", login ? "authTitle" : "authRegisterTitle");
  document.getElementById("loginError").hidden = true;
  document.getElementById("registerError").hidden = true;
}

function renderAccount() {
  const session = readSession();
  if (session) {
    authButton.hidden = true;
    accountChip.hidden = false;
    document.getElementById("accountAvatar").textContent = session.name.trim().charAt(0).toUpperCase() || "A";
    document.getElementById("accountName").textContent = session.name;
    document.getElementById("accountRole").hidden = session.role !== "teacher";
    mobileAuthButton.textContent = `Đăng xuất (${session.name})`;
  } else {
    authButton.hidden = false;
    accountChip.hidden = true;
    document.getElementById("accountRole").hidden = true;
    mobileAuthButton.textContent = "Đăng nhập / Đăng ký";
  }
}

function openAuth(tab = "login") {
  setAuthTab(tab);
  authDialog.showModal();
  const firstInput = document.getElementById(tab === "login" ? "loginEmail" : "registerName");
  firstInput.focus();
}

function completeLogin(user) {
  try {
    localStorage.setItem(sessionStorageKey, JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role || "student" }));
  } catch {
    showAuthError(document.getElementById("loginError"), "Trình duyệt không thể lưu phiên đăng nhập.");
    return;
  }
  renderAccount();
  renderTeacher();
  authDialog.close();
  loginForm.reset();
  registerForm.reset();
  setRegisterRole("student");
  document.getElementById("passwordMeter").dataset.score = "0";
  document.getElementById("passwordHint").textContent = "Mật khẩu tối thiểu 6 ký tự.";
  showToast(`Chào mừng, ${user.name}! Chúc bạn một phiên sáng tạo vui vẻ.`);
}

function logout() {
  localStorage.removeItem(sessionStorageKey);
  renderAccount();
  renderTeacher();
  showToast("Đã đăng xuất. Hẹn gặp lại bạn!");
}

authButton.addEventListener("click", () => openAuth("login"));
document.getElementById("logoutButton").addEventListener("click", logout);
document.getElementById("closeAuthDialog").addEventListener("click", () => authDialog.close());
mobileAuthButton.addEventListener("click", () => {
  closeMenu();
  if (readSession()) logout();
  else openAuth("login");
});

authTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-auth-tab]");
  if (button) setAuthTab(button.dataset.authTab);
});

authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) {
    authDialog.close();
    return;
  }
  const goto = event.target.closest("[data-goto-tab]");
  if (goto) {
    setAuthTab(goto.dataset.gotoTab);
    return;
  }
  const toggle = event.target.closest("[data-toggle-password]");
  if (toggle) {
    const input = document.getElementById(toggle.dataset.togglePassword);
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    toggle.setAttribute("aria-pressed", String(reveal));
    toggle.setAttribute("aria-label", reveal ? "Ẩn mật khẩu" : "Hiện mật khẩu");
    toggle.classList.toggle("revealed", reveal);
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.getElementById("loginError");
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  if (!emailPattern.test(email)) {
    showAuthError(error, "Email chưa hợp lệ. Ví dụ đúng: ban@vidu.com");
    return;
  }
  if (!password) {
    showAuthError(error, "Hãy nhập mật khẩu của bạn.");
    return;
  }
  const user = readUsers().find((item) => item.email === email);
  const hash = user ? await hashPassword(password, user.salt) : null;
  if (!user || hash !== user.passwordHash) {
    showAuthError(error, "Email hoặc mật khẩu chưa đúng. Hãy thử lại.");
    return;
  }
  completeLogin(user);
});

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.getElementById("registerError");
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim().toLowerCase();
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("registerConfirm").value;
  if (name.length < 2) {
    showAuthError(error, "Tên hiển thị cần ít nhất 2 ký tự.");
    return;
  }
  if (!emailPattern.test(email)) {
    showAuthError(error, "Email chưa hợp lệ. Ví dụ đúng: ban@vidu.com");
    return;
  }
  if (password.length < 6) {
    showAuthError(error, "Mật khẩu cần ít nhất 6 ký tự.");
    return;
  }
  if (password !== confirm) {
    showAuthError(error, "Mật khẩu nhập lại chưa khớp.");
    return;
  }
  if (readUsers().some((item) => item.email === email)) {
    showAuthError(error, "Email này đã được đăng ký trên trình duyệt này. Hãy đăng nhập.");
    return;
  }
  const salt = `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
  const user = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name,
    email,
    role: registerRole.querySelector(".role-option.active").dataset.roleValue,
    salt,
    passwordHash: await hashPassword(password, salt),
    createdAt: new Date().toISOString()
  };
  const users = readUsers();
  users.push(user);
  try {
    localStorage.setItem(usersStorageKey, JSON.stringify(users));
  } catch {
    showAuthError(error, "Trình duyệt không thể lưu tài khoản. Hãy thử lại.");
    return;
  }
  completeLogin(user);
});

document.getElementById("registerPassword").addEventListener("input", (event) => {
  const value = event.target.value;
  let score = 0;
  if (value.length >= 6) score += 1;
  if (value.length >= 10) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value) && /[\d\W]/.test(value)) score += 1;
  document.getElementById("passwordMeter").dataset.score = String(score);
  document.getElementById("passwordHint").textContent = !value
    ? "Mật khẩu tối thiểu 6 ký tự."
    : score <= 1
      ? "Mật khẩu yếu — thêm chữ hoa, số hoặc ký tự đặc biệt."
      : score === 2
        ? "Mật khẩu khá ổn."
        : "Mật khẩu mạnh.";
});

const learningProgressKey = "artcanvas.progress.v1";
const learningSteps = [
  { id: "mau-sac", title: "Cảm nhận màu sắc", href: "#mau-sac" },
  { id: "bao-tang", title: "Nhìn tác phẩm", href: "#bao-tang" },
  { id: "studio", title: "Thực hành sáng tạo", href: "#studio" }
];

function readLearningProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(learningProgressKey) || "[]");
    return Array.isArray(value) ? value.filter((id) => learningSteps.some((step) => step.id === id)) : [];
  } catch {
    return [];
  }
}

function renderLearningProgress() {
  const label = document.getElementById("learningProgressLabel");
  const bar = document.getElementById("learningProgressBar");
  const cta = document.getElementById("learningNextStep");
  if (!label || !bar || !cta) return;
  const done = readLearningProgress();
  label.textContent = `${done.length} / ${learningSteps.length} bước`;
  bar.style.width = `${(done.length / learningSteps.length) * 100}%`;
  document.querySelectorAll("[data-step]").forEach((card) => {
    card.classList.toggle("is-done", done.includes(card.dataset.step));
  });
  const next = learningSteps.find((step) => !done.includes(step.id));
  cta.href = next ? next.href : "#studio";
  cta.textContent = next ? `Tiếp tục: ${next.title}` : "Hoàn thành — mở Studio vẽ";
}

function markLearningStep(id) {
  const done = readLearningProgress();
  if (done.includes(id)) return;
  done.push(id);
  try {
    localStorage.setItem(learningProgressKey, JSON.stringify(done));
  } catch {
    return;
  }
  renderLearningProgress();
  if (done.length === learningSteps.length) {
    showToast("Bạn đã hoàn thành cả 3 bước của lộ trình. Tuyệt vời!");
  }
}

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

document.getElementById("applyPaletteToStudio").addEventListener("click", () => {
  const colors = currentColors.slice(0, 6).map((color) => normalizeHex(String(color))).filter(Boolean);
  if (!colors.length) return;
  try {
    localStorage.setItem(studioPaletteKey, JSON.stringify(colors));
  } catch {
    showToast("Trình duyệt không thể lưu bảng màu.");
    return;
  }
  renderStudioPalette();
  brushColor.value = colors[0].toLowerCase();
  scrollToSection("studio");
  showToast("Đã đưa bảng màu vào Studio. Chọn ô màu trên thanh bảng màu để đổi cọ.");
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

renderLearningProgress();
renderStudioPalette();

renderMuseum();
renderFlashcard();
renderQuiz();
renderGenreChips();
renderGenres();
renderPeriods();
updatePeriodProgress();
updateColorStudio();
renderSavedPalettes();
syncCustomDraft();
renderCustomList();
resetCanvas();
updateStudioStatus();
updateHistoryButtons();
setTool("brush");
ensureGallerySeed();
renderGallery();
renderTeacher();
renderRole("visitor");
renderAccount();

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
