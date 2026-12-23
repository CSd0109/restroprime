/* ==========================================================================
   VOLTA PASTA HOUSE — Upgraded Interactive Motion & Order Slip Engine
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.VOLTA_DATA;
  const DISHES = DATA.dishes;
  const N = DISHES.length;
  const STEP = (Math.PI * 2) / N;
  const TWO_PI = Math.PI * 2;
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const URL_PARAMS = new URLSearchParams(window.location.search);
  const INITIAL_AUTOPLAY = URL_PARAMS.get("autoplay") !== "0" && !REDUCED_MOTION;

  const FLOAT_SLOTS = [
    { x: 18, y: 24, depth: 1.35, rot: -18, scale: 1.05 },
    { x: 82, y: 24, depth: 1.15, rot: 22, scale: 1.0 },
    { x: 26, y: 44, depth: 0.85, rot: 14, scale: 0.9 },
    { x: 74, y: 42, depth: 1.45, rot: -26, scale: 1.06 },
    { x: 31, y: 74, depth: 1.05, rot: -10, scale: 0.94 },
    { x: 70, y: 74, depth: 0.8, rot: 28, scale: 0.9 },
    { x: 50, y: 17, depth: 0.65, rot: -22, scale: 0.84 }
  ];

  /* DOM References */
  const root = document.documentElement;
  const headerEl = document.getElementById("site-header");
  const heroEl = document.getElementById("hero");
  const oilCanvas = document.getElementById("oil-canvas");
  const oilCtx = oilCanvas.getContext("2d");
  const giantWordEl = document.getElementById("giant-word");
  const ingredientLayerEl = document.getElementById("ingredient-layer");
  const boardStageEl = document.getElementById("board-stage");
  const boardImgEl = document.getElementById("olive-board-img");
  const plateRingEl = document.getElementById("plate-ring");
  const forkEl = document.getElementById("silver-fork");

  const boardCursorEl = document.getElementById("board-cursor");
  const boardCursorLabelEl = document.getElementById("board-cursor-label");

  const counterEl = document.getElementById("dish-counter");
  const eyebrowEl = document.getElementById("dish-eyebrow");
  const headlineEl = document.getElementById("dish-headline");
  const subnameEl = document.getElementById("dish-subname");
  const noteEl = document.getElementById("dish-note");
  const tagsEl = document.getElementById("dish-tags");
  const priceEl = document.getElementById("dish-price");
  const regionEl = document.getElementById("dish-region");
  const ingredientiEl = document.getElementById("dish-ingredienti");
  const addCurrentBtn = document.getElementById("add-current-btn");
  const seePlateBtn = document.getElementById("see-plate-btn");
  const tabsEl = document.getElementById("dish-tabs");
  const dragHintEl = document.getElementById("drag-hint");
  const autoplayBtn = document.getElementById("autoplay-toggle");
  const autoplayLabelEl = document.getElementById("autoplay-label");
  const prevBtn = document.getElementById("prev-dish");
  const nextBtn = document.getElementById("next-dish");

  const openTrayBtn = document.getElementById("open-tray-btn");
  const closeTrayBtn = document.getElementById("close-tray-btn");
  const trayBackdropEl = document.getElementById("tray-backdrop");
  const trayDrawerEl = document.getElementById("tray-drawer");
  const trayItemsEl = document.getElementById("tray-items");
  const trayCountEl = document.getElementById("tray-count");
  const trayTotalEl = document.getElementById("tray-total");
  const trayToReserveBtn = document.getElementById("tray-to-reserve");
  const attachedBannerEl = document.getElementById("attached-order-banner");
  const toastEl = document.getElementById("toast-pill");

  const menuStackEl = document.getElementById("menu-stack");
  const diningImgEl = document.getElementById("dining-room-img");
  const litHeadlineEl = document.getElementById("lit-headline");
  const passBeltEl = document.getElementById("pass-belt");
  const statsGridEl = document.getElementById("stats-grid");
  const orbitSectionEl = document.getElementById("orbit-table");
  const orbitWoodEl = document.querySelector(".orbit-wood-surface");
  const orbitPlatesEl = document.getElementById("orbit-plates");
  const reserveHoursEl = document.getElementById("reserve-hours");
  const footerDishesEl = document.getElementById("footer-dishes");

  /* State */
  let activeIndex = 0;
  let currentAngle = 0;
  let targetAngle = 0;
  let angularVelocity = 0;
  let isDragging = false;
  let pointerId = null;
  let dragStartX = 0;
  let dragLastX = 0;
  let dragLastTime = 0;
  let dragStartAngle = 0;
  let hasMovedDuringDrag = false;
  let wheelAccum = 0;
  let lastWheelSnap = 0;

  let autoplayEnabled = INITIAL_AUTOPLAY;
  let autoplayTimer = null;

  let pointerNormX = 0;
  let pointerNormY = 0;
  let smoothPtrX = 0;
  let smoothPtrY = 0;

  let cursorX = -120;
  let cursorY = -120;
  let smoothCurX = -120;
  let smoothCurY = -120;
  let cursorActive = false;

  let plateButtons = [];
  let tabButtons = [];
  let floatSlotsEls = [];
  let menuPanelEls = [];
  let litWordSpans = [];
  let orbitPlateEls = [];
  let statsAnimated = false;

  /* Table Order State: { [dishId]: qty } */
  const tableOrder = {};
  let toastTimeout = null;

  function parsePrice(str) {
    return Number(String(str).replace(/[^\d.]/g, "")) || 0;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  /* ------------------------------------------------------------------------
     TABLE ORDER SLIP DRAWER
     ------------------------------------------------------------------------ */
  function getOrderSummary() {
    let totalCount = 0;
    let totalCost = 0;
    const lines = [];
    DISHES.forEach((d) => {
      const q = tableOrder[d.id] || 0;
      if (q > 0) {
        totalCount += q;
        totalCost += q * parsePrice(d.price);
        lines.push({ dish: d, qty: q });
      }
    });
    return { totalCount, totalCost, lines };
  }

  function addPlateToTable(dishIdx) {
    const dish = DISHES[dishIdx];
    if (!dish) return;
    tableOrder[dish.id] = (tableOrder[dish.id] || 0) + 1;
    renderOrderSlip();
    showToast(`Added ${dish.word} (${dish.price}) to your table slip`);
  }

  function changePlateQty(dishId, delta) {
    const next = Math.max(0, (tableOrder[dishId] || 0) + delta);
    if (next === 0) delete tableOrder[dishId];
    else tableOrder[dishId] = next;
    renderOrderSlip();
  }

  function renderOrderSlip() {
    const { totalCount, totalCost, lines } = getOrderSummary();
    trayCountEl.textContent = String(totalCount);
    trayTotalEl.textContent = `€${totalCost}`;

    if (lines.length === 0) {
      trayItemsEl.innerHTML = `<div class="tray-empty">Your olive-wood board is waiting.<br/>Add any of the six plates to pre-order for your table.</div>`;
      attachedBannerEl.hidden = true;
      return;
    }

    trayItemsEl.innerHTML = lines
      .map(
        ({ dish, qty }) => `
        <div class="tray-item">
          <img src="${dish.plate}" alt="${dish.name}" />
          <div>
            <p class="tray-item-word">${dish.word}</p>
            <p class="tray-item-sub">${dish.price} · ${dish.pastaShape}</p>
          </div>
          <div class="tray-qty">
            <button type="button" data-qty-id="${dish.id}" data-qty-delta="-1" aria-label="Remove one ${dish.word}">−</button>
            <span>${qty}</span>
            <button type="button" data-qty-id="${dish.id}" data-qty-delta="1" aria-label="Add one ${dish.word}">+</button>
          </div>
        </div>
      `
      )
      .join("");

    const summaryText = lines.map(({ dish, qty }) => `${qty}× ${dish.word}`).join(" · ");
    attachedBannerEl.innerHTML = `<strong>ATTACHED TABLE ORDER (€${totalCost}):</strong><br/>${summaryText}`;
    attachedBannerEl.hidden = false;
  }

  function openTray() {
    trayBackdropEl.hidden = false;
    trayDrawerEl.classList.add("open");
    trayDrawerEl.setAttribute("aria-hidden", "false");
  }

  function closeTray() {
    trayBackdropEl.hidden = true;
    trayDrawerEl.classList.remove("open");
    trayDrawerEl.setAttribute("aria-hidden", "true");
  }

  function initOrderSlip() {
    openTrayBtn.addEventListener("click", openTray);
    closeTrayBtn.addEventListener("click", closeTray);
    trayBackdropEl.addEventListener("click", closeTray);
    addCurrentBtn.addEventListener("click", () => addPlateToTable(activeIndex));

    trayItemsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qty-id]");
      if (!btn) return;
      changePlateQty(btn.dataset.qtyId, Number(btn.dataset.qtyDelta));
    });

    trayToReserveBtn.addEventListener("click", () => {
      closeTray();
      document.getElementById("reserve").scrollIntoView({ behavior: "smooth" });
    });

    renderOrderSlip();
  }

  /* ------------------------------------------------------------------------
     1. UPGRADED CANVAS OLIVE-OIL POUR + GRAVITY DROPLETS ENGINE
     ------------------------------------------------------------------------ */
  const oilState = {
    active: false,
    progress: 0,
    colors: DISHES[0].theme.oil,
    columns: [],
    drops: [],
    width: 0,
    height: 0
  };

  function resizeOilCanvas() {
    const rect = heroEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    oilState.width = Math.max(1, rect.width);
    oilState.height = Math.max(1, rect.height);
    oilCanvas.width = Math.round(oilState.width * dpr);
    oilCanvas.height = Math.round(oilState.height * dpr);
    oilCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function triggerOilPour(colors) {
    if (REDUCED_MOTION) return;
    oilState.colors = colors;
    oilState.active = true;
    oilState.progress = 0;
    const count = Math.max(16, Math.min(28, Math.floor(oilState.width / 50)));
    oilState.columns = [];
    for (let i = 0; i <= count; i++) {
      const centerBias = 1 - Math.abs(i / count - 0.5) * 0.65;
      oilState.columns.push({
        speed: 0.78 + Math.random() * 0.64 + centerBias * 0.36,
        phase: Math.random() * TWO_PI,
        dripLen: 30 + Math.random() * 88,
        delay: Math.random() * 0.14
      });
    }
    // Spawn glossy falling olive-oil droplets ahead of the curtain
    oilState.drops = Array.from({ length: 14 }, () => ({
      x: Math.random() * oilState.width,
      y: -20 - Math.random() * 140,
      vy: 320 + Math.random() * 380,
      rx: 4 + Math.random() * 6,
      ry: 10 + Math.random() * 16,
      delay: Math.random() * 0.28
    }));
  }

  function renderOilPour(dt) {
    if (!oilState.active) return;
    oilState.progress += dt * 0.9;
    const p = oilState.progress;
    const w = oilState.width;
    const h = oilState.height;
    oilCtx.clearRect(0, 0, w, h);

    if (p >= 1.44) {
      oilState.active = false;
      return;
    }

    const alpha = p < 0.72 ? Math.min(1, p * 4.5) * 0.66 : Math.max(0, (1.44 - p) / 0.72) * 0.66;
    const cols = oilState.columns;
    const stepX = w / (cols.length - 1);

    for (let layer = 0; layer < 2; layer++) {
      const layerOffset = layer === 0 ? 0 : -26;
      const grad = oilCtx.createLinearGradient(0, 0, 0, h * 1.15);
      if (layer === 0) {
        grad.addColorStop(0, oilState.colors[0]);
        grad.addColorStop(0.52, oilState.colors[1]);
        grad.addColorStop(1, oilState.colors[2]);
      } else {
        grad.addColorStop(0, "rgba(255,255,255,0.52)");
        grad.addColorStop(0.5, oilState.colors[0]);
        grad.addColorStop(1, "rgba(255,255,255,0.12)");
      }

      oilCtx.save();
      oilCtx.globalAlpha = layer === 0 ? alpha : alpha * 0.48;
      oilCtx.fillStyle = grad;
      oilCtx.beginPath();
      oilCtx.moveTo(0, 0);

      const pts = [];
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        const localP = Math.max(0, p - c.delay);
        const eased = 1 - Math.pow(1 - Math.min(1.25, localP * c.speed), 2.2);
        const wave = Math.sin(localP * 5.2 + c.phase) * 14;
        const y = eased * (h * 1.18) + c.dripLen * Math.sin(Math.min(Math.PI, localP * 2.4)) + wave + layerOffset;
        pts.push({ x: i * stepX, y });
      }

      oilCtx.lineTo(0, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const midX = (pts[i].x + pts[i + 1].x) * 0.5;
        const midY = (pts[i].y + pts[i + 1].y) * 0.5;
        oilCtx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
      }
      oilCtx.lineTo(w, pts[pts.length - 1].y);
      oilCtx.lineTo(w, 0);
      oilCtx.closePath();
      oilCtx.fill();

      if (layer === 0) {
        oilCtx.fillStyle = "rgba(255,255,255,0.62)";
        for (let i = 1; i < pts.length - 1; i += 2) {
          const pt = pts[i];
          if (pt.y > 30 && pt.y < h + 20) {
            oilCtx.beginPath();
            oilCtx.ellipse(pt.x - 3, pt.y - 14, 4.5, 11, 0, 0, TWO_PI);
            oilCtx.fill();
          }
        }
      }
      oilCtx.restore();
    }

    // Gravity droplets
    oilCtx.save();
    oilCtx.globalAlpha = alpha * 0.85;
    oilState.drops.forEach((d) => {
      if (p < d.delay) return;
      d.vy += 680 * dt;
      d.y += d.vy * dt;
      if (d.y > -20 && d.y < h + 30) {
        oilCtx.fillStyle = oilState.colors[0];
        oilCtx.beginPath();
        oilCtx.ellipse(d.x, d.y, d.rx, d.ry, 0, 0, TWO_PI);
        oilCtx.fill();
        oilCtx.fillStyle = "rgba(255,255,255,0.65)";
        oilCtx.beginPath();
        oilCtx.ellipse(d.x - d.rx * 0.28, d.y - d.ry * 0.25, d.rx * 0.32, d.ry * 0.34, 0, 0, TWO_PI);
        oilCtx.fill();
      }
    });
    oilCtx.restore();
  }

  /* ------------------------------------------------------------------------
     2. SELF-FITTING ROLLING GIANT WORD (FLAWLESS KERNING)
     ------------------------------------------------------------------------ */
  let currentWordText = "";

  function fitGiantWord() {
    if (!giantWordEl.textContent) return;
    const availW = window.innerWidth * 0.92;
    const baseSize = 100;
    giantWordEl.style.fontSize = baseSize + "px";
    const measuredW = giantWordEl.scrollWidth || 1;
    const fitted = Math.min(window.innerHeight * 0.30, Math.max(54, (availW / measuredW) * baseSize));
    giantWordEl.style.fontSize = fitted + "px";
  }

  function renderGiantWord(nextWord, direction) {
    const prevWord = currentWordText;
    currentWordText = nextWord;

    if (!prevWord || REDUCED_MOTION) {
      giantWordEl.innerHTML = "";
      for (const ch of nextWord) {
        const slot = document.createElement("span");
        slot.className = "word-slot";
        const inner = document.createElement("span");
        inner.className = "word-char";
        inner.textContent = ch;
        slot.appendChild(inner);
        giantWordEl.appendChild(slot);
      }
      fitGiantWord();
      return;
    }

    giantWordEl.innerHTML = "";
    const chars = nextWord.split("");
    const oldChars = prevWord.split("");
    const enterFrom = direction >= 0 ? "108%" : "-108%";
    const leaveClass = direction >= 0 ? "leaving-up" : "leaving-down";

    chars.forEach((ch, i) => {
      const slot = document.createElement("span");
      slot.className = "word-slot";

      const newSpan = document.createElement("span");
      newSpan.className = "word-char";
      newSpan.textContent = ch;
      newSpan.style.transform = `translateY(${enterFrom})`;
      newSpan.style.opacity = "0";
      newSpan.style.transitionDelay = `${i * 34}ms`;

      const oldSpan = document.createElement("span");
      oldSpan.className = "word-char leaving-overlay";
      oldSpan.textContent = oldChars[i] || ch;
      oldSpan.style.transitionDelay = `${i * 34}ms`;

      slot.appendChild(newSpan);
      slot.appendChild(oldSpan);
      giantWordEl.appendChild(slot);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          oldSpan.classList.add(leaveClass);
          newSpan.style.transform = "translateY(0%)";
          newSpan.style.opacity = "1";
        });
      });

      setTimeout(() => {
        if (oldSpan.parentNode) oldSpan.remove();
      }, 720 + i * 34);
    });

    fitGiantWord();
  }

  /* ------------------------------------------------------------------------
     3. BURSTING & PARALLAX-FLOATING INGREDIENTS + HOVER SPOTLIGHT
     ------------------------------------------------------------------------ */
  function initFloatSlots() {
    ingredientLayerEl.innerHTML = "";
    floatSlotsEls = FLOAT_SLOTS.map((slot, idx) => {
      const el = document.createElement("div");
      el.className = "float-slot";
      el.style.left = slot.x + "%";
      el.style.top = slot.y + "%";
      el.dataset.depth = String(slot.depth);
      el.dataset.index = String(idx);
      ingredientLayerEl.appendChild(el);
      return el;
    });
  }

  function burstIngredients(dish) {
    const heroRect = heroEl.getBoundingClientRect();
    const plateCenterX = heroRect.width * 0.5;
    const plateCenterY = heroRect.height * 0.58;

    dish.ingredients.forEach((ingKey, idx) => {
      const slotEl = floatSlotsEls[idx];
      const slotCfg = FLOAT_SLOTS[idx];
      if (!slotEl || !slotCfg) return;

      const svgMarkup = DATA.ingredients[ingKey] || DATA.ingredients.basil;
      slotEl.innerHTML = "";
      slotEl.classList.remove("highlighted");

      const item = document.createElement("div");
      item.className = "float-item";
      item.innerHTML = svgMarkup;
      item.style.setProperty("--bob-dur", `${3.8 + (idx % 4) * 0.65}s`);
      item.style.setProperty("--bob-delay", `${idx * -0.45}s`);

      const slotX = (slotCfg.x / 100) * heroRect.width;
      const slotY = (slotCfg.y / 100) * heroRect.height;
      const dx = plateCenterX - slotX;
      const dy = plateCenterY - slotY;

      if (REDUCED_MOTION) {
        item.style.transform = `rotate(${slotCfg.rot}deg) scale(${slotCfg.scale})`;
        item.style.opacity = "1";
        slotEl.appendChild(item);
        return;
      }

      item.style.transition = "none";
      item.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.22) rotate(${slotCfg.rot - 95}deg)`;
      item.style.opacity = "0";
      slotEl.appendChild(item);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          item.style.transition = "";
          item.style.transitionDelay = `${idx * 42}ms`;
          item.style.transform = `translate3d(0, 0, 0) scale(${slotCfg.scale}) rotate(${slotCfg.rot}deg)`;
          item.style.opacity = "1";
          setTimeout(() => item.classList.add("idle-bob"), 820 + idx * 42);
        });
      });
    });
  }

  function highlightFloatSlot(idx, active) {
    const slot = floatSlotsEls[idx];
    if (!slot) return;
    slot.classList.toggle("highlighted", active);
  }

  /* ------------------------------------------------------------------------
     4. PLATE RING WITH PEEKING PLATE TOOLTIPS
     ------------------------------------------------------------------------ */
  function buildHeroElements() {
    plateRingEl.innerHTML = "";
    plateButtons = DISHES.map((dish, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ring-plate";
      btn.setAttribute("aria-label", `Turn board to ${dish.name}`);
      btn.innerHTML = `
        <span class="plate-peek-tag">${dish.index} · ${dish.word} ${dish.price}</span>
        <img src="${dish.plate}" alt="${dish.name}" draggable="false" />
      `;
      btn.addEventListener("click", (e) => {
        if (hasMovedDuringDrag) return;
        e.stopPropagation();
        pauseAutoplay();
        if (i !== activeIndex) goToDish(i);
      });
      plateRingEl.appendChild(btn);
      return btn;
    });

    tabsEl.innerHTML = "";
    tabButtons = DISHES.map((dish, i) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "dish-tab";
      tab.role = "tab";
      tab.textContent = `${dish.index} ${dish.word}`;
      tab.setAttribute("aria-selected", i === 0 ? "true" : "false");
      tab.addEventListener("click", () => {
        pauseAutoplay();
        goToDish(i);
      });
      tabsEl.appendChild(tab);
      return tab;
    });

    seePlateBtn.addEventListener("click", () => {
      const targetPanel = menuPanelEls[activeIndex];
      if (targetPanel) targetPanel.scrollIntoView({ behavior: "smooth" });
    });

    // Interactive hover spotlight on Ingredienti list
    ingredientiEl.addEventListener("mouseover", (e) => {
      const li = e.target.closest("li[data-ing-idx]");
      if (li) highlightFloatSlot(Number(li.dataset.ingIdx), true);
    });
    ingredientiEl.addEventListener("mouseout", (e) => {
      const li = e.target.closest("li[data-ing-idx]");
      if (li) highlightFloatSlot(Number(li.dataset.ingIdx), false);
    });
  }

  function updatePlateRingPositions() {
    const stageRect = boardStageEl.getBoundingClientRect();
    const isPhone = window.innerWidth <= 640;
    const rx = Math.min(stageRect.width * (isPhone ? 0.36 : 0.34), isPhone ? 142 : 250);
    const ry = rx * (isPhone ? 0.44 : 0.39);
    const centerYOffset = isPhone ? 12 : 16;

    const deg = (currentAngle * 180) / Math.PI;
    boardImgEl.style.transform = `rotate(${-deg}deg)`;

    plateButtons.forEach((btn, i) => {
      const theta = i * STEP - currentAngle;
      const x = Math.sin(theta) * rx;
      const y = Math.cos(theta) * ry + centerYOffset;
      const depth = (Math.cos(theta) + 1) * 0.5;

      const scale = 0.40 + Math.pow(depth, 1.25) * 0.62;
      const brightness = 0.58 + depth * 0.42;
      const opacity = 0.72 + depth * 0.28;
      const zIndex = Math.round(depth * 100);
      const plateSpin = -deg * 0.35;

      btn.style.zIndex = String(zIndex);
      btn.style.opacity = opacity.toFixed(3);
      btn.style.filter = `brightness(${brightness.toFixed(3)})`;
      btn.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)}) rotate(${plateSpin.toFixed(1)}deg)`;
      btn.classList.toggle("is-front", depth > 0.92);
    });
  }

  /* ------------------------------------------------------------------------
     5. DISH SWITCHING & PALETTE CROSS-FADE
     ------------------------------------------------------------------------ */
  function applyDishTheme(dish) {
    const t = dish.theme;
    root.style.setProperty("--bg", t.bg);
    root.style.setProperty("--bg-deep", t.bgDeep);
    root.style.setProperty("--ink", t.ink);
    root.style.setProperty("--ink-muted", t.inkMuted);
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--accent-contrast", t.accentContrast);
    root.style.setProperty("--word-color", t.wordColor);
    root.style.setProperty("--majolica", t.majolica);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", t.bg);
  }

  function swingFork() {
    if (REDUCED_MOTION) return;
    forkEl.classList.remove("swinging");
    void forkEl.offsetWidth;
    forkEl.classList.add("swinging");
  }

  function rollHeadline(dish) {
    counterEl.textContent = `${dish.index} / 0${N}`;
    eyebrowEl.textContent = dish.eyebrow;
    subnameEl.textContent = dish.name;
    noteEl.textContent = dish.shortNote;
    tagsEl.textContent = dish.tags;
    priceEl.textContent = dish.price;
    regionEl.textContent = dish.region;
    ingredientiEl.innerHTML = dish.ingredientList
      .map((item, idx) => `<li data-ing-idx="${idx}">${item}</li>`)
      .join("");

    const resPlate = document.getElementById("res-plate");
    if (resPlate) resPlate.value = dish.word;

    if (!headlineEl.textContent || REDUCED_MOTION) {
      headlineEl.textContent = dish.headline;
      return;
    }

    headlineEl.classList.add("roll-out");
    setTimeout(() => {
      headlineEl.classList.remove("roll-out");
      headlineEl.classList.add("roll-prep");
      headlineEl.textContent = dish.headline;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          headlineEl.classList.remove("roll-prep");
        });
      });
    }, 190);
  }

  function commitDish(index, direction, withPour) {
    const wrapped = ((index % N) + N) % N;
    activeIndex = wrapped;
    const dish = DISHES[wrapped];

    applyDishTheme(dish);
    renderGiantWord(dish.word, direction);
    rollHeadline(dish);
    burstIngredients(dish);
    if (withPour) {
      triggerOilPour(dish.theme.oil);
      swingFork();
    }

    tabButtons.forEach((tab, i) => {
      const isAct = i === wrapped;
      tab.classList.toggle("active", isAct);
      tab.setAttribute("aria-selected", isAct ? "true" : "false");
    });
  }

  function goToDish(targetIdx) {
    const normalizedCurrent = Math.round(currentAngle / STEP);
    let curMod = ((normalizedCurrent % N) + N) % N;
    let delta = targetIdx - curMod;
    if (delta > N / 2) delta -= N;
    if (delta < -N / 2) delta += N;

    targetAngle = (normalizedCurrent + delta) * STEP;
    angularVelocity = 0;
    commitDish(targetIdx, delta >= 0 ? 1 : -1, true);
  }

  function stepDish(delta) {
    const nextSlot = Math.round(targetAngle / STEP) + delta;
    targetAngle = nextSlot * STEP;
    angularVelocity = 0;
    const nextIdx = ((nextSlot % N) + N) % N;
    commitDish(nextIdx, delta, true);
  }

  /* ------------------------------------------------------------------------
     6. DRAG + FLING + SNAP + HORIZONTAL WHEEL + CUSTOM CURSOR + AUTOPLAY
     ------------------------------------------------------------------------ */
  function syncAutoplayUI() {
    autoplayBtn.setAttribute("aria-pressed", autoplayEnabled ? "true" : "false");
    autoplayLabelEl.textContent = autoplayEnabled ? "AUTO-TURN" : "PAUSED";
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
    if (autoplayEnabled && !REDUCED_MOTION) {
      autoplayTimer = setInterval(() => {
        if (!document.hidden && !isDragging && window.scrollY < window.innerHeight * 0.65) {
          stepDish(1);
        }
      }, 5200);
    }
  }

  function pauseAutoplay() {
    dragHintEl.classList.add("interacted");
    if (autoplayEnabled) {
      autoplayEnabled = false;
      syncAutoplayUI();
    }
  }

  function bindBoardInteractions() {
    autoplayBtn.addEventListener("click", () => {
      autoplayEnabled = !autoplayEnabled;
      syncAutoplayUI();
      showToast(autoplayEnabled ? "Board auto-turn resumed" : "Board auto-turn paused");
    });

    // Custom tactile DRAG / TURN cursor over the olive-wood board
    boardStageEl.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      cursorActive = true;
      cursorX = e.clientX;
      cursorY = e.clientY;
      smoothCurX = cursorX;
      smoothCurY = cursorY;
      boardCursorEl.classList.add("visible");
    });

    boardStageEl.addEventListener("pointerleave", () => {
      cursorActive = false;
      boardCursorEl.classList.remove("visible", "dragging");
      boardCursorLabelEl.textContent = "DRAG";
    });

    boardStageEl.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") {
        cursorX = e.clientX;
        cursorY = e.clientY;
      }
      if (!isDragging || e.pointerId !== pointerId) return;
      const now = performance.now();
      const totalDx = e.clientX - dragStartX;
      if (Math.abs(totalDx) > 8) hasMovedDuringDrag = true;

      const sensitivity = window.innerWidth <= 640 ? 0.0085 : 0.0055;
      currentAngle = dragStartAngle - totalDx * sensitivity;
      targetAngle = currentAngle;

      const dt = Math.max(8, now - dragLastTime);
      const stepDx = e.clientX - dragLastX;
      angularVelocity = (-stepDx * sensitivity) / (dt / 16.67);

      dragLastX = e.clientX;
      dragLastTime = now;
    });

    boardStageEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      pointerId = e.pointerId;
      dragStartX = e.clientX;
      dragLastX = e.clientX;
      dragLastTime = performance.now();
      dragStartAngle = currentAngle;
      angularVelocity = 0;
      hasMovedDuringDrag = false;
      boardStageEl.classList.add("dragging");
      boardCursorEl.classList.add("dragging");
      boardCursorLabelEl.textContent = "TURN";
      boardStageEl.setPointerCapture(pointerId);
      pauseAutoplay();
    });

    function endDrag(e) {
      if (!isDragging || (e && e.pointerId !== pointerId)) return;
      isDragging = false;
      boardStageEl.classList.remove("dragging");
      boardCursorEl.classList.remove("dragging");
      boardCursorLabelEl.textContent = "DRAG";
      try { boardStageEl.releasePointerCapture(pointerId); } catch (_) {}

      const projectedAngle = currentAngle + angularVelocity * 7.5;
      const snappedSlot = Math.round(projectedAngle / STEP);
      targetAngle = snappedSlot * STEP;
      const newIdx = ((snappedSlot % N) + N) % N;
      const dir = targetAngle >= dragStartAngle ? 1 : -1;
      if (newIdx !== activeIndex) commitDish(newIdx, dir, true);
      setTimeout(() => { hasMovedDuringDrag = false; }, 40);
    }

    boardStageEl.addEventListener("pointerup", endDrag);
    boardStageEl.addEventListener("pointercancel", endDrag);

    // Horizontal trackpad / Shift+Wheel board spin
    boardStageEl.addEventListener(
      "wheel",
      (e) => {
        const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
        if (!horiz) return;
        e.preventDefault();
        pauseAutoplay();
        wheelAccum += horiz;
        const now = performance.now();
        if (Math.abs(wheelAccum) > 65 && now - lastWheelSnap > 340) {
          stepDish(wheelAccum > 0 ? 1 : -1);
          wheelAccum = 0;
          lastWheelSnap = now;
        }
      },
      { passive: false }
    );

    prevBtn.addEventListener("click", () => { pauseAutoplay(); stepDish(-1); });
    nextBtn.addEventListener("click", () => { pauseAutoplay(); stepDish(1); });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeTray();
      if (e.target && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") { pauseAutoplay(); stepDish(1); }
      else if (e.key === "ArrowLeft") { pauseAutoplay(); stepDish(-1); }
      else if (e.key >= "1" && e.key <= String(N)) { pauseAutoplay(); goToDish(Number(e.key) - 1); }
    });

    heroEl.addEventListener("pointermove", (e) => {
      const rect = heroEl.getBoundingClientRect();
      pointerNormX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerNormY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });
    heroEl.addEventListener("pointerleave", () => { pointerNormX = 0; pointerNormY = 0; });

    syncAutoplayUI();
  }

  /* ------------------------------------------------------------------------
     7. BUILD LOWER SCROLL SECTIONS (WITH FLOATING PANEL INGREDIENTS)
     ------------------------------------------------------------------------ */
  function buildScrollSections() {
    menuStackEl.innerHTML = "";
    menuPanelEls = DISHES.map((dish, idx) => {
      const panel = document.createElement("article");
      panel.className = "menu-panel";
      panel.id = `panel-${dish.id}`;
      panel.style.setProperty("--panel-bg", dish.theme.panelBg);
      panel.style.setProperty("--panel-ink", dish.theme.panelInk);
      panel.style.setProperty("--panel-accent", dish.theme.panelAccent);
      panel.style.zIndex = String(10 + idx);

      const ingA = DATA.ingredients[dish.ingredients[0]] || "";
      const ingB = DATA.ingredients[dish.ingredients[1]] || "";
      const ingC = DATA.ingredients[dish.ingredients[2]] || "";

      panel.innerHTML = `
        <div class="panel-watermark" aria-hidden="true">${dish.word}</div>
        <div class="menu-panel-inner">
          <div class="panel-visual">
            <div class="panel-plate-frame">
              <div class="panel-float-ing pos-a" aria-hidden="true">${ingA}</div>
              <div class="panel-float-ing pos-b" aria-hidden="true">${ingB}</div>
              <div class="panel-float-ing pos-c" aria-hidden="true">${ingC}</div>
              <img class="panel-plate-img" src="${dish.plate}" alt="${dish.name}" loading="lazy" />
            </div>
          </div>
          <div class="panel-copy">
            <div class="panel-meta-top">${dish.index} / 0${N} · ${dish.word} · ${dish.region}</div>
            <h2 class="panel-word">${dish.word}</h2>
            <h3 class="panel-name">${dish.name}</h3>
            <p class="panel-story">${dish.story}</p>
            <div class="panel-price-row">
              <span class="panel-price-big">${dish.price}</span>
              <span class="panel-pairing">${dish.pastaShape} · ${dish.pairing}</span>
            </div>
            <div class="panel-cta-row">
              <button type="button" class="panel-pill-btn solid" data-add-dish="${idx}">+ ADD TO TABLE</button>
              <button type="button" class="panel-pill-btn" data-jump-dish="${idx}">TURN TO IT ↑</button>
            </div>
          </div>
        </div>
      `;
      menuStackEl.appendChild(panel);
      return panel;
    });

    menuStackEl.addEventListener("click", (e) => {
      const jumpBtn = e.target.closest("[data-jump-dish]");
      if (jumpBtn) {
        const idx = Number(jumpBtn.dataset.jumpDish);
        pauseAutoplay();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => goToDish(idx), 320);
        return;
      }
      const addBtn = e.target.closest("[data-add-dish]");
      if (addBtn) {
        addPlateToTable(Number(addBtn.dataset.addDish));
      }
    });

    litHeadlineEl.innerHTML = "";
    litWordSpans = DATA.diningQuote.split(" ").map((w) => {
      const span = document.createElement("span");
      span.className = "lit-word";
      span.textContent = w;
      litHeadlineEl.appendChild(span);
      return span;
    });

    const beltItems = [...DISHES, ...DISHES];
    passBeltEl.innerHTML = beltItems
      .map(
        (d, idx) => `
        <div class="pass-item" data-pass-dish="${idx % N}" title="Turn board to ${d.name}">
          <img src="${d.plate}" alt="${d.name}" loading="lazy" />
          <div class="pass-ticket" style="--ticket-accent: ${d.theme.bg}">
            <strong>${d.word} · ${d.price}</strong>
            <span>${d.ticket}</span>
          </div>
        </div>
      `
      )
      .join("");

    passBeltEl.addEventListener("click", (e) => {
      const item = e.target.closest("[data-pass-dish]");
      if (!item) return;
      const idx = Number(item.dataset.passDish);
      pauseAutoplay();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => goToDish(idx), 340);
    });

    statsGridEl.innerHTML = DATA.stats
      .map(
        (st, idx) => `
        <div class="stat-card">
          <div class="stat-num" data-stat-index="${idx}" data-target="${st.value}" data-suffix="${st.suffix}">0${st.suffix}</div>
          <div class="stat-label">${st.label}</div>
          <p class="stat-detail">${st.detail}</p>
        </div>
      `
      )
      .join("");

    orbitPlatesEl.innerHTML = "";
    orbitPlateEls = DISHES.map((dish, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "orbit-plate";
      wrap.title = dish.name;
      wrap.innerHTML = `<img src="${dish.plate}" alt="${dish.name}" loading="lazy" />`;
      wrap.addEventListener("click", () => {
        pauseAutoplay();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => goToDish(idx), 320);
      });
      orbitPlatesEl.appendChild(wrap);
      return wrap;
    });

    reserveHoursEl.innerHTML = DATA.brand.hours
      .map((h) => `<div class="hour-row"><span>${h.days}</span><span>${h.time}</span></div>`)
      .join("");

    footerDishesEl.innerHTML = DISHES.map(
      (d, idx) => `<li><button type="button" data-footer-dish="${idx}">${d.index} ${d.word}</button></li>`
    ).join("");

    footerDishesEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-footer-dish]");
      if (!btn) return;
      const idx = Number(btn.dataset.footerDish);
      pauseAutoplay();
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => goToDish(idx), 420);
    });
  }

  /* ------------------------------------------------------------------------
     8. SCROLL-DRIVEN SCENES
     ------------------------------------------------------------------------ */
  let orbitIdleAngle = 0;

  function updateScrollScenes() {
    const vh = window.innerHeight || 800;
    headerEl.classList.toggle("scrolled", window.scrollY > 40);

    for (let i = 0; i < menuPanelEls.length; i++) {
      const panel = menuPanelEls[i];
      const nextPanel = menuPanelEls[i + 1];
      const inner = panel.querySelector(".menu-panel-inner");
      const plateFrame = panel.querySelector(".panel-plate-frame");
      if (!nextPanel || !inner || !plateFrame) continue;

      const nextTop = nextPanel.getBoundingClientRect().top;
      const cover = Math.min(1, Math.max(0, 1 - nextTop / vh));

      if (!REDUCED_MOTION) {
        inner.style.transform = `scale(${(1 - cover * 0.06).toFixed(4)}) translateY(${(-cover * 26).toFixed(1)}px)`;
        inner.style.opacity = (1 - cover * 0.34).toFixed(3);
        plateFrame.style.transform = `translateY(${(-cover * 72).toFixed(1)}px) rotate(${(cover * 30).toFixed(1)}deg) scale(${(1 - cover * 0.2).toFixed(3)})`;
      }
    }

    const diningRect = document.querySelector(".dining-hero").getBoundingClientRect();
    const diningProg = Math.min(1, Math.max(0, (vh * 0.85 - diningRect.top) / (diningRect.height * 0.72)));
    if (!REDUCED_MOTION && diningImgEl) {
      diningImgEl.style.transform = `scale(${(1.04 + diningProg * 0.08).toFixed(4)})`;
    }
    const litCount = Math.floor(diningProg * (litWordSpans.length + 2));
    litWordSpans.forEach((span, idx) => span.classList.toggle("is-lit", idx < litCount));

    const orbitRect = orbitSectionEl.getBoundingClientRect();
    const orbitProg = (vh - orbitRect.top) / (vh + orbitRect.height);
    const baseOrbitAngle = orbitProg * Math.PI * 1.45 + orbitIdleAngle;
    const discRect = document.getElementById("orbit-table-disc").getBoundingClientRect();
    const orbitRadius = discRect.width * 0.365;

    if (orbitWoodEl) {
      orbitWoodEl.style.transform = `rotate(${((baseOrbitAngle * 180) / Math.PI).toFixed(1)}deg)`;
    }
    orbitPlateEls.forEach((el, idx) => {
      const a = baseOrbitAngle + idx * STEP;
      const x = Math.cos(a) * orbitRadius;
      const y = Math.sin(a) * orbitRadius;
      const spin = ((a * 180) / Math.PI) * 0.4;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${spin.toFixed(1)}deg)`;
    });

    if (!statsAnimated && orbitRect.top < vh * 0.78) {
      statsAnimated = true;
      animateStats();
    }
  }

  function animateStats() {
    const statEls = statsGridEl.querySelectorAll(".stat-num");
    const duration = REDUCED_MOTION ? 0 : 1200;
    const start = performance.now();

    function step(now) {
      const t = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      statEls.forEach((el) => {
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || "";
        el.textContent = `${Math.round(target * eased)}${suffix}`;
      });
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     9. DEMO RESERVATION FORM (INTEGRATED WITH TABLE ORDER SLIP)
     ------------------------------------------------------------------------ */
  function initReservationForm() {
    const form = document.getElementById("reserve-form");
    const confirmedEl = document.getElementById("reserve-confirmed");
    const dateInput = document.getElementById("res-date");
    const nameInput = document.getElementById("res-name");
    const plateSelect = document.getElementById("res-plate");
    const errEl = document.getElementById("form-error");
    const guestsValEl = document.getElementById("guests-val");

    const tomorrow = new Date(Date.now() + 86400000);
    dateInput.value = tomorrow.toISOString().split("T")[0];
    dateInput.min = new Date().toISOString().split("T")[0];

    let guests = 2;
    let selectedTime = "20:00";

    function renderGuests() {
      guestsValEl.textContent = `${guests} ${guests === 1 ? "Guest" : "Guests"}`;
    }
    document.getElementById("guests-dec").addEventListener("click", () => { guests = Math.max(1, guests - 1); renderGuests(); });
    document.getElementById("guests-inc").addEventListener("click", () => { guests = Math.min(8, guests + 1); renderGuests(); });

    const timePills = document.getElementById("time-pills");
    timePills.addEventListener("click", (e) => {
      const pill = e.target.closest(".choice-pill");
      if (!pill) return;
      timePills.querySelectorAll(".choice-pill").forEach((b) => b.classList.remove("active"));
      pill.classList.add("active");
      selectedTime = pill.dataset.value;
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const guestName = nameInput.value.trim();
      if (!guestName) {
        errEl.textContent = "Please enter your name to hold a table.";
        nameInput.focus();
        return;
      }
      errEl.textContent = "";
      const code = "VLT-" + Math.floor(1000 + Math.random() * 9000);
      const { totalCount, totalCost, lines } = getOrderSummary();
      const plateSummary =
        totalCount > 0
          ? lines.map(({ dish, qty }) => `${qty}× ${dish.word}`).join(", ") + ` (€${totalCost})`
          : plateSelect.value;

      document.getElementById("conf-heading").textContent = `A presto, ${guestName}.`;
      document.getElementById("conf-summary").innerHTML = `
        <div><dt>CONFIRMATION</dt><dd>${code}</dd></div>
        <div><dt>DATE &amp; TIME</dt><dd>${dateInput.value} · ${selectedTime}</dd></div>
        <div><dt>PARTY</dt><dd>${guests} ${guests === 1 ? "Guest" : "Guests"}</dd></div>
        <div><dt>PLATES</dt><dd>${plateSummary}</dd></div>
      `;
      form.hidden = true;
      confirmedEl.hidden = false;
    });

    document.getElementById("reset-reserve").addEventListener("click", () => {
      confirmedEl.hidden = true;
      form.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     10. MAIN ANIMATION LOOP
     ------------------------------------------------------------------------ */
  let lastFrameTime = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    if (!isDragging) {
      const diff = targetAngle - currentAngle;
      currentAngle += diff * Math.min(1, dt * 11.5);
      if (Math.abs(diff) < 0.0005) currentAngle = targetAngle;
    }

    updatePlateRingPositions();
    renderOilPour(dt);

    // Smooth pointer parallax on 7 floating ingredients
    smoothPtrX += (pointerNormX - smoothPtrX) * Math.min(1, dt * 6);
    smoothPtrY += (pointerNormY - smoothPtrY) * Math.min(1, dt * 6);
    floatSlotsEls.forEach((slotEl) => {
      const d = Number(slotEl.dataset.depth || 1);
      slotEl.style.setProperty("--px", `${(smoothPtrX * 20 * d).toFixed(1)}px`);
      slotEl.style.setProperty("--py", `${(smoothPtrY * 14 * d).toFixed(1)}px`);
    });

    // Smooth custom DRAG/TURN cursor follower
    if (cursorActive) {
      smoothCurX += (cursorX - smoothCurX) * Math.min(1, dt * 18);
      smoothCurY += (cursorY - smoothCurY) * Math.min(1, dt * 18);
      boardCursorEl.style.transform = `translate3d(${(smoothCurX - 35).toFixed(1)}px, ${(smoothCurY - 35).toFixed(1)}px, 0) scale(1)`;
    }

    if (!REDUCED_MOTION) orbitIdleAngle += dt * 0.08;
    updateScrollScenes();

    requestAnimationFrame(tick);
  }

  function init() {
    resizeOilCanvas();
    initFloatSlots();
    buildHeroElements();
    buildScrollSections();
    bindBoardInteractions();
    initOrderSlip();
    initReservationForm();

    commitDish(0, 1, false);
    setTimeout(() => triggerOilPour(DISHES[0].theme.oil), 260);

    window.addEventListener("resize", () => {
      resizeOilCanvas();
      fitGiantWord();
      updatePlateRingPositions();
    });

    requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
