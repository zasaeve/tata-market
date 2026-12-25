/* 沓沓日花｜市集花材價目
 * 要改品項、價格、顏色、花語：只改下面 FLOWERS 這一段。
 * price 是「單支」零售價（新台幣、整數）。unit 可改計價單位（例如桔梗用 "花朵"），沒寫就是「支」。
 */
"use strict";

/* 依 12/23 進貨（成本表「支出明細」，市集-水交社聖誕）定價：單支進價約 3～6 倍，取好找零的整數。
 * img: null 代表還沒有實拍照，頁面會顯示「實拍照準備中」的色塊。
 * 補照片：把照片放進 images/ 資料夾，再把 null 改成 "images/檔名.jpg"。 */
const W = "#F7F5EE";
const FLOWERS = [
  /* 現場彈性價：沒有列在網頁上的花，或依花況調整，現場選 40／60／80 */
  { id: "onsite", name: "現場花材", en: "Market Pick", cat: "配花", meaning: "", note: "依現場花況選價格",
    colors: [{ id: "p40", label: "40 元", swatch: "#E8E2D2", price: 40, img: null },
             { id: "p60", label: "60 元", swatch: "#D9CFB4", price: 60, img: null },
             { id: "p80", label: "80 元", swatch: "#C7B98F", price: 80, img: null }] },
  // 主花
  { id: "eryngium", name: "海膽紫薊", en: "Eryngium", cat: "主花", meaning: "讚賞",
    colors: [{ id: "blue", label: "藍紫", swatch: "#6F7FB0", price: 250, img: "images/eryngium.jpg" }] },          // 900/10支
  { id: "tulip", name: "白鬱金香", en: "White Tulip", cat: "主花", meaning: "純潔的愛、寬恕、新的開始",
    colors: [{ id: "white", label: "白", swatch: W, price: 180, img: "images/tulip-white.jpg" }] },          // 500/10支
  { id: "tweedia", name: "藍星花", en: "Tweedia", cat: "主花", meaning: "",
    colors: [{ id: "blue", label: "藍", swatch: "#A9CBEA", price: 180, img: "images/tweedia.jpg" }] },          // 500/10支
  { id: "lisianthus", name: "桔梗", en: "Lisianthus", cat: "主花", meaning: "優美、希望", unit: "花朵",
    colors: [{ id: "white", label: "白", swatch: W, price: 40, img: "images/lisianthus-white.jpg" },
      { id: "pink", label: "粉", swatch: "#F2BFAE", price: 40, img: "images/lisianthus-apricot.jpg" },
      { id: "purple", label: "紫", swatch: "#8B5BD0", price: 40, img: "images/lisianthus-purple.jpg" },
      { id: "red", label: "紅", swatch: "#A3174A", price: 40, img: "images/lisianthus-red.jpg" },
      { id: "bicolor", label: "白紫", swatch: "#6A3FB0", price: 40, img: "images/lisianthus-bicolor.jpg" }] },          // 白 500/20支、粉 600/20支、紅 200/10支、白紫 200/10支
  { id: "astrantia", name: "大星芹", en: "Astrantia", cat: "主花", meaning: "力量、守護、優雅",
    colors: [{ id: "white", label: "白綠", swatch: "#DDE5CF", price: 180, img: "images/astrantia.jpg" }] },          // 500/把，支數待確認
  { id: "carnation", name: "大康乃馨", en: "Carnation", cat: "主花", meaning: "純真而深刻的愛",
    colors: [{ id: "std", label: "白粉", swatch: "#F6DCE2", price: 100, img: "images/carnation.jpg" }] },          // 380/20支
  { id: "gerbera-daisy", name: "非洲菊", en: "Gerbera", cat: "主花", meaning: "希望、永遠向前",
    colors: [{ id: "white", label: "白", swatch: "#F7F5EE", price: 80, img: "images/gerbera-white.jpg" },
      { id: "yellow", label: "黃", swatch: "#F5D327", price: 80, img: "images/gerbera-yellow.jpg" },
      { id: "skin", label: "膚", swatch: "#F3B183", price: 80, img: "images/gerbera-pink.jpg" }] },          // 120/20支
  { id: "scabiosa", name: "松蟲草", en: "Scabiosa", cat: "主花", meaning: "愛、純粹、體貼",
    colors: [{ id: "std", label: "當日色", swatch: "#6E1F2A", price: 80, img: "images/scabiosa.jpg" }] },          // 50/10支（與小菊買一送一共 100）
  { id: "gerbera-curly", name: "捲捲太陽", en: "Curly Gerbera", cat: "主花", meaning: "希望、永遠向前",
    colors: [{ id: "std", label: "黃", swatch: "#F0D01E", price: 100, img: "images/gerbera-curly.jpg" }] },          // 150/10支
  { id: "thistle-mini", name: "迷你薊花", en: "Mini Eryngium", cat: "主花", meaning: "讚賞",
    colors: [{ id: "std", label: "當日色", swatch: "#7C8BB8", price: 100, img: null }] },          // 200/10支
  { id: "pingpong", name: "乒乓菊", en: "Ping Pong Mum", cat: "主花", meaning: "圓滿、純真",
    colors: [{ id: "pink", label: "粉", swatch: "#F2C6D2", price: 100, img: "images/pingpong-white.jpg" }] },          // 200/10支
  { id: "dahlia", name: "大理花", en: "Dahlia", cat: "主花", meaning: "優雅、華麗",
    colors: [{ id: "std", label: "黃橘", swatch: "#F5B921", price: 180, img: "images/dahlia.jpg" }] },          // 100/5支
  // 玫瑰
  { id: "pinkrose", name: "粉玫瑰", en: "Pink Rose", cat: "玫瑰", meaning: "感謝、優雅",
    colors: [{ id: "pink", label: "粉", swatch: "#F3B9C0", price: 100, img: "images/rose-pink.jpg" }] },          // 180/20支
  { id: "lilac-rose", name: "淡紫玫瑰", en: "Lilac Rose", cat: "玫瑰", meaning: "氣品、尊敬",
    colors: [{ id: "std", label: "淡紫", swatch: "#E6D3D6", price: 120, img: "images/rose-lilac.jpg" }] },          // 300/10支
  { id: "pinkrose-select", name: "精選粉玫瑰", en: "Select Pink Rose", cat: "玫瑰", meaning: "感謝、優雅",
    colors: [{ id: "std", label: "粉", swatch: "#F2BFA6", price: 300, img: "images/rose-pink-select.jpg" }] },          // 300/3支
  // 配花・葉材
  { id: "cedar", name: "雪松", en: "Cedar", cat: "配花", meaning: "",
    colors: [{ id: "green", label: "綠", swatch: "#8FA58A", price: 200, img: "images/cedar.jpg" }] },          // 340/6支
  { id: "woollybush", name: "羊毛松", en: "Woolly Bush", cat: "配花", meaning: "",
    colors: [{ id: "green", label: "綠", swatch: "#7F9A4A", price: 180, img: "images/woolly-bush.jpg" }] },          // 300/10支
  { id: "statice", name: "星辰花", en: "Statice", cat: "配花", meaning: "不變的心、永不褪色的記憶",
    colors: [{ id: "pinkpurple", label: "粉紫", swatch: "#B455AE", price: 150, img: "images/statice-pinkpurple.jpg" },
      { id: "pinkwhite", label: "粉白", swatch: "#DE8DB8", price: 150, img: "images/statice-pinkwhite.jpg" }] },          // 粉紫 200/5支、粉白 460/10支
  { id: "gypsophila", name: "迷你滿天星", en: "Million Stars", cat: "配花", meaning: "純潔、長久的愛",
    colors: [{ id: "white", label: "白", swatch: "#F7F5EE", price: 100, img: "images/gypsophila.jpg" }] },          // 500/20支，百萬之星
  { id: "silene", name: "小町草", en: "Silene", cat: "配花", meaning: "",
    colors: [{ id: "pink", label: "粉", swatch: "#F1C9D2", price: 80, img: "images/silene.jpg" }] },          // 400/20支
  { id: "crystal", name: "水晶花", en: "Crystal Flower", cat: "配花", meaning: "",
    colors: [{ id: "white", label: "白", swatch: "#F4F2EE", price: 80, img: "images/crystal-white.jpg" }] },          // 200/10支
  { id: "limonium", name: "卡斯比亞", en: "Caspia", cat: "配花", meaning: "不變的心、不變的誓言、永不褪色的記憶",
    colors: [{ id: "purple", label: "紫", swatch: "#A396D6", price: 80, img: "images/limonium.jpg" }] },          // 100/10支
  { id: "greenery", name: "大樺木葉", en: "Ruscus", cat: "配花", meaning: "無條件的守護、默默祝福",
    colors: [{ id: "green", label: "綠", swatch: "#9DBB3C", price: 50, img: "images/ruscus.jpg" }] },          // 假葉 100/10支
  { id: "chamomile-snowball", name: "雪球洋甘菊", en: "Snowball Chamomile", cat: "配花", meaning: "逆境中的力量、療癒你",
    colors: [{ id: "yellow", label: "黃白", swatch: "#F3D322", price: 100, img: "images/chamomile-snowball.jpg" }] },          // 450/15支
  { id: "dianthus-white", name: "深山櫻", en: "Dianthus", cat: "配花", meaning: "",
    colors: [{ id: "white", label: "白", swatch: "#F7F5EE", price: 60, img: "images/dianthus-white.jpg" }] },          // 120/10支（支數推估）
  { id: "spraymum", name: "小菊", en: "Spray Mum", cat: "配花", meaning: "高潔、好心情、元氣",
    colors: [{ id: "std", label: "當日色", swatch: "#C58DBE", price: 60, img: "images/spraymum.jpg" }] },          // 50/10支（與松蟲草買一送一共 100）
  { id: "gomphrena", name: "千日紅", en: "Gomphrena", cat: "配花", meaning: "不變的愛、永遠的愛",
    colors: [{ id: "std", label: "桃紅", swatch: "#C9285F", price: 60, img: "images/gomphrena.jpg" }] },          // 100/10支
  { id: "sea-lavender", name: "情人草", en: "Sea Lavender", cat: "配花", meaning: "",
    colors: [{ id: "std", label: "紫", swatch: "#B48CC8", price: 100, img: "images/sea-lavender.jpg" }] },          // 250/10支
  { id: "dianthus-green", name: "綠石竹", en: "Green Dianthus", cat: "配花", meaning: "愛、熱情、欣賞",
    colors: [{ id: "std", label: "綠", swatch: "#9BC25A", price: 180, img: "images/dianthus-green.jpg" }] },          // 300/5支
  { id: "craspedia", name: "金杖球", en: "Craspedia", cat: "配花", meaning: "",
    colors: [{ id: "yellow", label: "黃", swatch: "#D9B80F", price: 60, img: "images/craspedia.jpg" }] },          // 120/2把，支數待確認
  { id: "setaria", name: "狗尾草", en: "Foxtail", cat: "配花", meaning: "",
    colors: [{ id: "green", label: "綠", swatch: "#7C9A45", price: 60, img: "images/setaria.jpg" }] },          // 100/把，支數待確認
  { id: "solidago", name: "麒麟草", en: "Solidago", cat: "配花", meaning: "鼓勵、好運",
    colors: [{ id: "yellow", label: "黃", swatch: "#E5C33B", price: 60, img: "images/solidago.jpg" }] },          // 75/10支
];

