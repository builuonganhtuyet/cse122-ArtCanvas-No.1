/* Bảo tàng: tác phẩm, thể loại, thời kì */

const artworks = [
  {
    id: "starry-night",
    title: "Đêm sao",
    originalTitle: "The Starry Night",
    artist: "Vincent van Gogh",
    year: "1889",
    movement: "Hậu ấn tượng",
    filter: "impressionism",
    image: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/starry-night.jpg") : "assets/artworks/starry-night.jpg"),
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
    image: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/great-wave.jpg") : "assets/artworks/great-wave.jpg"),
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
    image: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/mona-lisa.jpg") : "assets/artworks/mona-lisa.jpg"),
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
    image: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/pearl-earring.jpg") : "assets/artworks/pearl-earring.jpg"),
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
    image: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/water-lilies.jpg") : "assets/artworks/water-lilies.jpg"),
    palette: ["#426B98", "#75957C", "#A6B99A", "#E7B1B3"],
    description: "Monet quan sát mặt hồ và ánh sáng thay đổi qua nhiều thời điểm. Những nét vẽ ngắn, màu xanh, xanh lá và hồng hòa vào nhau tạo cảm giác phản chiếu, chuyển động và không khí trong lành.",
    observation: "Không tìm đường viền rõ nét. Hãy nhìn xem các mảng màu nhỏ tạo thành bề mặt nước như thế nào.",
    source: "https://commons.wikimedia.org/wiki/File:Claude_Monet_-_Seerosen.jpg"
  }
];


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

const dialogImageWrap = document.getElementById("dialogImageWrap");
const dialogImage = document.getElementById("dialogImage");
const artInspectSvg = document.getElementById("artInspectSvg");
const artInspectBar = document.getElementById("artInspectBar");
const artLoupe = document.getElementById("artLoupe");
let inspectMode = "normal";

function setArtInspectMode(mode) {
  inspectMode = mode;
  if (artInspectBar) {
    artInspectBar.querySelectorAll("[data-inspect]").forEach((btn) => {
      const active = btn.dataset.inspect === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }
  dialogImage.classList.toggle("is-grayscale", mode === "value");
  dialogImageWrap.classList.toggle("loupe-active", mode === "loupe");
  if (artLoupe) artLoupe.hidden = true;

  if (mode === "thirds") {
    artInspectSvg.hidden = false;
    artInspectSvg.innerHTML = `
      <line x1="300" y1="0" x2="300" y2="600"/><line x1="600" y1="0" x2="600" y2="600"/>
      <line x1="0" y1="200" x2="900" y2="200"/><line x1="0" y1="400" x2="900" y2="400"/>
      <circle cx="300" cy="200" r="7"/><circle cx="600" cy="200" r="7"/>
      <circle cx="300" cy="400" r="7"/><circle cx="600" cy="400" r="7"/>
    `;
  } else if (mode === "golden") {
    artInspectSvg.hidden = false;
    artInspectSvg.innerHTML = `
      <line x1="344" y1="0" x2="344" y2="600"/><line x1="556" y1="0" x2="556" y2="600"/>
      <line x1="0" y1="229" x2="900" y2="229"/><line x1="0" y1="371" x2="900" y2="371"/>
      <path class="guide-accent" d="M 556 600 A 556 556 0 0 1 0 44 M 556 0 A 344 344 0 0 1 900 344 M 900 344 A 256 256 0 0 1 644 600 M 644 600 A 158 158 0 0 1 486 442"/>
    `;
  } else {
    artInspectSvg.hidden = true;
    artInspectSvg.innerHTML = "";
  }
}

if (artInspectBar) {
  artInspectBar.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-inspect]");
    if (btn) setArtInspectMode(btn.dataset.inspect);
  });
}

if (dialogImageWrap && artLoupe) {
  dialogImageWrap.addEventListener("pointermove", (event) => {
    if (inspectMode !== "loupe" || !activeArtwork) return;
    if (event.target.closest("#artInspectBar")) {
      artLoupe.hidden = true;
      return;
    }
    const rect = dialogImageWrap.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;
    artLoupe.hidden = false;
    artLoupe.style.left = `${x}px`;
    artLoupe.style.top = `${y}px`;
    artLoupe.style.backgroundImage = `url("${activeArtwork.image}")`;
    artLoupe.style.backgroundSize = `${rect.width * 2.2}px ${rect.height * 2.2}px`;
    artLoupe.style.backgroundPosition = `${px}% ${py}%`;
  });
  dialogImageWrap.addEventListener("pointerleave", () => {
    artLoupe.hidden = true;
  });
}

