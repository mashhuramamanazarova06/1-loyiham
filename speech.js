(() => {
  const VOICE_KEY = "mashhura_voice_name";
  let cachedVoices = [];

  function getEnglishVoices() {
    if (!("speechSynthesis" in window)) return [];
    const all = window.speechSynthesis.getVoices();
    const enVoices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
    return enVoices.length > 0 ? enVoices : all;
  }

  function scoreVoice(voice) {
    const name = (voice.name || "").toLowerCase();
    const lang = (voice.lang || "").toLowerCase();
    let score = 0;
    if (name.includes("natural") || name.includes("neural")) score += 50;
    if (name.includes("online")) score += 30;
    if (name.includes("google us english") || name.includes("google uk english")) score += 40;
    if (name.includes("aria") || name.includes("jenny") || name.includes("guy") || name.includes("samantha")) score += 35;
    if (name.includes("microsoft") || name.includes("google")) score += 20;
    if (lang === "en-us") score += 10;
    if (lang === "en-gb") score += 8;
    if (name.includes("espeak") || name.includes("robot")) score -= 40;
    return score;
  }

  function pickBestVoice(voices) {
    if (!voices.length) return null;
    let savedName = "";
    try {
      savedName = localStorage.getItem(VOICE_KEY) || "";
    } catch (_) {}

    if (savedName) {
      const found = voices.find((v) => v.name === savedName);
      if (found) return found;
    }

    const sorted = [...voices].sort((a, b) => scoreVoice(b) - scoreVoice(a));
    return sorted[0];
  }

  function populateVoiceSelect(selectEl) {
    if (!selectEl || !("speechSynthesis" in window)) return;
    cachedVoices = getEnglishVoices();
    const best = pickBestVoice(cachedVoices);

    selectEl.innerHTML = "";
    if (cachedVoices.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "Standart ovoz";
      selectEl.appendChild(opt);
      return;
    }

    const sorted = [...cachedVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a));
    sorted.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.name;
      opt.textContent = `${v.name} (${v.lang})`;
      if (best && v.name === best.name) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }

  window.MashhuraSpeech = {
    initVoiceSelect(selectEl) {
      if (!selectEl) return;
      populateVoiceSelect(selectEl);
      if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = () => populateVoiceSelect(selectEl);
      }
      selectEl.addEventListener("change", () => {
        try {
          localStorage.setItem(VOICE_KEY, selectEl.value);
        } catch (_) {}
      });
    },

    speakEnglish(englishText, selectEl, onError) {
      const text = (englishText || "").trim();
      // O'zbekcha maxsus harflar bo'lsa inglizcha ovozda o'qimaslik
      if (!text || /[oʻgʻ']/.test(text.toLowerCase()) && /[\u0400-\u04FF]/.test(text)) {
        return;
      }
      if (!("speechSynthesis" in window)) {
        if (onError) onError();
        return;
      }

      window.speechSynthesis.cancel();
      const voices = getEnglishVoices();
      const utterance = new SpeechSynthesisUtterance(text);

      let chosen = null;
      if (selectEl && selectEl.value) {
        chosen = voices.find((v) => v.name === selectEl.value) || null;
      }
      if (!chosen) chosen = pickBestVoice(voices);

      if (chosen) {
        utterance.voice = chosen;
        utterance.lang = chosen.lang || "en-US";
      } else {
        utterance.lang = "en-US";
      }

      // Biroz sekinroq va tabiiyroq o'qish tezligi
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };
})();
