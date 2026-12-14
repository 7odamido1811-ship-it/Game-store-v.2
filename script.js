const STORAGE_KEYS = {
    SETTINGS: "neux_topup_settings_v2",
    ORDERS: "neux_topup_orders_v2",
    LAST_PLAYER: "neux_topup_last_player_v2",
    CATALOG: "neux_topup_catalog_v2",
    USER_PROFILE: "neux_topup_user_v2",
    DEV_UNLOCKED: "neux_topup_dev_unlocked_v2"
};

const DEFAULT_SETTINGS = {
    darkMode: true,
    accentId: "emerald",
    customColors: {
        accent: "",
        bg: "",
        surface: "",
        text: ""
    },
    showImages: true,
    showBadges: true,
    cardDensity: "comfortable",
    currency: "ج.م",
    soundAlert: true,
    rememberPlayer: true
};

const DEFAULT_USER = {
    loggedIn: false,
    name: "زائر NEUX",
    contact: "",
    avatar: ""
};

function safeGet(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function safeSet(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {}
}

let settings = { ...DEFAULT_SETTINGS, ...(safeGet(STORAGE_KEYS.SETTINGS, {}) || {}) };
if (!settings.customColors) settings.customColors = { ...DEFAULT_SETTINGS.customColors };
let orders = Array.isArray(safeGet(STORAGE_KEYS.ORDERS, [])) ? safeGet(STORAGE_KEYS.ORDERS, []) : [];
let catalog = loadCatalog();
let userProfile = { ...DEFAULT_USER, ...(safeGet(STORAGE_KEYS.USER_PROFILE, {}) || {}) };
let devUnlocked = false;
try {
    devUnlocked = sessionStorage.getItem(STORAGE_KEYS.DEV_UNLOCKED) === "1";
} catch {}

let selectedGameFilter = "all";
let searchQuery = "";
let activeSelection = null;
let currentOrderRecord = null;
let activeView = "store";

// عناصر DOM
const gameTabsEl = document.getElementById("gameTabs");
const gamesGridEl = document.getElementById("gamesGrid");
const offersGridEl = document.getElementById("offersGrid");
const paymentsGridEl = document.getElementById("paymentsGrid");
const offerCountdownEl = document.getElementById("offerCountdown");
const searchInputEl = document.getElementById("searchInput");
const clearSearchBtnEl = document.getElementById("clearSearchBtn");

// الشريط الجانبي والحساب
const openDrawerBtnEl = document.getElementById("openDrawerBtn");
const closeDrawerBtnEl = document.getElementById("closeDrawerBtn");
const drawerBackdropEl = document.getElementById("drawerBackdrop");
const sidebarDrawerEl = document.getElementById("sidebarDrawer");
const brandHomeBtnEl = document.getElementById("brandHomeBtn");
const bottomMoreBtnEl = document.getElementById("bottomMoreBtn");

const topAvatarBtnEl = document.getElementById("topAvatarBtn");
const topAvatarInitialEl = document.getElementById("topAvatarInitial");
const topAvatarImgEl = document.getElementById("topAvatarImg");
const drawerAvatarInitialEl = document.getElementById("drawerAvatarInitial");
const drawerAvatarImgEl = document.getElementById("drawerAvatarImg");
const drawerUserNameEl = document.getElementById("drawerUserName");
const drawerUserSubEl = document.getElementById("drawerUserSub");
const drawerAuthStatusEl = document.getElementById("drawerAuthStatus");
const drawerAccountBtnEl = document.getElementById("drawerAccountBtn");

const drawerOrdersLinkEl = document.getElementById("drawerOrdersLink");
const drawerSettingsLinkEl = document.getElementById("drawerSettingsLink");
const drawerProfileLinkEl = document.getElementById("drawerProfileLink");
const drawerDevLinkEl = document.getElementById("drawerDevLink");

// نافذة الحساب الشخصي
const accountModalEl = document.getElementById("accountModal");
const closeAccountBtnEl = document.getElementById("closeAccountBtn");
const modalAvatarInitialEl = document.getElementById("modalAvatarInitial");
const modalAvatarImgEl = document.getElementById("modalAvatarImg");
const modalUserPreviewNameEl = document.getElementById("modalUserPreviewName");
const profilePhotoInputEl = document.getElementById("profilePhotoInput");
const accountNameInputEl = document.getElementById("accountNameInput");
const accountContactInputEl = document.getElementById("accountContactInput");
const saveAccountBtnEl = document.getElementById("saveAccountBtn");
const logoutAccountBtnEl = document.getElementById("logoutAccountBtn");
const accountFeedbackEl = document.getElementById("accountFeedback");

// الدفع والفاتورة
const checkoutModalEl = document.getElementById("checkoutModal");
const closeCheckoutBtnEl = document.getElementById("closeCheckoutBtn");
const checkoutStepFormEl = document.getElementById("checkoutStepForm");
const checkoutStepRefEl = document.getElementById("checkoutStepRef");

const checkoutGameImgEl = document.getElementById("checkoutGameImg");
const checkoutGameNameEl = document.getElementById("checkoutGameName");
const checkoutPkgAmountEl = document.getElementById("checkoutPkgAmount");
const checkoutPkgPriceEl = document.getElementById("checkoutPkgPrice");
const playerInputLabelEl = document.getElementById("playerInputLabel");
const playerIdInputEl = document.getElementById("playerIdInput");
const paymentMethodSelectEl = document.getElementById("paymentMethodSelect");
const customerContactInputEl = document.getElementById("customerContactInput");
const generateRefBtnEl = document.getElementById("generateRefBtn");

const generatedRefCodeEl = document.getElementById("generatedRefCode");
const copyRefBtnEl = document.getElementById("copyRefBtn");
const copyFeedbackEl = document.getElementById("copyFeedback");
const recGameNameEl = document.getElementById("recGameName");
const recPkgAmountEl = document.getElementById("recPkgAmount");
const recPriceEl = document.getElementById("recPrice");
const recPlayerIdEl = document.getElementById("recPlayerId");
const recMethodEl = document.getElementById("recMethod");
const recStatusEl = document.getElementById("recStatus");
const backToFormBtnEl = document.getElementById("backToFormBtn");
const confirmPaidDemoBtnEl = document.getElementById("confirmPaidDemoBtn");

// الطلبات
const ordersModalEl = document.getElementById("ordersModal");
const openOrdersBtnEl = document.getElementById("openOrdersBtn");
const closeOrdersBtnEl = document.getElementById("closeOrdersBtn");
const ordersListEl = document.getElementById("ordersList");
const ordersCountBadgeEl = document.getElementById("ordersCountBadge");
const clearOrdersBtnEl = document.getElementById("clearOrdersBtn");

// الإعدادات والألوان
const settingsModalEl = document.getElementById("settingsModal");
const openSettingsBtnEl = document.getElementById("openSettingsBtn");
const closeSettingsBtnEl = document.getElementById("closeSettingsBtn");
const darkModeToggleEl = document.getElementById("darkModeToggle");
const colorSwatchesEl = document.getElementById("colorSwatches");
const customAccentInputEl = document.getElementById("customAccentInput");
const customBgInputEl = document.getElementById("customBgInput");
const customSurfaceInputEl = document.getElementById("customSurfaceInput");
const customTextInputEl = document.getElementById("customTextInput");
const showImagesToggleEl = document.getElementById("showImagesToggle");
const showBadgesToggleEl = document.getElementById("showBadgesToggle");
const cardDensitySelectEl = document.getElementById("cardDensitySelect");
const currencySelectEl = document.getElementById("currencySelect");
const soundAlertToggleEl = document.getElementById("soundAlertToggle");
const rememberPlayerToggleEl = document.getElementById("rememberPlayerToggle");
const exportDataBtnEl = document.getElementById("exportDataBtn");
const importDataInputEl = document.getElementById("importDataInput");
const resetSettingsBtnEl = document.getElementById("resetSettingsBtn");
const settingsFeedbackEl = document.getElementById("settingsFeedback");

// لوحة المطورين
const devModalEl = document.getElementById("devModal");
const closeDevBtnEl = document.getElementById("closeDevBtn");
const devLockBoxEl = document.getElementById("devLockBox");
const devToolsBoxEl = document.getElementById("devToolsBox");
const devPinInputEl = document.getElementById("devPinInput");
const unlockDevBtnEl = document.getElementById("unlockDevBtn");
const devAuthMsgEl = document.getElementById("devAuthMsg");

const newGameNameEl = document.getElementById("newGameName");
const newGameCurrencyEl = document.getElementById("newGameCurrency");
const newGameInputLabelEl = document.getElementById("newGameInputLabel");
const newGameBadgeEl = document.getElementById("newGameBadge");
const newGameImageEl = document.getElementById("newGameImage");
const addGameBtnEl = document.getElementById("addGameBtn");

const devGameSelectEl = document.getElementById("devGameSelect");
const newPkgAmountEl = document.getElementById("newPkgAmount");
const newPkgPriceEl = document.getElementById("newPkgPrice");
const addPkgBtnEl = document.getElementById("addPkgBtn");
const devPackagesManagerEl = document.getElementById("devPackagesManager");
const resetCatalogBtnEl = document.getElementById("resetCatalogBtn");
const devFeedbackEl = document.getElementById("devFeedback");

function cloneDefaultCatalog() {
    return JSON.parse(JSON.stringify(typeof GAMES_DATA !== "undefined" ? GAMES_DATA : []));
}

function loadCatalog() {
    const saved = safeGet(STORAGE_KEYS.CATALOG, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return cloneDefaultCatalog();
}

function saveCatalog() {
    safeSet(STORAGE_KEYS.CATALOG, catalog);
}

function saveSettings() {
    safeSet(STORAGE_KEYS.SETTINGS, settings);
}

function saveOrders() {
    safeSet(STORAGE_KEYS.ORDERS, orders);
    updateOrdersBadge();
}

function saveUserProfile() {
    safeSet(STORAGE_KEYS.USER_PROFILE, userProfile);
}

function updateOrdersBadge() {
    ordersCountBadgeEl.textContent = orders.length;
}

function formatPrice(price) {
    return `${price} ${settings.currency}`;
}

function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return `rgba(34, 197, 94, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function applySettingsToUI() {
    const root = document.documentElement;
    root.setAttribute("data-theme", settings.darkMode ? "dark" : "light");
    document.body.classList.toggle("compact-cards", settings.cardDensity === "compact");

    const colorObj = THEME_COLORS.find(c => c.id === settings.accentId) || THEME_COLORS[0];
    const activeAccent = settings.customColors.accent || colorObj.accent;
    root.style.setProperty("--accent", activeAccent);
    root.style.setProperty("--accent-soft", hexToRgba(activeAccent, 0.16));
    root.style.setProperty("--accent-glow", hexToRgba(activeAccent, 0.35));
    root.style.setProperty("--price-green", activeAccent);
    root.style.setProperty("--price-green-bg", hexToRgba(activeAccent, 0.14));

    if (settings.customColors.bg) {
        root.style.setProperty("--bg", settings.customColors.bg);
    } else {
        root.style.removeProperty("--bg");
    }
    if (settings.customColors.surface) {
        root.style.setProperty("--surface", settings.customColors.surface);
        root.style.setProperty("--surface-2", settings.customColors.surface);
    } else {
        root.style.removeProperty("--surface");
        root.style.removeProperty("--surface-2");
    }
    if (settings.customColors.text) {
        root.style.setProperty("--text", settings.customColors.text);
    } else {
        root.style.removeProperty("--text");
    }

    customAccentInputEl.value = activeAccent;
    customBgInputEl.value = settings.customColors.bg || (settings.darkMode ? "#050a07" : "#f1f5f3");
    customSurfaceInputEl.value = settings.customColors.surface || (settings.darkMode ? "#0b140f" : "#ffffff");
    customTextInputEl.value = settings.customColors.text || (settings.darkMode ? "#eef6f0" : "#0f172a");

    darkModeToggleEl.checked = settings.darkMode;
    showImagesToggleEl.checked = settings.showImages;
    showBadgesToggleEl.checked = settings.showBadges;
    cardDensitySelectEl.value = settings.cardDensity;
    currencySelectEl.value = settings.currency;
    soundAlertToggleEl.checked = settings.soundAlert;
    rememberPlayerToggleEl.checked = settings.rememberPlayer;

    renderColorSwatches();
    renderGamesGrid();
    renderOffersGrid();
}

function renderColorSwatches() {
    colorSwatchesEl.innerHTML = "";
    THEME_COLORS.forEach(color => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `swatch-btn ${settings.accentId === color.id && !settings.customColors.accent ? "active" : ""}`;
        btn.style.backgroundColor = color.accent;
        btn.title = color.name;
        btn.addEventListener("click", () => {
            settings.accentId = color.id;
            settings.customColors.accent = "";
            saveSettings();
            applySettingsToUI();
        });
        colorSwatchesEl.appendChild(btn);
    });
}

function renderProfileUI() {
    const initial = (userProfile.name || "N").trim().charAt(0).toUpperCase() || "N";
    topAvatarInitialEl.textContent = initial;
    drawerAvatarInitialEl.textContent = initial;
    modalAvatarInitialEl.textContent = initial;

    const hasAvatar = Boolean(userProfile.avatar);
    [
        [topAvatarImgEl, topAvatarInitialEl],
        [drawerAvatarImgEl, drawerAvatarInitialEl],
        [modalAvatarImgEl, modalAvatarInitialEl]
    ].forEach(([imgEl, initEl]) => {
        if (hasAvatar) {
            imgEl.src = userProfile.avatar;
            imgEl.classList.remove("hidden");
            initEl.classList.add("hidden");
        } else {
            imgEl.classList.add("hidden");
            initEl.classList.remove("hidden");
        }
    });

    drawerUserNameEl.textContent = userProfile.name || "زائر NEUX";
    drawerUserSubEl.textContent = userProfile.loggedIn
        ? (userProfile.contact || "عضو مسجل في NEUX")
        : "سجل دخولك لحفظ حسابك";
    drawerAuthStatusEl.textContent = userProfile.loggedIn ? "متصل" : "وضع الزائر";
    modalUserPreviewNameEl.textContent = userProfile.name || "زائر NEUX";
    accountNameInputEl.value = userProfile.loggedIn ? userProfile.name : "";
    accountContactInputEl.value = userProfile.contact || "";
}

function openDrawer() {
    drawerBackdropEl.classList.add("open");
    sidebarDrawerEl.classList.add("open");
}

function closeDrawer() {
    drawerBackdropEl.classList.remove("open");
    sidebarDrawerEl.classList.remove("open");
}

function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
    const targetId = viewName === "offers" ? "viewOffers" : viewName === "payments" ? "viewPayments" : "viewStore";
    document.getElementById(targetId).classList.add("active");

    document.querySelectorAll("[data-view]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === viewName);
    });
}

function renderTabs() {
    const tabs = [{ id: "all", name: "الكل" }, ...catalog.map(g => ({ id: g.id, name: g.name }))];
    gameTabsEl.innerHTML = "";
    tabs.forEach(tab => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `tab-btn ${selectedGameFilter === tab.id ? "active" : ""}`;
        btn.textContent = tab.name;
        btn.addEventListener("click", () => {
            selectedGameFilter = tab.id;
            renderTabs();
            renderGamesGrid();
        });
        gameTabsEl.appendChild(btn);
    });
}

function renderGamesGrid() {
    const q = searchQuery.trim().toLowerCase();
    const filteredGames = catalog.filter(game => {
        if (selectedGameFilter !== "all" && game.id !== selectedGameFilter) return false;
        if (!q) return true;
        const matchGame = game.name.toLowerCase().includes(q) || game.currency.toLowerCase().includes(q);
        const matchPkg = game.packages.some(p => p.amount.toLowerCase().includes(q));
        return matchGame || matchPkg;
    });

    if (filteredGames.length === 0) {
        gamesGridEl.innerHTML = `<p style="color:var(--muted)">لا توجد نتائج مطابقة لبحثك.</p>`;
        return;
    }

    gamesGridEl.innerHTML = "";
    filteredGames.forEach(game => {
        const card = document.createElement("article");
        card.className = "game-card";

        const mediaHtml = settings.showImages
            ? `
                <div class="game-media">
                    <img src="${game.image || ""}" alt="${game.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
                    <div class="game-media-fallback" style="display:none;">${game.name}</div>
                    ${settings.showBadges && game.badge ? `<span class="game-badge">${game.badge}</span>` : ""}
                </div>
            `
            : "";

        const packagesHtml = game.packages
            .map(pkg => `
                <button type="button" class="pkg-btn" data-game-id="${game.id}" data-pkg-id="${pkg.id}">
                    <span class="pkg-amount">${pkg.amount}</span>
                    <span class="pkg-price">${formatPrice(pkg.price)}</span>
                </button>
            `)
            .join("");

        card.innerHTML = `
            ${mediaHtml}
            <div class="game-body">
                <div class="game-title-row">
                    <h2>${game.name}</h2>
                    <span class="game-currency">${game.currency}</span>
                </div>
                <div class="packages-list">${packagesHtml}</div>
            </div>
        `;

        card.querySelectorAll(".pkg-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const pkg = game.packages.find(p => p.id === btn.dataset.pkgId);
                if (pkg) openCheckout(game, pkg);
            });
        });

        gamesGridEl.appendChild(card);
    });
}

function renderOffersGrid() {
    const list = typeof OFFERS_DATA !== "undefined" ? OFFERS_DATA : [];
    offersGridEl.innerHTML = "";
    list.forEach(offer => {
        const game = catalog.find(g => g.id === offer.gameId) || catalog[0];
        const card = document.createElement("article");
        card.className = "offer-card";
        card.innerHTML = `
            <div class="game-media">
                <img src="${game?.image || ""}" alt="${offer.title}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
                <div class="game-media-fallback" style="display:none;">${offer.title}</div>
                <span class="game-badge">${offer.tag}</span>
                <span class="offer-discount-tag">${offer.discount}</span>
            </div>
            <div class="game-body">
                <div class="game-title-row">
                    <h2>${offer.title}</h2>
                </div>
                <div style="font-size:14px;font-weight:700;">${offer.amount}</div>
                <div class="offer-prices">
                    <span class="pkg-price">${formatPrice(offer.price)}</span>
                    <span class="old-price">${formatPrice(offer.oldPrice)}</span>
                </div>
                <button type="button" class="primary-btn full-width offer-buy-btn">اطلب العرض الآن ⚡</button>
            </div>
        `;
        card.querySelector(".offer-buy-btn").addEventListener("click", () => {
            openCheckout(game, { id: offer.id, amount: offer.amount, price: offer.price });
        });
        offersGridEl.appendChild(card);
    });
}

function renderPaymentsGrid() {
    const list = typeof PAYMENT_METHODS !== "undefined" ? PAYMENT_METHODS : [];
    paymentsGridEl.innerHTML = list.map(pm => `
        <article class="payment-card">
            <div class="payment-head">
                <div class="payment-ico">${pm.icon}</div>
                <div>
                    <h4 style="font-size:15px;">${pm.name}</h4>
                    <p style="font-size:12px;color:var(--muted);">${pm.summary}</p>
                </div>
            </div>
            <div class="payment-meta">
                <span class="meta-chip">⏱️ ${pm.speed}</span>
                <span class="meta-chip">💎 ${pm.fee}</span>
            </div>
            <ul class="payment-steps">
                ${pm.steps.map((st, idx) => `<li><span class="step-num">${idx + 1}</span><span>${st}</span></li>`).join("")}
            </ul>
        </article>
    `).join("");
}

function startOfferCountdown() {
    let seconds = 6 * 3600 - 1;
    setInterval(() => {
        if (seconds <= 0) seconds = 6 * 3600 - 1;
        seconds--;
        const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
        const s = String(seconds % 60).padStart(2, "0");
        offerCountdownEl.textContent = `ينتهي العرض خلال: ${h}:${m}:${s}`;
    }, 1000);
}

function openCheckout(game, pkg) {
    activeSelection = { game, pkg };
    currentOrderRecord = null;

    checkoutStepFormEl.classList.remove("hidden");
    checkoutStepRefEl.classList.add("hidden");
    copyFeedbackEl.textContent = "";

    checkoutGameNameEl.textContent = game.name;
    checkoutPkgAmountEl.textContent = pkg.amount;
    checkoutPkgPriceEl.textContent = formatPrice(pkg.price);
    playerInputLabelEl.textContent = game.inputLabel;
    playerIdInputEl.placeholder = game.inputPlaceholder || "";

    if (settings.showImages && game.image) {
        checkoutGameImgEl.src = game.image;
        checkoutGameImgEl.style.display = "block";
    } else {
        checkoutGameImgEl.style.display = "none";
    }

    if (settings.rememberPlayer) {
        const savedMap = safeGet(STORAGE_KEYS.LAST_PLAYER, {});
        playerIdInputEl.value = savedMap[game.id] || "";
    } else {
        playerIdInputEl.value = "";
    }

    checkoutModalEl.classList.add("open");
    playerIdInputEl.focus();
}

function closeCheckout() {
    checkoutModalEl.classList.remove("open");
}

function generateReferenceCode() {
    const randomPart = Math.floor(100000 + Math.random() * 900000);
    const timePart = Date.now().toString().slice(-4);
    return `NEUX-${randomPart}${timePart}`;
}

function playBeepAlert() {
    if (!settings.soundAlert) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(760, ctx.currentTime);
        gain.gain.setValueAtTime(0.11, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
    } catch {}
}

generateRefBtnEl.addEventListener("click", () => {
    if (!activeSelection) return;
    const playerId = playerIdInputEl.value.trim();
    if (!playerId) {
        playerIdInputEl.focus();
        playerIdInputEl.style.borderColor = "var(--danger)";
        return;
    }
    playerIdInputEl.style.borderColor = "";

    const { game, pkg } = activeSelection;
    if (settings.rememberPlayer) {
        const savedMap = safeGet(STORAGE_KEYS.LAST_PLAYER, {});
        savedMap[game.id] = playerId;
        safeSet(STORAGE_KEYS.LAST_PLAYER, savedMap);
    }

    const refCode = generateReferenceCode();
    const record = {
        refCode,
        gameName: game.name,
        pkgAmount: pkg.amount,
        price: pkg.price,
        currency: settings.currency,
        playerId,
        method: paymentMethodSelectEl.value,
        contact: customerContactInputEl.value.trim(),
        status: "pending",
        createdAt: new Date().toLocaleString("ar-EG")
    };

    currentOrderRecord = record;
    orders.unshift(record);
    saveOrders();

    generatedRefCodeEl.textContent = refCode;
    recGameNameEl.textContent = record.gameName;
    recPkgAmountEl.textContent = record.pkgAmount;
    recPriceEl.textContent = `${record.price} ${record.currency}`;
    recPlayerIdEl.textContent = record.playerId;
    recMethodEl.textContent = record.method;
    recStatusEl.textContent = "بانتظار الدفع";
    recStatusEl.className = "status-pending";

    checkoutStepFormEl.classList.add("hidden");
    checkoutStepRefEl.classList.remove("hidden");
    playBeepAlert();
});

backToFormBtnEl.addEventListener("click", () => {
    checkoutStepRefEl.classList.add("hidden");
    checkoutStepFormEl.classList.remove("hidden");
});

confirmPaidDemoBtnEl.addEventListener("click", () => {
    if (!currentOrderRecord) return;
    currentOrderRecord.status = "paid";
    const found = orders.find(o => o.refCode === currentOrderRecord.refCode);
    if (found) found.status = "paid";
    saveOrders();
    recStatusEl.textContent = "تم تسجيل الدفع — جارٍ الشحن التلقائي";
    recStatusEl.className = "status-paid";
});

copyRefBtnEl.addEventListener("click", async () => {
    const code = generatedRefCodeEl.textContent.trim();
    try {
        await navigator.clipboard.writeText(code);
        copyFeedbackEl.textContent = "تم نسخ الرقم المرجعي بنجاح.";
    } catch {
        const ta = document.createElement("textarea");
        ta.value = code;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch {}
        document.body.removeChild(ta);
        copyFeedbackEl.textContent = `تم نسخ الرقم: ${code}`;
    }
});

closeCheckoutBtnEl.addEventListener("click", closeCheckout);
checkoutModalEl.addEventListener("click", e => {
    if (e.target === checkoutModalEl) closeCheckout();
});

function renderOrdersList() {
    if (orders.length === 0) {
        ordersListEl.innerHTML = `<p style="color:var(--muted)">لا توجد طلبات مسجلة حتى الآن.</p>`;
        return;
    }
    ordersListEl.innerHTML = orders
        .map(o => `
            <div class="order-item">
                <div class="order-item-top">
                    <span>${o.refCode}</span>
                    <span class="${o.status === "paid" ? "status-paid" : "status-pending"}">
                        ${o.status === "paid" ? "تم الدفع / شحن" : "بانتظار الدفع"}
                    </span>
                </div>
                <div>${o.gameName} — ${o.pkgAmount} (${o.price} ${o.currency})</div>
                <div style="color:var(--muted);font-size:12px;">الحساب: ${o.playerId} | ${o.createdAt}</div>
            </div>
        `)
        .join("");
}

openOrdersBtnEl.addEventListener("click", () => {
    renderOrdersList();
    ordersModalEl.classList.add("open");
});

closeOrdersBtnEl.addEventListener("click", () => ordersModalEl.classList.remove("open"));
ordersModalEl.addEventListener("click", e => {
    if (e.target === ordersModalEl) ordersModalEl.classList.remove("open");
});

clearOrdersBtnEl.addEventListener("click", () => {
    orders = [];
    saveOrders();
    renderOrdersList();
});

// الحساب الشخصي
function openAccountModal() {
    accountFeedbackEl.textContent = "";
    renderProfileUI();
    accountModalEl.classList.add("open");
}

topAvatarBtnEl.addEventListener("click", openAccountModal);
drawerAccountBtnEl.addEventListener("click", () => { closeDrawer(); openAccountModal(); });
drawerProfileLinkEl.addEventListener("click", () => { closeDrawer(); openAccountModal(); });
closeAccountBtnEl.addEventListener("click", () => accountModalEl.classList.remove("open"));
accountModalEl.addEventListener("click", e => {
    if (e.target === accountModalEl) accountModalEl.classList.remove("open");
});

profilePhotoInputEl.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        userProfile.avatar = String(reader.result || "");
        saveUserProfile();
        renderProfileUI();
        accountFeedbackEl.textContent = "تم تحديث صورة البروفايل بنجاح.";
    };
    reader.readAsDataURL(file);
});

saveAccountBtnEl.addEventListener("click", () => {
    const name = accountNameInputEl.value.trim();
    if (!name) {
        accountFeedbackEl.textContent = "اكتب اسمك أولاً.";
        return;
    }
    userProfile.loggedIn = true;
    userProfile.name = name;
    userProfile.contact = accountContactInputEl.value.trim();
    saveUserProfile();
    renderProfileUI();
    accountFeedbackEl.textContent = `أهلاً بك يا ${name}! تم حفظ حسابك.`;
});

logoutAccountBtnEl.addEventListener("click", () => {
    userProfile = { ...DEFAULT_USER };
    saveUserProfile();
    renderProfileUI();
    accountFeedbackEl.textContent = "تم تسجيل الخروج.";
});

// الإعدادات والألوان
function openSettingsModal() {
    settingsFeedbackEl.textContent = "";
    settingsModalEl.classList.add("open");
}

openSettingsBtnEl.addEventListener("click", openSettingsModal);
drawerSettingsLinkEl.addEventListener("click", () => { closeDrawer(); openSettingsModal(); });
closeSettingsBtnEl.addEventListener("click", () => settingsModalEl.classList.remove("open"));
settingsModalEl.addEventListener("click", e => {
    if (e.target === settingsModalEl) settingsModalEl.classList.remove("open");
});

darkModeToggleEl.addEventListener("change", () => {
    settings.darkMode = darkModeToggleEl.checked;
    settings.customColors.bg = "";
    settings.customColors.surface = "";
    settings.customColors.text = "";
    saveSettings();
    applySettingsToUI();
});

customAccentInputEl.addEventListener("input", e => {
    settings.customColors.accent = e.target.value;
    saveSettings();
    applySettingsToUI();
});

customBgInputEl.addEventListener("input", e => {
    settings.customColors.bg = e.target.value;
    saveSettings();
    applySettingsToUI();
});

customSurfaceInputEl.addEventListener("input", e => {
    settings.customColors.surface = e.target.value;
    saveSettings();
    applySettingsToUI();
});

customTextInputEl.addEventListener("input", e => {
    settings.customColors.text = e.target.value;
    saveSettings();
    applySettingsToUI();
});

showImagesToggleEl.addEventListener("change", () => {
    settings.showImages = showImagesToggleEl.checked;
    saveSettings();
    renderGamesGrid();
});

showBadgesToggleEl.addEventListener("change", () => {
    settings.showBadges = showBadgesToggleEl.checked;
    saveSettings();
    renderGamesGrid();
});

cardDensitySelectEl.addEventListener("change", () => {
    settings.cardDensity = cardDensitySelectEl.value;
    saveSettings();
    applySettingsToUI();
});

currencySelectEl.addEventListener("change", () => {
    settings.currency = currencySelectEl.value;
    saveSettings();
    renderGamesGrid();
    renderOffersGrid();
});

soundAlertToggleEl.addEventListener("change", () => {
    settings.soundAlert = soundAlertToggleEl.checked;
    saveSettings();
});

rememberPlayerToggleEl.addEventListener("change", () => {
    settings.rememberPlayer = rememberPlayerToggleEl.checked;
    saveSettings();
});

exportDataBtnEl.addEventListener("click", () => {
    const payload = { settings, orders, catalog, userProfile, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "neux-store-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    settingsFeedbackEl.textContent = "تم تصدير النسخة الاحتياطية.";
});

importDataInputEl.addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (data.settings) {
            settings = { ...DEFAULT_SETTINGS, ...data.settings };
            saveSettings();
        }
        if (Array.isArray(data.orders)) {
            orders = data.orders;
            saveOrders();
        }
        if (Array.isArray(data.catalog) && data.catalog.length > 0) {
            catalog = data.catalog;
            saveCatalog();
            renderTabs();
        }
        applySettingsToUI();
        renderOrdersList();
        settingsFeedbackEl.textContent = "تم استيراد البيانات بنجاح.";
    } catch {
        settingsFeedbackEl.textContent = "تعذر قراءة ملف النسخة الاحتياطية.";
    }
    e.target.value = "";
});

resetSettingsBtnEl.addEventListener("click", () => {
    settings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    saveSettings();
    applySettingsToUI();
    settingsFeedbackEl.textContent = "تمت إعادة ضبط الإعدادات والألوان للوضع الافتراضي.";
});

// لوحة المطورين (رمز المطور فارغ لتضعه بنفسك في data.js)
function syncDevVisibility() {
    devLockBoxEl.classList.toggle("hidden", devUnlocked);
    devToolsBoxEl.classList.toggle("hidden", !devUnlocked);
    if (devUnlocked) {
        populateDevGameSelect();
        renderDevPackagesManager();
    }
}

function populateDevGameSelect() {
    const prev = devGameSelectEl.value;
    devGameSelectEl.innerHTML = catalog
        .map(g => `<option value="${g.id}">${g.name} (${g.currency})</option>`)
        .join("");
    if (prev && catalog.some(g => g.id === prev)) {
        devGameSelectEl.value = prev;
    }
}

function renderDevPackagesManager() {
    const game = catalog.find(g => g.id === devGameSelectEl.value) || catalog[0];
    if (!game) {
        devPackagesManagerEl.innerHTML = `<p style="color:var(--muted)">لا توجد ألعاب.</p>`;
        return;
    }

    devPackagesManagerEl.innerHTML = game.packages
        .map(pkg => `
            <div class="dev-pkg-item">
                <span><strong>${pkg.amount}</strong></span>
                <div class="dev-pkg-controls">
                    <input type="number" class="dev-price-input" id="price-${game.id}-${pkg.id}" value="${pkg.price}" min="1" step="any">
                    <button type="button" class="mini-save-btn" data-save-pkg="${game.id}|${pkg.id}">حفظ</button>
                    <button type="button" class="mini-del-btn" data-del-pkg="${game.id}|${pkg.id}">حذف</button>
                </div>
            </div>
        `)
        .join("");

    devPackagesManagerEl.querySelectorAll("[data-save-pkg]").forEach(btn => {
        btn.addEventListener("click", () => {
            const [gameId, pkgId] = btn.dataset.savePkg.split("|");
            updatePkgPrice(gameId, pkgId);
        });
    });
    devPackagesManagerEl.querySelectorAll("[data-del-pkg]").forEach(btn => {
        btn.addEventListener("click", () => {
            const [gameId, pkgId] = btn.dataset.delPkg.split("|");
            deletePkg(gameId, pkgId);
        });
    });
}

function updatePkgPrice(gameId, pkgId) {
    const input = document.getElementById(`price-${gameId}-${pkgId}`);
    const newPrice = parseFloat(input.value);
    if (isNaN(newPrice) || newPrice <= 0) return;

    const game = catalog.find(g => g.id === gameId);
    const pkg = game && game.packages.find(p => p.id === pkgId);
    if (!pkg) return;

    pkg.price = newPrice;
    saveCatalog();
    renderGamesGrid();
    devFeedbackEl.textContent = `تم تحديث سعر ${pkg.amount} إلى ${formatPrice(newPrice)}.`;
}

function deletePkg(gameId, pkgId) {
    const game = catalog.find(g => g.id === gameId);
    if (!game) return;
    game.packages = game.packages.filter(p => p.id !== pkgId);
    saveCatalog();
    renderGamesGrid();
    renderDevPackagesManager();
    devFeedbackEl.textContent = "تم حذف الباقة.";
}

function openDevModal() {
    devAuthMsgEl.textContent = "";
    devFeedbackEl.textContent = "";
    syncDevVisibility();
    devModalEl.classList.add("open");
}

drawerDevLinkEl.addEventListener("click", () => { closeDrawer(); openDevModal(); });
closeDevBtnEl.addEventListener("click", () => devModalEl.classList.remove("open"));
devModalEl.addEventListener("click", e => {
    if (e.target === devModalEl) devModalEl.classList.remove("open");
});

unlockDevBtnEl.addEventListener("click", () => {
    const configuredPin = typeof DEV_PIN === "string" ? DEV_PIN.trim() : "";
    const enteredPin = devPinInputEl.value.trim();

    if (!configuredPin || enteredPin === configuredPin) {
        devUnlocked = true;
        try { sessionStorage.setItem(STORAGE_KEYS.DEV_UNLOCKED, "1"); } catch {}
        devPinInputEl.value = "";
        devAuthMsgEl.textContent = "";
        syncDevVisibility();
    } else {
        devAuthMsgEl.textContent = "رمز الدخول غير صحيح.";
    }
});

addGameBtnEl.addEventListener("click", () => {
    const name = newGameNameEl.value.trim();
    const currency = newGameCurrencyEl.value.trim() || "Coins";
    const inputLabel = newGameInputLabelEl.value.trim() || "Player ID";
    const badge = newGameBadgeEl.value.trim();
    const image = newGameImageEl.value.trim();

    if (!name) return;

    const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
    catalog.push({
        id,
        name,
        currency,
        inputLabel,
        inputPlaceholder: "أدخل بيانات الحساب",
        image,
        badge,
        packages: []
    });

    saveCatalog();
    renderTabs();
    renderGamesGrid();
    populateDevGameSelect();
    devGameSelectEl.value = id;
    renderDevPackagesManager();

    newGameNameEl.value = "";
    newGameCurrencyEl.value = "";
    newGameInputLabelEl.value = "";
    newGameBadgeEl.value = "";
    newGameImageEl.value = "";
    devFeedbackEl.textContent = `تمت إضافة لعبة ${name} — أضف لها باقات الآن.`;
});

addPkgBtnEl.addEventListener("click", () => {
    const game = catalog.find(g => g.id === devGameSelectEl.value);
    const amount = newPkgAmountEl.value.trim();
    const price = parseFloat(newPkgPriceEl.value);

    if (!game || !amount || isNaN(price) || price <= 0) return;

    game.packages.push({
        id: `${game.id}-${Date.now().toString().slice(-5)}`,
        amount,
        price
    });

    saveCatalog();
    renderGamesGrid();
    renderDevPackagesManager();

    newPkgAmountEl.value = "";
    newPkgPriceEl.value = "";
    devFeedbackEl.textContent = `تمت إضافة باقة ${amount} بسعر ${formatPrice(price)} للعبة ${game.name}.`;
});

devGameSelectEl.addEventListener("change", renderDevPackagesManager);

resetCatalogBtnEl.addEventListener("click", () => {
    catalog = cloneDefaultCatalog();
    saveCatalog();
    selectedGameFilter = "all";
    renderTabs();
    renderGamesGrid();
    populateDevGameSelect();
    renderDevPackagesManager();
    devFeedbackEl.textContent = "تمت استعادة الألعاب والأسعار الأصلية من data.js.";
});

// أحداث القائمة والتنقل والبحث
openDrawerBtnEl.addEventListener("click", openDrawer);
bottomMoreBtnEl.addEventListener("click", openDrawer);
closeDrawerBtnEl.addEventListener("click", closeDrawer);
drawerBackdropEl.addEventListener("click", closeDrawer);
brandHomeBtnEl.addEventListener("click", () => switchView("store"));
drawerOrdersLinkEl.addEventListener("click", () => {
    closeDrawer();
    renderOrdersList();
    ordersModalEl.classList.add("open");
});

document.querySelectorAll("[data-view]").forEach(btn => {
    btn.addEventListener("click", () => {
        switchView(btn.dataset.view);
        closeDrawer();
    });
});

searchInputEl.addEventListener("input", () => {
    searchQuery = searchInputEl.value;
    renderGamesGrid();
});

clearSearchBtnEl.addEventListener("click", () => {
    searchInputEl.value = "";
    searchQuery = "";
    renderGamesGrid();
});

// التشغيل الأولي
renderTabs();
renderPaymentsGrid();
applySettingsToUI();
renderProfileUI();
updateOrdersBadge();
startOfferCountdown();