function openArtwork(artwork) {
  dialogImage.src = artwork.image;
  dialogImage.alt = `${artwork.originalTitle} của ${artwork.artist}`;
  document.getElementById("dialogMovement").textContent = artwork.movement;
  document.getElementById("artDialogTitle").textContent = artwork.title;
  document.getElementById("dialogArtist").textContent = `${artwork.artist} · ${artwork.year}`;
  document.getElementById("dialogDescription").textContent = artwork.description;
  document.getElementById("dialogObservation").textContent = artwork.observation;
  document.getElementById("artSource").href = artwork.source;
  document.getElementById("dialogPalette").innerHTML = artwork.palette.map((color) => `
    <button class="dialog-color" type="button" data-copy-color="${color}" style="background:${color};--dialog-color-text:${contrastText(color)}" aria-label="Sao chép màu ${color}">${color.toUpperCase()}</button>
  `).join("");
  setArtInspectMode("normal");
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
  localStorage.setItem(pendingColorKey, activeArtwork.palette[0]);
  artDialog.close();
  flash("Đã đưa bảng màu của tác phẩm vào xưởng phối màu.");
  location.href = window.artPageHref ? window.artPageHref("hoc-tap.html#mau-sac") : "hoc-tap.html#mau-sac";
});
const studyInStudioBtn = document.getElementById("studyInStudio");
if (studyInStudioBtn) {
  studyInStudioBtn.addEventListener("click", () => {
    if (!activeArtwork) return;
    try {
      localStorage.setItem("artcanvas.studioPalette.v1", JSON.stringify(activeArtwork.palette));
      localStorage.setItem(studioReferenceKey, JSON.stringify({ src: activeArtwork.image, title: activeArtwork.title }));
    } catch {
      // ignore
    }
    artDialog.close();
    flash(`Đã nạp ảnh mẫu và bảng màu “${activeArtwork.title}” vào Studio!`);
    location.href = window.artPageHref ? window.artPageHref("studio.html") : "studio.html";
  });
}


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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/rembrandt.jpg") : "assets/artworks/rembrandt.jpg"), focus: "50% 30%", credit: "Rembrandt · Tự họa, 1659",
      },
      {
        title: "Sfumato Phục hưng",
        note: "Mona Lisa: chuyển sắc mềm như khói, bố cục tam giác cân bằng.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/mona-lisa.jpg") : "assets/artworks/mona-lisa.jpg"), focus: "50% 30%", credit: "Leonardo da Vinci · Mona Lisa, 1503",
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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/wanderer.jpg") : "assets/artworks/wanderer.jpg"), focus: "50% 35%", credit: "C. D. Friedrich · Lữ khách trên biển sương, 1818",
      },
      {
        title: "Ấn tượng, mặt trời mọc",
        note: "Màu ấm trên trời, lạnh dưới nước; nét cọ rời bắt ánh sáng đang đổi.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/sunrise.jpg") : "assets/artworks/sunrise.jpg"), focus: "50% 45%", credit: "Claude Monet · Ấn tượng, mặt trời mọc, 1872",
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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/sunflowers.jpg") : "assets/artworks/sunflowers.jpg"), focus: "50% 55%", credit: "Vincent van Gogh · Hoa hướng dương, 1888",
      },
      {
        title: "Giỏ táo của Cézanne",
        note: "Mặt bàn nghiêng có chủ ý; bóng đổ là 'mỏ neo' giữ vật khỏi trôi.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/apples.jpg") : "assets/artworks/apples.jpg"), focus: "50% 50%", credit: "Paul Cézanne · Giỏ táo, 1893",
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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/kandinsky.jpg") : "assets/artworks/kandinsky.jpg"), focus: "50% 45%", credit: "Wassily Kandinsky · Composition VIII, 1923",
      },
      {
        title: "Cánh đồng màu",
        note: "Tinh thần Rothko: lớp màu chồng mờ, ranh giới mềm như đang thở.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-colorfield.jpg") : "assets/artworks/gen-colorfield.jpg"), focus: "50% 50%", credit: "Minh họa số · trường phái cánh đồng màu",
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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-city.jpg") : "assets/artworks/gen-city.jpg"), focus: "50% 50%", credit: "Minh họa 3D · ArtCanvas",
      },
      {
        title: "Khối lập phương",
        note: "Ba mặt, ba độ sáng: trên sáng nhất, trái vừa, phải tối.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-cube.jpg") : "assets/artworks/gen-cube.jpg"), focus: "50% 50%", credit: "Minh họa 3D · ArtCanvas",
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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-chibi.jpg") : "assets/artworks/gen-chibi.jpg"), focus: "50% 40%", credit: "Minh họa số · ArtCanvas",
      },
      {
        title: "Khung cảnh bầu trời",
        note: "Nền anime: mây nhiều lớp, sáng rực và bão hòa — cảm xúc nằm ở ánh sáng.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-sky.jpg") : "assets/artworks/gen-sky.jpg"), focus: "50% 45%", credit: "Minh họa số · ArtCanvas",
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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-melt.jpg") : "assets/artworks/gen-melt.jpg"), focus: "50% 55%", credit: "Minh họa số · hướng siêu thực",
      },
      {
        title: "Cánh cửa giữa mây",
        note: "Một cánh cửa đứng giữa trời, bậc thang dẫn vào hư không.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-door.jpg") : "assets/artworks/gen-door.jpg"), focus: "50% 50%", credit: "Minh họa số · hướng siêu thực",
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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-gesture.jpg") : "assets/artworks/gen-gesture.jpg"), focus: "50% 45%", credit: "Ký họa than · minh họa ArtCanvas",
      },
      {
        title: "Góc phố bút sắt",
        note: "Viền mảnh, gạch chéo tạo bóng, chừa trắng cho ánh sáng.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-street.jpg") : "assets/artworks/gen-street.jpg"), focus: "50% 50%", credit: "Ký họa bút sắt · minh họa ArtCanvas",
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
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/dongho-rat.jpg") : "assets/artworks/dongho-rat.jpg"), focus: "50% 50%", credit: "Tranh Đông Hồ · Đám cưới chuột",
      },
      {
        title: "Cá chép trông trăng",
        note: "Cá cong như vầng trăng khuyết — ước vọng no đủ, hóa rồng.",
        img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/dongho-carp.jpg") : "assets/artworks/dongho-carp.jpg"), focus: "50% 25%", credit: "Tranh Đông Hồ · Cá chép trông trăng",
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
  localStorage.setItem(pendingBrushKey, activeGenre.brush);
  genreDialog.close();
  flash(`Đã chọn màu ${activeGenre.brush.toUpperCase()} cho thể loại ${activeGenre.name}.`);
  location.href = window.artPageHref ? window.artPageHref("studio.html") : "studio.html";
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
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/rublev.jpg") : "assets/artworks/rublev.jpg"), focus: "50% 45%", credit: "Andrei Rublev · Chúa Ba Ngôi, 1410",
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
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/mona-lisa.jpg") : "assets/artworks/mona-lisa.jpg"), focus: "50% 30%", credit: "Leonardo da Vinci · Mona Lisa, 1503",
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
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/caravaggio.jpg") : "assets/artworks/caravaggio.jpg"), focus: "50% 45%", credit: "Caravaggio · Tiếng gọi Thánh Matthêu, 1600",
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
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/water-lilies.jpg") : "assets/artworks/water-lilies.jpg"), focus: "50% 50%", credit: "Claude Monet · Hoa súng, 1906",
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
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/starry-night.jpg") : "assets/artworks/starry-night.jpg"), focus: "40% 35%", credit: "Vincent van Gogh · Đêm sao, 1889",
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
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/mondrian.jpg") : "assets/artworks/mondrian.jpg"), focus: "50% 50%", credit: "Piet Mondrian · Composition, 1930",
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
    img: (window.artAssetSrc ? window.artAssetSrc("assets/artworks/gen-contemporary.jpg") : "assets/artworks/gen-contemporary.jpg"), focus: "50% 50%", credit: "Minh họa số · sắp đặt ánh sáng đương đại",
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


renderMuseum();
renderGenreChips();
renderGenres();
renderPeriods();
updatePeriodProgress();
