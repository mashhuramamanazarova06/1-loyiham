(() => {
  const LANG_KEY = "mashhura_lang";
  const HISTORY_KEY = "mashhura_conversation_v1";
  const MAX_CONTEXT = 20;
  const MAX_CHARS = 500;

  function storageGet(key, fallback = "") {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function storageSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (_) {}
  }

  function loadSession() {
    try {
      const raw = storageGet(HISTORY_KEY, "");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && Array.isArray(parsed.messages) ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function saveSession() {
    storageSet(
      HISTORY_KEY,
      JSON.stringify({
        level: levelSelect.value,
        topic: topicSelect.value,
        seconds: elapsedSeconds,
        messages: conversation.slice(-MAX_CONTEXT)
      })
    );
  }

  const i18n = window.I18N.translations;
  let lang = window.I18N.normalizeLang(storageGet(LANG_KEY, "uz"));
  let conversation = [];
  let isSending = false;
  let isListening = false;
  let recognition = null;
  let elapsedSeconds = 0;
  let timerInterval = null;

  // Elements
  const langSelect = document.getElementById("langSelect");
  const levelSelect = document.getElementById("convLevelSelect");
  const topicSelect = document.getElementById("convTopicSelect");
  const autoSpeakCheckbox = document.getElementById("convAutoSpeak");
  const timerValEl = document.getElementById("convTimerVal");
  const newBtn = document.getElementById("convNewBtn");
  const finishBtn = document.getElementById("convFinishBtn");
  const messagesEl = document.getElementById("convMessages");
  const speechNotice = document.getElementById("convSpeechNotice");
  const summaryBox = document.getElementById("convSummaryBox");
  const summaryBody = document.getElementById("convSummaryBody");
  const quotaBadge = document.getElementById("convQuotaBadge");
  const lockBanner = document.getElementById("convLockBanner");
  const formEl = document.getElementById("convForm");
  const inputEl = document.getElementById("convInput");
  const micBtn = document.getElementById("convMicBtn");
  const sendBtn = document.getElementById("convSendBtn");
  const toastEl = document.getElementById("toast");

  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function formatTime(sec) {
    const mins = String(Math.floor(sec / 60)).padStart(2, "0");
    const rem = String(sec % 60).padStart(2, "0");
    return `${mins}:${rem}`;
  }

  function startTimer() {
    stopTimer();
    timerValEl.textContent = formatTime(elapsedSeconds);
    timerInterval = setInterval(() => {
      elapsedSeconds++;
      timerValEl.textContent = formatTime(elapsedSeconds);
      if (elapsedSeconds % 5 === 0) saveSession();
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  let activeCloudAudio = null;

  function fallbackBrowserSpeak(text) {
    if (!("speechSynthesis" in window) || !window.MashhuraSpeech) {
      return;
    }
    try {
      window.MashhuraSpeech.speakEnglish(text, { level: levelSelect.value, rate: 0.9 });
    } catch (_) {}
  }

  async function speakEnglish(text) {
    const clean = (text || "").trim();
    if (!clean) return;

    if (activeCloudAudio) {
      try {
        activeCloudAudio.pause();
        activeCloudAudio = null;
      } catch (_) {}
    }

    if (clean.length > 400) {
      fallbackBrowserSpeak(clean);
      return;
    }

    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: clean })
      });
      if (!res.ok) {
        fallbackBrowserSpeak(clean);
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      activeCloudAudio = audio;

      const cleanup = () => {
        URL.revokeObjectURL(url);
        if (activeCloudAudio === audio) activeCloudAudio = null;
      };

      audio.addEventListener("ended", cleanup, { once: true });
      audio.addEventListener(
        "error",
        () => {
          cleanup();
          fallbackBrowserSpeak(clean);
        },
        { once: true }
      );

      await audio.play();
    } catch (_) {
      fallbackBrowserSpeak(clean);
    }
  }

  function appendBubble(role, text, isError = false) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${role === "user" ? "user" : "assistant"}`;

    const p = document.createElement("p");
    p.textContent = text;
    p.setAttribute("dir", "ltr");
    p.style.whiteSpace = "pre-line";
    bubble.appendChild(p);

    if (role === "assistant" && !isError) {
      const spk = document.createElement("button");
      spk.type = "button";
      spk.className = "btn btn-sm btn-secondary chat-speak-btn";
      spk.textContent = "🔊";
      spk.setAttribute("aria-label", "Listen");
      spk.addEventListener("click", () => speakEnglish(text));
      bubble.appendChild(spk);
    }

    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function renderAllMessages() {
    messagesEl.innerHTML = "";
    const welcome = document.createElement("div");
    welcome.className = "chat-bubble assistant system-welcome";
    welcome.innerHTML = `<p>${i18n[lang]["chat.welcome"]}</p>`;
    messagesEl.appendChild(welcome);

    conversation.forEach((m) => appendBubble(m.role, m.content));
  }

  function showTypingIndicator() {
    const el = document.createElement("div");
    el.className = "chat-bubble assistant typing-bubble";
    el.innerHTML = `<span class="typing-dots" aria-label="Typing"><span></span><span></span><span></span></span>`;
    messagesEl.appendChild(el);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return el;
  }

  function updateQuotaUI() {
    if (!quotaBadge) return;
    const dict = i18n[lang];
    const isPrem = window.MashhuraAuth && window.MashhuraAuth.isPremium();
    if (isPrem) {
      quotaBadge.textContent = dict["gate.aiUnlimited"];
      if (lockBanner) lockBanner.style.display = "none";
      sendBtn.disabled = isSending;
      return;
    }
    const rem = window.MashhuraAuth ? window.MashhuraAuth.getRemainingAiMessages() : 5;
    const total = window.MashhuraAuth ? window.MashhuraAuth.FREE_AI_LIMIT : 5;
    quotaBadge.textContent = `${dict["gate.aiRemaining"]} ${rem} / ${total}`;
    const blocked = rem <= 0;
    if (lockBanner) lockBanner.style.display = blocked ? "flex" : "none";
    if (blocked) sendBtn.disabled = true;
  }

  function mapApiError(code, fallback) {
    const dict = i18n[lang];
    if (code === "MISSING_API_KEY") return dict["chat.errMissingKey"] || fallback;
    if (code === "PROVIDER_ERROR") return dict["chat.errProvider"] || fallback;
    if (code === "RATE_LIMIT") return dict["chat.errRateLimit"] || fallback;
    if (code === "FREE_LIMIT_REACHED") return dict["gate.aiLimitReached"] || fallback;
    return fallback || dict["chat.error"];
  }

  async function callChatApi(mode, messagesPayload) {
    const token = window.MashhuraAuth ? window.MashhuraAuth.getAccessToken() : "";
    const headers = { "Content-Type": "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;

    let res;
    try {
      res = await fetch("/api/chat", {
        method: "POST",
        headers,
        body: JSON.stringify({
          level: levelSelect.value,
          topic: topicSelect.value,
          uiLanguage: lang,
          mode,
          messages: messagesPayload.slice(-MAX_CONTEXT)
        })
      });
    } catch (_) {
      throw new Error(i18n[lang]["chat.errNetwork"] || i18n[lang]["chat.error"]);
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.reply) {
      if (data && data.code === "FREE_LIMIT_REACHED" && lockBanner) {
        lockBanner.style.display = "flex";
      }
      throw new Error(mapApiError(data && data.code, data && data.error));
    }
    return data.reply;
  }

  async function sendMessage(rawText) {
    const text = (rawText || "").trim();
    if (!text || isSending) return;
    if (window.MashhuraAuth && window.MashhuraAuth.getRemainingAiMessages() <= 0) {
      updateQuotaUI();
      return;
    }
    if (text.length > MAX_CHARS) {
      showToast(i18n[lang]["conv.charLimit"]);
      return;
    }

    isSending = true;
    sendBtn.disabled = true;
    finishBtn.disabled = true;
    inputEl.value = "";
    summaryBox.style.display = "none";

    conversation.push({ role: "user", content: text });
    if (conversation.length > MAX_CONTEXT) {
      conversation = conversation.slice(-MAX_CONTEXT);
    }
    saveSession();
    appendBubble("user", text);

    const typingEl = showTypingIndicator();
    try {
      const reply = await callChatApi("chat", conversation);
      typingEl.remove();

      conversation.push({ role: "assistant", content: reply });
      if (conversation.length > MAX_CONTEXT) {
        conversation = conversation.slice(-MAX_CONTEXT);
      }
      saveSession();
      appendBubble("assistant", reply);

      if (window.MashhuraAuth) {
        window.MashhuraAuth.recordLocalAiMessage();
      }
      updateQuotaUI();

      if (autoSpeakCheckbox.checked) {
        speakEnglish(reply);
      }
    } catch (err) {
      typingEl.remove();
      appendBubble("assistant", err.message || i18n[lang]["chat.error"], true);
    } finally {
      isSending = false;
      sendBtn.disabled = false;
      finishBtn.disabled = false;
    }
  }

  function startNewConversation() {
    conversation = [];
    elapsedSeconds = 0;
    summaryBox.style.display = "none";
    summaryBody.textContent = "";
    saveSession();
    renderAllMessages();
    startTimer();
  }

  async function finishConversation() {
    if (conversation.length === 0) {
      showToast(i18n[lang]["conv.needMessages"]);
      return;
    }
    if (isSending) return;

    stopTimer();
    isSending = true;
    sendBtn.disabled = true;
    finishBtn.disabled = true;

    const typingEl = showTypingIndicator();
    try {
      const summary = await callChatApi("summary", conversation);
      typingEl.remove();
      summaryBody.textContent = summary;
      summaryBox.style.display = "block";
    } catch (err) {
      typingEl.remove();
      showToast(err.message || i18n[lang]["chat.error"]);
    } finally {
      isSending = false;
      sendBtn.disabled = false;
      finishBtn.disabled = false;
    }
  }

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(inputEl.value);
  });

  newBtn.addEventListener("click", startNewConversation);
  finishBtn.addEventListener("click", finishConversation);
  levelSelect.addEventListener("change", saveSession);
  topicSelect.addEventListener("change", saveSession);

  // Voice Input: hide mic gracefully if SpeechRecognition is unsupported
  if (!SpeechRecognitionAPI) {
    micBtn.style.display = "none";
    speechNotice.style.display = "block";
  } else {
    micBtn.addEventListener("click", () => {
      if (isListening && recognition) {
        try {
          recognition.stop();
        } catch (_) {}
        return;
      }

      try {
        recognition = new SpeechRecognitionAPI();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        isListening = true;
        micBtn.classList.add("listening");
        micBtn.textContent = i18n[lang]["pron.listeningBtn"];

        recognition.onresult = (event) => {
          const transcript =
            event.results && event.results[0] && event.results[0][0]
              ? event.results[0][0].transcript
              : "";
          if (transcript.trim()) {
            sendMessage(transcript.trim().slice(0, MAX_CHARS));
          }
        };

        recognition.onerror = () => {
          showToast(i18n[lang]["pron.micError"]);
        };

        recognition.onend = () => {
          isListening = false;
          micBtn.classList.remove("listening");
          micBtn.textContent = i18n[lang]["chat.micBtn"];
        };

        recognition.start();
      } catch (_) {
        isListening = false;
        micBtn.classList.remove("listening");
        micBtn.textContent = i18n[lang]["chat.micBtn"];
        showToast(i18n[lang]["pron.micError"]);
      }
    });
  }

  function applyLanguage(newLang) {
    lang = window.I18N.normalizeLang(newLang);
    storageSet(LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "prs" ? "rtl" : "ltr";

    if (langSelect) langSelect.value = lang;

    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    inputEl.placeholder = dict["chat.placeholder"];
    if (isListening) micBtn.textContent = dict["pron.listeningBtn"];

    const welcomeEl = messagesEl.querySelector(".system-welcome p");
    if (welcomeEl) welcomeEl.textContent = dict["chat.welcome"];
    updateQuotaUI();
  }

  if (langSelect) {
    langSelect.addEventListener("change", () => applyLanguage(langSelect.value));
  }

  // Restore saved session from localStorage
  const saved = loadSession();
  if (saved) {
    if (saved.level && levelSelect.querySelector(`option[value="${saved.level}"]`)) {
      levelSelect.value = saved.level;
    }
    if (saved.topic && topicSelect.querySelector(`option[value="${saved.topic}"]`)) {
      topicSelect.value = saved.topic;
    }
    elapsedSeconds = Number(saved.seconds) || 0;
    conversation = saved.messages.slice(-MAX_CONTEXT);
  }

  window.addEventListener("mashhura:authchange", updateQuotaUI);

  renderAllMessages();
  applyLanguage(lang);
  updateQuotaUI();
  startTimer();
})();