/* 不是現場實拍的照片：頁面會在照片上標「示意圖」。
 * 有 url 的是 Wikimedia Commons 開放授權照片，頁尾會列出作者與授權；{} 是攤主提供的參考照。
 * 換成實拍照時，把這裡那一行刪掉即可。 */
const REF = {
  "images/pingpong-white.jpg": {},
  "images/scabiosa.jpg": {},
  "images/dianthus-green.jpg": {},
};

/* 市集結束後關閉：設定時間（台灣時間）後頁面只顯示「已結束」。null 代表不關閉。
 * 例：const CLOSE_AT = Date.parse("2026-12-20T19:00:00+08:00"); */
const CLOSE_AT = null;

/* 照著挑：點一下把整組花加進清單，仍以單支價格加總。
 * items 寫「花材 id:顏色 id」和支數；組合裡有花下架時，那一組會自動隱藏。 */
const COMBOS = [
  { name: "小確幸", items: [["gerbera-daisy:white", 1], ["greenery:green", 1]] },
  { name: "聖誕紅綠", items: [["redrose:red", 3], ["greenery:green", 1], ["limonium:purple", 1]] },
  { name: "冬日白", items: [["tulip:white", 1], ["lisianthus:white", 1], ["gypsophila:white", 1]] },
];

const CATS = ["全部", "主花", "玫瑰", "配花"];
const MAX_QTY = 99;
const STORE_KEY = "tata-market-cart-v1";

