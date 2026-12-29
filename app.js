"use strict";

const frames = Array.isArray(window.FRAMES) ? window.FRAMES : [];
const $ = (id) => document.getElementById(id);
const canvas = $("canvas");
const context = canvas.getContext("2d");
const dialog = $("detailDialog");
const frameCache = new Map();
const PAGE_SIZE = 24;
const state = {
  category: "全部",
  query: "",
  visible: PAGE_SIZE,
  selected: null,
  detail: null,
  photo: null,
  mode: "demo",
  frameImage: null,
  frameToken: 0,
  lastTrigger: null,
};

const seriesCopy = {
  "宇宙与航天": "星云、月面与深空飞行，把探索欲戴在四周。",
  "自然与远方": "花树、海色与极光，让远方成为日常背景。",
  "东方与城市": "园林、青花与城市夜色，收拢东方意象。",
  "甜品与食物": "蛋糕、咖啡与糖果，给头像加一点甜。",
  "萌宠与表情": "猫咪、柴犬与水豚，把好心情挂在边线上。",
  "赛博与游戏场景": "霓虹、像素与机甲，进入另一种数字叙事。",
  "艺术与手工": "油画、陶土与彩色玻璃，像一座微型美术馆。",
  "节庆与情绪态度": "节日、野餐与四叶草，为此刻留下纪念。",
  "珠宝与幻想": "珍珠、宝石与藤蔓，组成闪耀的幻想饰界。",
  "动漫与游戏": "非官方主题灵感创作，收藏熟悉的角色情绪。",
};

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>'"]/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
  })[char]);
}

function asset(path) {
  return encodeURI(path).replace(/#/g, "%23");
}

function previewPath(frame) {
  return `叠戴预览/${frame.id}_${frame.name}_预览.jpg`;
}

function pngPath(frame) {
  return `PNG透明底/${frame.id}_${frame.name}.png`;
}

function svgPath(frame) {
  return `SVG矢量/${frame.id}_${frame.name}.svg`;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`无法载入图片：${src}`));
    image.src = asset(src);
  });
}

function filteredFrames() {
  const query = state.query.toLowerCase();
  return frames.filter((frame) => {
    const inCategory = state.category === "全部" || frame.category === state.category;
    const haystack = `${frame.id} ${frame.name} ${frame.category} ${frame.material} ${frame.layout_name}`.toLowerCase();
    return inCategory && (!query || haystack.includes(query));
  });
}

function renderCategories() {
  const categories = ["全部", ...new Set(frames.map((frame) => frame.category))];
  $("categories").innerHTML = categories.map((category) => {
    const count = category === "全部" ? frames.length : frames.filter((frame) => frame.category === category).length;
    return `<button type="button" data-category="${escapeHTML(category)}" aria-pressed="${category === state.category}">${escapeHTML(category)}<span>${count}</span></button>`;
  }).join("");
}

function cardTemplate(frame) {
  const selected = state.selected?.id === frame.id;
  return `<article class="frame-card${selected ? " is-selected" : ""}" data-card-id="${frame.id}">
    <button class="frame-open" type="button" data-detail="${frame.id}" aria-label="查看 ${escapeHTML(frame.name)} 的设计详情">
      <div class="frame-media">
        <img src="${asset(previewPath(frame))}" alt="${escapeHTML(frame.name)}透明头像框预览" width="640" height="640" loading="lazy" decoding="async">
        <span class="frame-number">FRAME ${frame.id}</span>
        <span class="frame-expand" aria-hidden="true"><svg><use href="#i-expand"/></svg></span>
      </div>
    </button>
    <div class="card-body">
      <p class="card-category">${escapeHTML(frame.category)}</p>
      <h3 title="${escapeHTML(frame.name)}">${escapeHTML(frame.name)}</h3>
      <div class="card-footer"><span class="card-material">${escapeHTML(frame.material)}</span><button class="use-button" type="button" data-use="${frame.id}" aria-label="试戴 ${escapeHTML(frame.name)}">试戴<svg><use href="#i-arrow"/></svg></button></div>
    </div>
  </article>`;
}

function renderGrid() {
  const list = filteredFrames();
  const visible = list.slice(0, state.visible);
  $("frameGrid").innerHTML = visible.map(cardTemplate).join("");
  $("resultCount").textContent = `显示 ${visible.length} / ${list.length} 款`;
  $("emptyState").hidden = list.length !== 0;
  $("frameGrid").hidden = list.length === 0;
  $("loadMore").hidden = state.visible >= list.length || list.length === 0;
  renderCategories();
}

function setCategory(category, clearQuery = false) {
  state.category = category;
  state.visible = PAGE_SIZE;
  if (clearQuery) {
    state.query = "";
    $("search").value = "";
  }
  renderGrid();
}

function resetFilters() {
  state.category = "全部";
  state.query = "";
  state.visible = PAGE_SIZE;
  $("search").value = "";
  renderGrid();
  $("search").focus();
}

