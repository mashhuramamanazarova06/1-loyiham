(() => {
  // Boshlang'ich mavjud promo-kodlar va chegirma foizlari
  const promoRegistry = {
    MASHHURA20: 20,
    TALABA15: 15,
    PRO2026: 25
  };

  const prefixes = ["MASHHURA", "PRO", "TALABA", "CODE", "SMART", "BONUS"];
  const discounts = [10, 15, 20, 25, 30, 35];

  let currentCode = "MASHHURA20";
  let currentDiscount = 20;

  const genCodeEl = document.getElementById("genCode");
  const genDiscountEl = document.getElementById("genDiscount");
  const generateBtn = document.getElementById("generateBtn");
  const copyBtn = document.getElementById("copyBtn");
  const activeCodesList = document.getElementById("activeCodesList");
  const calcForm = document.getElementById("calcForm");
  const priceInput = document.getElementById("priceInput");
  const codeInput = document.getElementById("codeInput");
  const calcResult = document.getElementById("calcResult");
  const toastEl = document.getElementById("toast");

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function renderActivePills() {
    activeCodesList.innerHTML = "";
    Object.entries(promoRegistry).forEach(([code, pct]) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "code-pill";
      pill.textContent = `${code} (-${pct}%)`;
      pill.addEventListener("click", () => {
        codeInput.value = code;
        showToast(`"${code}" kiritildi`);
      });
      activeCodesList.appendChild(pill);
    });
  }

  // Yangi promo-kod va chegirma foizini yaratish
  generateBtn.addEventListener("click", () => {
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const pct = discounts[Math.floor(Math.random() * discounts.length)];
    const suffix = Math.floor(10 + Math.random() * 90);
    const newCode = `${prefix}${suffix}`;

    promoRegistry[newCode] = pct;
    currentCode = newCode;
    currentDiscount = pct;

    genCodeEl.textContent = currentCode;
    genDiscountEl.textContent = `${currentDiscount}% chegirma`;
    renderActivePills();
    showToast(`Yangi kod yaratildi: ${currentCode} (-${currentDiscount}%)`);
  });

  // Kodni nusxalash
  copyBtn.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentCode).catch(() => {});
    }
    codeInput.value = currentCode;
    showToast(`Nusxalandi: ${currentCode}`);
  });

  // Narx va promo-kod bo'yicha chegirmali narxni hisoblash
  calcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawPrice = Number(priceInput.value);
    const enteredCode = codeInput.value.trim().toUpperCase();

    if (!Number.isFinite(rawPrice) || rawPrice <= 0) {
      calcResult.className = "calc-result show error";
      calcResult.textContent = "Xatolik: Iltimos, 0 dan katta to'g'ri narx kiriting.";
      return;
    }

    if (!enteredCode || !promoRegistry[enteredCode]) {
      calcResult.className = "calc-result show error";
      calcResult.textContent = `Xatolik: "${enteredCode || "bo'sh"}" noto'g'ri promo-kod! Mavjud kodlardan birini kiriting yoki yangisini yarating.`;
      return;
    }

    const discountPct = promoRegistry[enteredCode];
    const savedAmount = Math.round((rawPrice * discountPct) / 100);
    const finalPrice = rawPrice - savedAmount;

    calcResult.className = "calc-result show success";
    calcResult.innerHTML = `
      <div class="result-row">
        <span>Asl narx:</span>
        <span>${rawPrice.toLocaleString("en-US").replace(/,/g, " ")}</span>
      </div>
      <div class="result-row">
        <span>Chegirma (${enteredCode} • -${discountPct}%):</span>
        <span>-${savedAmount.toLocaleString("en-US").replace(/,/g, " ")}</span>
      </div>
      <div class="result-row">
        <span>Yakuniy narx:</span>
        <span>${finalPrice.toLocaleString("en-US").replace(/,/g, " ")}</span>
      </div>
    `;
  });

  renderActivePills();
})();