/* ---------- 資料凍結：頁面執行時無法被竄改 ---------- */
/* 依價格由低到高排列（同價格維持上面的順序），編號也跟著這個順序 */
const minPrice = f => Math.min(...f.colors.map(c => c.price));
FLOWERS.sort((a, b) => minPrice(a) - minPrice(b));
FLOWERS.forEach(f => { f.colors.forEach(Object.freeze); Object.freeze(f.colors); Object.freeze(f); });
Object.freeze(FLOWERS);
Object.values(REF).forEach(Object.freeze); Object.freeze(REF);

const byKey = new Map();
FLOWERS.forEach(f => f.colors.forEach(c => byKey.set(f.id + ":" + c.id, { f, c })));

/* ---------- 狀態 ---------- */
const cart = new Map();            // "flowerId:colorId" -> qty
const picked = new Map();          // flowerId -> 目前選的 colorId
let filter = "全部";

const fmt = n => n.toLocaleString("zh-TW") + " 元";
const clampQty = n => (Number.isInteger(n) && n > 0 ? Math.min(n, MAX_QTY) : 0);

function loadCart() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw || raw.length > 4000) return;
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) return;
    for (const [k, v] of Object.entries(data)) {
      const q = clampQty(v);
      if (byKey.has(k) && q) cart.set(k, q);   // 只接受清單內的品項與合理數量
    }
  } catch (e) { /* 無痕模式或被封鎖時略過 */ }
}
function saveCart() {
  try { window.localStorage.setItem(STORE_KEY, JSON.stringify(Object.fromEntries(cart))); } catch (e) { /* 略過 */ }
}