function renderSeries() {
  const categories = [...new Set(frames.map((frame) => frame.category))];
  $("seriesGrid").innerHTML = categories.map((category, index) => `
    <button class="series-card" type="button" data-series="${escapeHTML(category)}" aria-label="浏览${escapeHTML(category)}系列">
      <img src="${asset(`系列总览/${category}.jpg`)}" alt="${escapeHTML(category)}系列十款头像框总览" loading="lazy" decoding="async">
      <span class="series-info"><span class="series-index">${String(index + 1).padStart(2, "0")}</span><span><strong>${escapeHTML(category)}</strong><small>${escapeHTML(seriesCopy[category] || "十款主题头像框")}</small></span><svg><use href="#i-arrow"/></svg></span>
    </button>`).join("");
}

function openDetail(frame, trigger) {
  state.detail = frame;
  state.lastTrigger = trigger || document.activeElement;
  $("dialogImage").src = asset(previewPath(frame));
  $("dialogImage").alt = `${frame.name}头像框大图预览`;
  $("dialogKicker").textContent = `FRAME ${frame.id} · ${frame.category}`;
  $("dialogTitle").textContent = frame.name;
  $("dialogDescription").textContent = `${frame.material}与「${frame.layout_name}」构图相遇，以${frame.light_name}收拢主题细节。中央完整留空，适合叠加自己的头像。`;
  $("dialogMaterial").textContent = frame.material || "综合材质";
  $("dialogLayout").textContent = frame.layout_name || "完整方形";
  $("dialogLight").textContent = frame.light_name || "柔光";
  $("dialogLicense").textContent = "逐款资料见「图片来源.csv」；框体设计与网站工具为作者原创（CC BY 4.0 / MIT），内嵌图不另行授权。";
  $("dialogSource").href = frame.photo_source || "图片来源.csv";
  $("downloadPng").href = asset(pngPath(frame));
  $("downloadPng").setAttribute("download", `${frame.id}_${frame.name}.png`);
  $("downloadSvg").href = asset(svgPath(frame));
  $("downloadSvg").setAttribute("download", `${frame.id}_${frame.name}.svg`);
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("modal-open");
  $("closeDialog").focus();
}

function closeDetail() {
  if (dialog.open) dialog.close();
}

function findFrame(id) {
  return frames.find((frame) => frame.id === String(id).padStart(3, "0"));
}

function makeDemoCanvas() {
  const demo = document.createElement("canvas");
  demo.width = 1024;
  demo.height = 1024;
  const ctx = demo.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 1024, 1024);
  gradient.addColorStop(0, "#153f48");
  gradient.addColorStop(0.5, "#283450");
  gradient.addColorStop(1, "#5a304c");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.strokeStyle = "rgba(231, 201, 142, .32)";
  ctx.lineWidth = 3;
  for (let radius = 190; radius < 650; radius += 95) {
    ctx.beginPath();
    ctx.arc(520, 470, radius, Math.PI * 0.12, Math.PI * 1.45);
    ctx.stroke();
  }
  const glow = ctx.createRadialGradient(480, 390, 10, 480, 390, 330);
  glow.addColorStop(0, "rgba(137, 224, 197, .4)");
  glow.addColorStop(1, "rgba(137, 224, 197, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.fillStyle = "#eee8dc";
  ctx.beginPath();
  ctx.arc(512, 490, 235, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1c2940";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "250px Georgia";
  ctx.fillText("F", 512, 490);
  ctx.fillStyle = "rgba(245, 240, 229, .82)";
  ctx.font = "24px Consolas";
  ctx.fillText("YOUR PHOTO · YOUR FRAME", 512, 835);
  return demo;
}

const demoCanvas = makeDemoCanvas();

function drawCover(image) {
  const zoom = Number($("zoom").value) / 100;
  const scale = Math.max(1024 / image.width, 1024 / image.height) * zoom;
  const width = image.width * scale;
  const height = image.height * scale;
  const x = (1024 - width) / 2 + Number($("posX").value);
  const y = (1024 - height) / 2 + Number($("posY").value);
  context.drawImage(image, x, y, width, height);
}

function draw() {
  context.clearRect(0, 0, 1024, 1024);
  if (state.photo) drawCover(state.photo);
  else if (state.mode === "demo") context.drawImage(demoCanvas, 0, 0, 1024, 1024);
  if (state.frameImage) context.drawImage(state.frameImage, 0, 0, 1024, 1024);
}

function updateModeButtons() {
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.setAttribute("aria-pressed", String(!state.photo && button.dataset.mode === state.mode));
  });
}

function updateSelected(frame) {
  $("selectedId").textContent = `${frame.id} / 100`;
  $("selectedName").textContent = frame.name;
  $("selectedMeta").textContent = `${frame.category} · ${frame.material} · ${frame.layout_name}`;
  $("downloadFrame").href = asset(pngPath(frame));
  $("downloadFrame").setAttribute("download", `${frame.id}_${frame.name}.png`);
}

