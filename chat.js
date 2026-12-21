(() => {
  const LANG_KEY = "mashhura_lang";
  const MAX_CONTEXT = 20;

  const topicsByLevel = {
    A1: ["Greetings & Introductions", "Daily Routine", "Food & Ordering at a Cafe", "Family & Home", "Shopping & Prices"],
    A2: ["Weekend Plans", "Travel & Directions", "Hobbies & Movies", "Health & Visiting a Doctor", "Past Memories"],
    B1: ["Job Interview Practice", "Technology & Social Media", "Environment & Lifestyle", "Cultural Differences", "Learning Strategies"],
    B2: ["Remote Work & Productivity", "Artificial Intelligence in Daily Life", "Global Travel & Tourism", "Media Literacy", "Career Goals"],
    C1: ["Ethics of Automation", "Cross-Cultural Communication", "Urban Sustainability", "Leadership & Decision-Making", "Philosophy of Education"]
  };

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

  const i18n = window.I18N.translations;
  let lang = window.I18N.normalizeLang(storageGet(LANG_KEY, "uz"));
  let conversation = []; // Stores { role: "user" | "assistant", content: string }, capped to last 20 for API
  let isSending = false;
  let isListening = false;
  let recognition = null;

  // Elements
  const langSelect = document.getElementById("langSelect");
  const levelSelect = document.getElementById("chatLevelSelect");
  const topicSelect = document.getElementById("chatTopicSelect");
  const autoSpeakCheckbox = document.getElementById("chatAutoSpeak");
  const clearChatBtn = document.getElementById("clearChatBtn");
  const chatMessagesEl = document.getElementById("chatMessages");
  const chatSpeechNotice = document.getElementById("chatSpeechNotice");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMicBtn = document.getElementById("chatMicBtn");
  const chatSendBtn = document.getElementById("chatSendBtn");
  const toastEl = document.getElementById("toast");

  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function populateTopics() {
    const level = levelSelect.value || "A1";
    const topics = topicsByLevel[level] || topicsByLevel.A1;
    topicSelect.innerHTML = "";
    topics.forEach((topic) => {
      const opt = document.createElement("option");
      opt.value = topic;
      opt.textContent = topic;
      topicSelect.appendChild(opt);
    });
  }

  function appendMessageBubble(role, text) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${role === "user" ? "user" : "assistant"}`;

    const content = document.createElement("p");
    content.textContent = text;
    content.setAttribute("dir", "ltr");
    bubble.appendChild(content);

    if (role === "assistant") {
      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "btn btn-sm btn-secondary chat-speak-btn";
      speakBtn.textContent = "🔊";
      speakBtn.setAttribute("aria-label", "Listen");
      speakBtn.addEventListener("click", () => speakReply(text));
      bubble.appendChild(speakBtn);
    }

    chatMessagesEl.appendChild(bubble);
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  function speakReply(text) {
    if (!("speechSynthesis" in window) || !window.MashhuraSpeech) {
      showToast(i18n[lang]["pron.noSynth"]);
      return;
    }
    window.MashhuraSpeech.speakEnglish(text, null, () => {
      showToast(i18n[lang]["pron.noSynth"]);
    });
  }

  function resetConversation() {
    conversation = [];
    chatMessagesEl.innerHTML = "";
    const welcome = document.createElement("div");
    welcome.className = "chat-bubble assistant system-welcome";
    welcome.innerHTML = `<p>${i18n[lang]["chat.welcome"]}</p>`;
    chatMessagesEl.appendChild(welcome);
  }

  async function sendMessage(text) {
    const clean = (text || "").trim();
    if (!clean || isSending) return;

    isSending = true;
    chatSendBtn.disabled = true;
    chatInput.value = "";

    conversation.push({ role: "user", content: clean });
    if (conversation.length > MAX_CONTEXT) {
      conversation = conversation.slice(-MAX_CONTEXT);
    }
    appendMessageBubble("user", clean);

    const thinkingBubble = document.createElement("div");
    thinkingBubble.className = "chat-bubble assistant";
    thinkingBubble.innerHTML = `<p style="color: var(--text-secondary);">${i18n[lang]["chat.thinking"]}</p>`;
    chatMessagesEl.appendChild(thinkingBubble);
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          level: levelSelect.value,
          topic: topicSelect.value,
          messages: conversation.slice(-MAX_CONTEXT)
        })
      });

      const data = await res.json().catch(() => ({}));
      thinkingBubble.remove();

      if (!res.ok || !data.reply) {
        const errMsg = (data && data.error) || i18n[lang]["chat.error"];
        appendMessageBubble("assistant", errMsg);
      } else {
        conversation.push({ role: "assistant", content: data.reply });
        if (conversation.length > MAX_CONTEXT) {
          conversation = conversation.slice(-MAX_CONTEXT);
        }
        appendMessageBubble("assistant", data.reply);
        if (autoSpeakCheckbox.checked) {
          speakReply(data.reply);
        }
      }
    } catch (_) {
      thinkingBubble.remove();
      appendMessageBubble("assistant", i18n[lang]["chat.error"]);
    } finally {
      isSending = false;
      chatSendBtn.disabled = false;
    }
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(chatInput.value);
  });

  levelSelect.addEventListener("change", populateTopics);
  clearChatBtn.addEventListener("click", resetConversation);

  // Voice Input (Web Speech API SpeechRecognition)
  if (!SpeechRecognitionAPI) {
    chatSpeechNotice.style.display = "block";
    chatMicBtn.disabled = true;
  } else {
    chatMicBtn.addEventListener("click", () => {
      if (isListening && recognition) {
        recognition.stop();
        return;
      }

      recognition = new SpeechRecognitionAPI();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      isListening = true;
      chatMicBtn.classList.add("listening");
      chatMicBtn.textContent = i18n[lang]["pron.listeningBtn"];

      recognition.onresult = (event) => {
        const transcript =
          event.results && event.results[0] && event.results[0][0]
            ? event.results[0][0].transcript
            : "";
        if (transcript.trim()) {
          sendMessage(transcript);
        }
      };

      recognition.onerror = () => {
        showToast(i18n[lang]["pron.micError"]);
      };

      recognition.onend = () => {
        isListening = false;
        chatMicBtn.classList.remove("listening");
        chatMicBtn.textContent = i18n[lang]["chat.micBtn"];
      };

      try {
        recognition.start();
      } catch (_) {
        isListening = false;
        chatMicBtn.classList.remove("listening");
        chatMicBtn.textContent = i18n[lang]["chat.micBtn"];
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

    chatInput.placeholder = dict["chat.placeholder"];
    if (isListening) {
      chatMicBtn.textContent = dict["pron.listeningBtn"];
    }

    const welcomeEl = chatMessagesEl.querySelector(".system-welcome p");
    if (welcomeEl) welcomeEl.textContent = dict["chat.welcome"];
  }

  if (langSelect) {
    langSelect.addEventListener("change", () => applyLanguage(langSelect.value));
  }

  populateTopics();
  resetConversation();
  applyLanguage(lang);
})();