/* ---------- 小工具：只用 textContent 建立元素，不使用 innerHTML ---------- */
function el(tag, props, ...kids) {
  const n = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "text") n.textContent = v;
    else if (k === "class") n.className = v;
    else if (k === "on") for (const [ev, fn] of Object.entries(v)) n.addEventListener(ev, fn);
    else n.setAttribute(k, v);
  }
  for (const c of kids) if (c != null) n.append(c);
  return n;
}


/* ---------- 分類 ---------- */
const CAT_EN = { "全部": "ALL", "主花": "FOCAL", "玫瑰": "ROSES", "配花": "FILLER" };
function renderFilters() {
  const box = document.getElementById("filters");
  const used = CATS.filter(c => c === "全部" || FLOWERS.some(f => f.cat === c));   // 沒有花材的分類不顯示
  if (!used.includes(filter)) filter = "全部";
  box.replaceChildren(...used.map(c => el("button", {
    type: "button", class: "pill", "aria-pressed": String(c === filter),
    on: { click: () => { filter = c; renderFilters(); renderCombos(); renderGrid(); backToTop(); } }
  }, el("span", { class: "zh", text: c }))));
}

/* 換分類時，若已經往下滑，回到花材開頭（分類列固定在上方） */
function backToTop() {
  const bar = document.getElementById("filters");
  const start = document.getElementById("combos").parentElement;
  const y = start.getBoundingClientRect().top + window.scrollY - bar.offsetHeight - document.querySelector(".nav").offsetHeight;
  if (window.scrollY > y) window.scrollTo({ top: y, behavior: "auto" });
}

/* ---------- 照著挑 ---------- */
function addCombo(items, btn) {
  for (const [k, n] of items) cart.set(k, clampQty((cart.get(k) || 0) + n));
  saveCart(); renderGrid(); renderTotals(true);
  btn.textContent = "已加入";
  clearTimeout(btn._t);
  btn._t = setTimeout(() => { btn.textContent = "整組加入"; }, 1600);
}
function renderCombos() {
  const box = document.getElementById("combos");
  const list = COMBOS.filter(b => b.items.every(([k]) => byKey.has(k)));
  box.hidden = filter !== "全部" || !list.length;
  if (box.hidden) return;
  box.querySelector("ul").replaceChildren(...list.map(b => {
    const its = b.items.map(([k, n]) => ({ ...byKey.get(k), n }));
    const sum = its.reduce((t, x) => t + x.c.price * x.n, 0);
    const btn = el("button", { type: "button", class: "combo-add", "aria-label": "整組加入：" + b.name, text: "整組加入" });
    btn.addEventListener("click", () => addCombo(b.items, btn));
    return el("li", { class: "combo" },
      el("div", { class: "combo-pics", "aria-hidden": "true" }, ...its.map(x => el("div", { class: "thumb" }, photo(x.f, x.c)))),
      el("div", { class: "combo-t" },
        el("h3", { text: b.name }),
        el("p", { text: its.map(x => (x.f.colors.length > 1 ? x.c.label : "") + x.f.name + " " + x.n + (x.f.unit ? " " + x.f.unit : "")).join("、") })),
      el("b", { class: "num combo-p", text: fmt(sum) }),
      btn);
  }));
}