async function selectFrame(frame, options = {}) {
  if (!frame) return;
  state.selected = frame;
  const token = ++state.frameToken;
  updateSelected(frame);
  document.querySelectorAll("[data-card-id]").forEach((card) => card.classList.toggle("is-selected", card.dataset.cardId === frame.id));
  try {
    if (!frameCache.has(frame.id)) frameCache.set(frame.id, loadImage(pngPath(frame)));
    const image = await frameCache.get(frame.id);
    if (token !== state.frameToken) return;
    state.frameImage = image;
    draw();
  } catch (error) {
    frameCache.delete(frame.id);
    showToast(error.message);
  }
  if (options.scroll) {
    $("studio").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    showToast(`已选择 ${frame.id} · ${frame.name}`);
  }
}

function useFrame(frame) {
  if (dialog.open) dialog.close();
  selectFrame(frame, { scroll: true });
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function resetAdjustments() {
  $("zoom").value = 100;
  $("posX").value = 0;
  $("posY").value = 0;
  $("zoomOut").textContent = "100%";
  $("xOut").textContent = "0";
  $("yOut").textContent = "0";
  draw();
}

async function loadPhoto(file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("请选择 JPG、PNG、WebP 等图片文件。");
    return;
  }
  if (file.size > 25 * 1024 * 1024) {
    showToast("图片超过 25 MiB，请先压缩后再试戴。");
    return;
  }
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    state.photo = image;
    state.mode = "photo";
    resetAdjustments();
    updateModeButtons();
    $("fileStatus").textContent = `已载入：${file.name} · 仅在本地处理`;
    $("fileStatus").title = file.name;
    showToast("头像已载入，可以调整缩放与位置。");
  } catch {
    showToast("这张图片无法读取，请换一张常见格式的图片。");
  } finally {
    URL.revokeObjectURL(url);
    $("upload").value = "";
  }
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function downloadComposite() {
  draw();
  canvas.toBlob((blob) => {
    if (!blob) {
      showToast("图片生成失败，请重新选择头像框后再试。");
      return;
    }
    saveBlob(blob, `${state.selected.id}_${state.selected.name}_戴框头像.png`);
    showToast("戴框头像已生成，下载已开始。");
  }, "image/png");
}

$("categories").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});

$("frameGrid").addEventListener("click", (event) => {
  const detail = event.target.closest("[data-detail]");
  const use = event.target.closest("[data-use]");
  if (detail) openDetail(findFrame(detail.dataset.detail), detail);
  if (use) useFrame(findFrame(use.dataset.use));
});

$("seriesGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-series]");
  if (!button) return;
  setCategory(button.dataset.series, true);
  $("collection").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

document.querySelectorAll("[data-hero-id]").forEach((button) => {
  button.addEventListener("click", () => openDetail(findFrame(button.dataset.heroId), button));
});

$("search").addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  state.visible = PAGE_SIZE;
  renderGrid();
});
$("loadMore").addEventListener("click", () => {
  state.visible += PAGE_SIZE;
  renderGrid();
});
$("resetFilters").addEventListener("click", resetFilters);
$("closeDialog").addEventListener("click", closeDetail);
$("useDetail").addEventListener("click", () => useFrame(state.detail));
$("openSelected").addEventListener("click", (event) => openDetail(state.selected, event.currentTarget));
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDetail();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (state.lastTrigger?.isConnected) state.lastTrigger.focus({ preventScroll: true });
});

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.photo = null;
    state.mode = button.dataset.mode;
    $("upload").value = "";
    $("fileStatus").textContent = state.mode === "demo" ? "当前使用示例底图，可直接试戴。" : "当前为透明底图，导出时中央保持透明。";
    updateModeButtons();
    draw();
  });
});

$("upload").addEventListener("change", (event) => loadPhoto(event.target.files[0]));
const uploadZone = $("uploadZone");
["dragenter", "dragover"].forEach((type) => uploadZone.addEventListener(type, (event) => {
  event.preventDefault();
  uploadZone.classList.add("is-dragging");
}));
["dragleave", "drop"].forEach((type) => uploadZone.addEventListener(type, (event) => {
  event.preventDefault();
  uploadZone.classList.remove("is-dragging");
}));
uploadZone.addEventListener("drop", (event) => loadPhoto(event.dataTransfer.files[0]));

["zoom", "posX", "posY"].forEach((id) => {
  $(id).addEventListener("input", () => {
    $("zoomOut").textContent = `${$("zoom").value}%`;
    $("xOut").textContent = $("posX").value;
    $("yOut").textContent = $("posY").value;
    draw();
  });
});
$("resetAdjust").addEventListener("click", resetAdjustments);
$("resetPhoto").addEventListener("click", () => {
  state.photo = null;
  state.mode = "demo";
  $("upload").value = "";
  $("fileStatus").textContent = "当前使用示例底图，可直接试戴。";
  updateModeButtons();
  resetAdjustments();
  showToast("已还原为示例底图与默认位置。");
});
$("downloadComposite").addEventListener("click", downloadComposite);

function init() {
  if (frames.length !== 100) {
    $("frameGrid").innerHTML = "<p>图鉴数据未完整载入，请刷新页面重试。</p>";
    return;
  }
  renderGrid();
  renderSeries();
  updateModeButtons();
  resetAdjustments();
  selectFrame(frames[0]);
}

init();