/* ---------- 卡片 ---------- */
function photo(f, c) {
  if (c.img) return el("img", { src: c.img, alt: f.name + "（" + c.label + "）" + (REF[c.img] ? "示意圖" : "實拍"), loading: "lazy", decoding: "async", width: "675", height: "900" });
  const note = f.note || "實拍照準備中";
  const box = el("div", { class: "noimg", role: "img", "aria-label": f.name + "，" + note },
    el("span", { class: "noimg-n", text: f.name }), el("span", { class: "noimg-t", text: note }));
  box.style.background = c.swatch;   // CSSOM 設定，不需 inline style 權限
  return box;
}

const unitOf = f => f.unit || "支";

function card(f, i) {
  const u = unitOf(f);
  const cid = picked.get(f.id) || f.colors[0].id;
  const c = f.colors.find(x => x.id === cid);
  const key = f.id + ":" + c.id;
  const qty = cart.get(key) || 0;

  const tiles = el("div", { class: "tiles", role: "radiogroup", "aria-label": f.name + " 顏色" },
    ...f.colors.map(x => {
      const inCart = cart.get(f.id + ":" + x.id) || 0;
      const sw = el("span", { class: "sw", "aria-hidden": "true" });
      sw.style.background = x.swatch;
      const b = el("button", {
        type: "button", class: "tile", role: "radio", "aria-checked": String(x.id === c.id),
        "aria-label": x.label + (inCart ? "，已選 " + inCart + " " + u : ""),
        on: { click: () => { picked.set(f.id, x.id); renderGrid(); } }
      }, sw, el("span", { text: x.label }));
      if (inCart) b.append(el("span", { class: "badge", "aria-hidden": "true", text: String(inCart) }));
      return b;
    }));

  const qtyBox = el("div", { class: "qty" },
    el("button", { type: "button", "aria-label": "減少一" + u + " " + f.name + c.label, disabled: qty ? null : "", on: { click: () => setQty(key, qty - 1) } }, "−"),
    el("output", { class: "num", "aria-live": "polite", "aria-label": f.name + c.label + " 數量", text: String(qty) }),
    el("button", { type: "button", class: "plus", "aria-label": "增加一" + u + " " + f.name + c.label, disabled: qty >= MAX_QTY ? "" : null, on: { click: () => setQty(key, qty + 1) } }, "＋")
  );

  return el("li", { class: "card" + (qty ? " on" : "") },
    el("div", { class: "arch sm" }, photo(f, c), REF[c.img] ? el("span", { class: "refbadge", text: "示意圖" }) : null),
    el("div", { class: "info" },
      el("span", { class: "idx", text: String(i + 1).padStart(2, "0") + " / " + CAT_EN[f.cat] }),
      el("h3", { class: "en", text: f.en }),
      el("p", { class: "zh", text: f.name }),
      f.meaning ? el("p", { class: "mean" }, el("span", { class: "tag", text: "花語" }), f.meaning) : null,
      f.colors.length > 1 ? tiles : null,
      el("div", { class: "buy" },
        el("p", { class: "price" }, el("span", { class: "num", text: c.price.toLocaleString("zh-TW") }), el("small", { text: " 元 / " + u })),
        qtyBox)
    )
  );
}

function renderGrid() {
  const list = FLOWERS.filter(f => filter === "全部" || f.cat === filter);
  document.getElementById("grid").replaceChildren(...list.map(f => card(f, FLOWERS.indexOf(f))));
}

/* ---------- 數量與總價 ---------- */
function setQty(key, n) {
  if (!byKey.has(key)) return;
  const q = clampQty(n);
  const before = cart.get(key) || 0;
  if (q) cart.set(key, q); else cart.delete(key);
  saveCart();
  renderGrid();
  renderTotals(q > before);
  if (document.getElementById("list").open) renderLines();
}

function totals() {
  let count = 0, total = 0;
  for (const [k, q] of cart) { const it = byKey.get(k); if (!it) continue; count += q; total += it.c.price * q; }
  return { count, total };
}

function renderTotals(bump) {
  const { count, total } = totals();
  document.getElementById("pillCount").textContent = String(count);
  document.getElementById("sumTotal").textContent = fmt(total);
  const pill = document.getElementById("openList");
  pill.classList.toggle("has", count > 0);
  if (bump) { pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump"); }
}

/* ---------- 清單抽屜 ---------- */
function renderLines() {
  const rows = [];
  for (const f of FLOWERS) for (const c of f.colors) {
    const key = f.id + ":" + c.id, q = cart.get(key);
    if (!q) continue;
    const thumb = el("div", { class: "thumb" }, photo(f, c));
    rows.push(el("li", { class: "ln" },
      thumb,
      el("div", null,
        el("div", { class: "t", text: f.name + "・" + c.label }),
        el("div", { class: "s", text: fmt(c.price) + " × " + q + (f.unit ? " " + f.unit : "") }),
        el("div", { class: "mini" },
          el("button", { type: "button", class: "chipbtn alt", "aria-label": "減少一" + unitOf(f) + " " + f.name, on: { click: () => setQty(key, q - 1) } }, "−"),
          el("button", { type: "button", class: "chipbtn", "aria-label": "增加一" + unitOf(f) + " " + f.name, on: { click: () => setQty(key, q + 1) } }, "＋"))),
      el("b", { class: "num lt", text: fmt(c.price * q) })
    ));
  }
  document.getElementById("lines").replaceChildren(...rows);
  const { count, total } = totals();
  document.getElementById("emptyNote").hidden = count > 0;
  document.getElementById("listCount").textContent = "共 " + count + " 件";
  document.getElementById("listTotal").textContent = fmt(total);
  document.getElementById("clearAll").disabled = !count;
}

/* ---------- 首屏拱門輪播（實拍照） ---------- */
function heroArch() {
  const box = document.getElementById("heroArch");
  const shots = [];
  FLOWERS.forEach(f => f.colors.forEach(c => { if (c.img && !REF[c.img]) shots.push({ src: c.img, alt: f.name }); }));
  const imgs = shots.map((s, i) => el("img", { src: s.src, alt: i === 0 ? "今日花材：" + s.alt : "", class: i === 0 ? "on" : null, loading: i < 2 ? "eager" : "lazy" }));
  box.replaceChildren(...imgs);
  if (imgs.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let n = 0, timer = 0, seen = true;
  const step = () => { imgs[n].classList.remove("on"); n = (n + 1) % imgs.length; imgs[n].classList.add("on"); };
  // 省電：拱門不在畫面上、或手機切到別的 App / 關螢幕時，輪播就停下來
  const sync = () => {
    const run = seen && !document.hidden;
    if (run && !timer) timer = setInterval(step, 3200);
    if (!run && timer) { clearInterval(timer); timer = 0; }
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(box);
  document.addEventListener("visibilitychange", sync);
  sync();
}

/* 省電：首屏大字、跑馬燈離開畫面就暫停動畫 */
function pauseOffscreen() {
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("off", !e.isIntersecting)));
  document.querySelectorAll(".hero, .ticker").forEach(n => io.observe(n));
}

function showClosed() {
  document.querySelectorAll("body > *").forEach(n => { n.hidden = true; });
  const box = el("main", { class: "closed" },
    el("b", { text: "沓沓日花 Chichi's flower" }),
    el("h1", { text: "本次市集已結束" }),
    el("p", { text: "謝謝你來市集找我們挑花。" }),
    el("p", { text: "下次市集見，也歡迎到 IG @chichis_flower 看看。" }));
  document.body.append(box);
  try { localStorage.removeItem(STORE_KEY); } catch (e) { /* 無痕模式等情況忽略 */ }
}

function isClosed() { return CLOSE_AT !== null && Date.now() >= CLOSE_AT; }

function init() {
  if (isClosed()) return showClosed();
  // 頁面一直開著跨過關閉時間：切回來時再檢查一次（結帳中不會突然消失）
  document.addEventListener("visibilitychange", () => { if (!document.hidden && isClosed()) location.reload(); });
  loadCart();
  heroArch();
  pauseOffscreen();
  renderFilters();
  renderCombos();
  renderGrid();
  renderTotals(false);
  const dlg = document.getElementById("list");
  document.getElementById("openList").addEventListener("click", () => { renderLines(); dlg.showModal(); });
  document.getElementById("closeList").addEventListener("click", () => dlg.close());
  document.getElementById("doneList").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  document.getElementById("clearAll").addEventListener("click", () => {
    cart.clear(); saveCart(); renderGrid(); renderTotals(false); renderLines();
    dlg.close();
  });
}

document.addEventListener("DOMContentLoaded", init);
