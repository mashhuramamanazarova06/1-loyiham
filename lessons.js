(() => {
  const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
  const LANG_KEY = "mashhura_lang";
  const PROGRESS_KEY = "mashhura_lessons_progress_v1";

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

  function loadProgress() {
    try {
      const raw = storageGet(PROGRESS_KEY, "");
      return raw ? JSON.parse(raw) || {} : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress() {
    storageSet(PROGRESS_KEY, JSON.stringify(progress));
  }

  const i18n = window.I18N.translations;
  const lessonsByLevel = window.LESSONS_DATA || {};
  let lang = window.I18N.normalizeLang(storageGet(LANG_KEY, "uz"));
  let activeLevel = "A1";
  let progress = loadProgress(); // { "A1-1": { done: true, score: 5, total: 5 }, ... }

  // Elements
  const langSelect = document.getElementById("langSelect");
  const lessonsListView = document.getElementById("lessonsListView");
  const lessonDetailView = document.getElementById("lessonDetailView");
  const levelProgressGrid = document.getElementById("levelProgressGrid");
  const levelTabs = document.getElementById("levelTabs");
  const lessonsCatalogGrid = document.getElementById("lessonsCatalogGrid");

  const backToCatalogBtn = document.getElementById("backToCatalogBtn");
  const detailLevelTag = document.getElementById("detailLevelTag");
  const detailTitle = document.getElementById("detailTitle");
  const detailVocabGrid = document.getElementById("detailVocabGrid");
  const detailReadListenBtn = document.getElementById("detailReadListenBtn");
  const detailReadingTitle = document.getElementById("detailReadingTitle");
  const detailReadingText = document.getElementById("detailReadingText");
  const detailExProgress = document.getElementById("detailExProgress");
  const detailExScore = document.getElementById("detailExScore");
  const detailExQuestion = document.getElementById("detailExQuestion");
  const detailExOptions = document.getElementById("detailExOptions");
  const detailExFeedback = document.getElementById("detailExFeedback");
  const detailExFeedbackText = document.getElementById("detailExFeedbackText");
  const detailExNextBtn = document.getElementById("detailExNextBtn");
  const detailSpeakingList = document.getElementById("detailSpeakingList");
  const markLessonDoneBtn = document.getElementById("markLessonDoneBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function getLessons(level) {
    return Array.isArray(lessonsByLevel[level]) ? lessonsByLevel[level] : [];
  }

  function renderProgressCards() {
    const dict = i18n[lang];
    levelProgressGrid.innerHTML = "";

    LEVELS.forEach((lvl) => {
      const list = getLessons(lvl);
      const total = list.length;
      const done = list.filter((l) => progress[l.id] && progress[l.id].done).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;

      const card = document.createElement("button");
      card.type = "button";
      card.className = `glass-card level-prog-card ${activeLevel === lvl ? "active" : ""}`;
      card.innerHTML = `
        <div class="level-prog-top">
          <strong>${lvl}</strong>
          <span>${total > 0 ? `${done} / ${total}` : dict["ls.comingSoon"]}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${pct}%;"></div>
        </div>
        <span class="level-prog-sub">${total > 0 ? `${pct}% ${dict["ls.completedWord"]}` : "0 / 0"}</span>
      `;
      card.addEventListener("click", () => {
        activeLevel = lvl;
        renderLevelTabs();
        renderProgressCards();
        renderLessonsList();
      });
      levelProgressGrid.appendChild(card);
    });
  }

  function renderLevelTabs() {
    levelTabs.innerHTML = "";
    LEVELS.forEach((lvl) => {
      const count = getLessons(lvl).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn ${activeLevel === lvl ? "active" : ""}`;
      btn.textContent = `${lvl} (${count})`;
      btn.addEventListener("click", () => {
        activeLevel = lvl;
        renderLevelTabs();
        renderProgressCards();
        renderLessonsList();
      });
      levelTabs.appendChild(btn);
    });
  }

  function renderLessonsList() {
    const dict = i18n[lang];
    const list = getLessons(activeLevel);
    lessonsCatalogGrid.innerHTML = "";

    if (list.length === 0) {
      lessonsCatalogGrid.innerHTML = `<div class="glass-card" style="padding: 24px; text-align: center; color: var(--text-secondary);">${dict["ls.emptyLevel"]}</div>`;
      return;
    }

    list.forEach((lesson, idx) => {
      const p = progress[lesson.id];
      const title = (lesson.title && (lesson.title[lang] || lesson.title.en)) || lesson.id;
      const card = document.createElement("article");
      card.className = "glass-card course-lesson-card";
      card.innerHTML = `
        <div class="lesson-left">
          <div class="lesson-num-box">${idx + 1}</div>
          <div>
            <h3 style="font-size: 1.05rem; margin-bottom: 4px;">${lesson.id} • ${title}</h3>
            <span class="lesson-meta">
              ${dict["ls.metaWords"]} • ${dict["ls.metaEx"]} • ${dict["ls.metaSpeak"]}
              ${p && p.done ? ` • ${dict.doneBadge} (${p.score}/${p.total})` : ""}
            </span>
          </div>
        </div>
        <span class="btn btn-sm btn-primary">${dict.openBtn}</span>
      `;
      card.addEventListener("click", () => openLessonDetail(activeLevel, lesson));
      lessonsCatalogGrid.appendChild(card);
    });
  }

  // Lesson Detail State
  let currentLesson = null;
  let currentLevel = "A1";
  let exIdx = 0;
  let exScore = 0;
  let activeWrongEx = null;

  function openLessonDetail(level, lesson) {
    currentLevel = level;
    currentLesson = lesson;
    exIdx = 0;
    exScore = 0;
    activeWrongEx = null;

    lessonsListView.style.display = "none";
    lessonDetailView.style.display = "block";
    renderLessonDetail();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderLessonDetail() {
    if (!currentLesson) return;
    const dict = i18n[lang];

    detailLevelTag.textContent = currentLesson.id;
    detailTitle.textContent =
      (currentLesson.title && (currentLesson.title[lang] || currentLesson.title.en)) || currentLesson.id;

    // 1. Vocabulary (10 words)
    detailVocabGrid.innerHTML = "";
    (currentLesson.vocabulary || []).forEach((w) => {
      const tr =
        (w.translations && (w.translations[lang] || w.translations.uz)) || "";
      const row = document.createElement("div");
      row.className = "ls-vocab-item";
      row.innerHTML = `
        <div>
          <strong dir="ltr">${w.en}</strong>
          ${tr ? `<span>${tr}</span>` : ""}
        </div>
      `;
      const spk = document.createElement("button");
      spk.type = "button";
      spk.className = "btn btn-sm btn-secondary";
      spk.textContent = "🔊";
      spk.setAttribute("aria-label", "Listen");
      spk.addEventListener("click", () => {
        if (window.MashhuraSpeech) {
          window.MashhuraSpeech.speakEnglish(w.en, null, () => showToast(dict["pron.noSynth"]));
        }
      });
      row.appendChild(spk);
      detailVocabGrid.appendChild(row);
    });

    // 2. Reading
    detailReadingTitle.textContent = (currentLesson.reading && currentLesson.reading.title) || "";
    detailReadingText.textContent = (currentLesson.reading && currentLesson.reading.text) || "";

    // 3. Exercises
    renderExercise();

    // 4. Speaking Tasks
    renderSpeakingTasks();
  }

  detailReadListenBtn.addEventListener("click", () => {
    if (!currentLesson || !currentLesson.reading) return;
    if (!("speechSynthesis" in window) || !window.MashhuraSpeech) {
      showToast(i18n[lang]["pron.noSynth"]);
      return;
    }
    window.MashhuraSpeech.speakEnglish(currentLesson.reading.text, null, () => {
      showToast(i18n[lang]["pron.noSynth"]);
    });
  });

  function advanceExercise() {
    if (!currentLesson) return;
    const total = currentLesson.exercises.length;
    activeWrongEx = null;
    if (exIdx < total - 1) {
      exIdx++;
      renderExercise();
    } else {
      progress[currentLesson.id] = { done: true, score: exScore, total };
      saveProgress();
      showToast(i18n[lang]["ls.doneSaved"]);
      renderProgressCards();
    }
  }

  function renderExercise() {
    if (!currentLesson) return;
    const list = currentLesson.exercises || [];
    const total = list.length;
    if (total === 0) return;

    const q = list[exIdx];
    activeWrongEx = null;
    detailExFeedback.style.display = "none";
    detailExProgress.textContent = `${exIdx + 1} / ${total}`;
    detailExScore.textContent = `${exScore} / ${total}`;
    detailExQuestion.textContent = q.q;
    detailExOptions.innerHTML = "";

    q.opts.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const all = detailExOptions.querySelectorAll(".quiz-opt");
        all.forEach((b, i) => {
          b.disabled = true;
          if (i === q.ans) b.classList.add("correct");
        });
        if (idx === q.ans) {
          exScore++;
          detailExScore.textContent = `${exScore} / ${total}`;
          setTimeout(advanceExercise, 550);
        } else {
          btn.classList.add("wrong");
          activeWrongEx = q;
          if (q.explain) {
            detailExFeedbackText.textContent = q.explain[lang] || q.explain.en;
            detailExFeedback.style.display = "flex";
          } else {
            setTimeout(advanceExercise, 550);
          }
        }
      });
      detailExOptions.appendChild(btn);
    });
  }

  detailExNextBtn.addEventListener("click", advanceExercise);

  function renderSpeakingTasks() {
    const dict = i18n[lang];
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
    detailSpeakingList.innerHTML = "";

    (currentLesson.speaking || []).forEach((task, idx) => {
      const box = document.createElement("div");
      box.className = "ls-speak-item";
      box.innerHTML = `
        <p style="font-weight: 600; margin-bottom: 6px;" dir="ltr">${idx + 1}. ${task.prompt}</p>
        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 10px;">
          <span>${dict["ls.sampleLabel"]}</span> <em dir="ltr">${task.sample}</em>
        </p>
      `;

      const actions = document.createElement("div");
      actions.style.display = "flex";
      actions.style.gap = "10px";
      actions.style.flexWrap = "wrap";

      const listenBtn = document.createElement("button");
      listenBtn.type = "button";
      listenBtn.className = "btn btn-sm btn-secondary";
      listenBtn.textContent = dict["ls.listenBtn"];
      listenBtn.addEventListener("click", () => {
        if (window.MashhuraSpeech) {
          window.MashhuraSpeech.speakEnglish(task.sample, null, () => showToast(dict["pron.noSynth"]));
        }
      });

      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "btn btn-sm btn-primary";
      speakBtn.textContent = dict["ls.speakBtn"];

      const resultLine = document.createElement("p");
      resultLine.style.marginTop = "8px";
      resultLine.style.fontSize = "0.88rem";
      resultLine.style.color = "var(--text-secondary)";

      if (!SpeechRecognitionAPI) {
        speakBtn.disabled = true;
        resultLine.textContent = dict["pron.unsupported"];
      } else {
        speakBtn.addEventListener("click", () => {
          const rec = new SpeechRecognitionAPI();
          rec.lang = "en-US";
          rec.interimResults = false;
          speakBtn.disabled = true;
          speakBtn.textContent = dict["pron.listeningBtn"];
          rec.onresult = (ev) => {
            const spoken = (ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || "";
            resultLine.textContent = `${dict["pron.youSaidLabel"]} "${spoken}"`;
          };
          rec.onerror = () => showToast(dict["pron.micError"]);
          rec.onend = () => {
            speakBtn.disabled = false;
            speakBtn.textContent = dict["ls.speakBtn"];
          };
          try {
            rec.start();
          } catch (_) {
            speakBtn.disabled = false;
            speakBtn.textContent = dict["ls.speakBtn"];
          }
        });
      }

      actions.appendChild(listenBtn);
      actions.appendChild(speakBtn);
      box.appendChild(actions);
      box.appendChild(resultLine);
      detailSpeakingList.appendChild(box);
    });
  }

  backToCatalogBtn.addEventListener("click", () => {
    currentLesson = null;
    lessonDetailView.style.display = "none";
    lessonsListView.style.display = "block";
    renderProgressCards();
    renderLessonsList();
  });

  markLessonDoneBtn.addEventListener("click", () => {
    if (!currentLesson) return;
    const total = (currentLesson.exercises || []).length;
    const prev = progress[currentLesson.id];
    progress[currentLesson.id] = {
      done: true,
      score: prev ? Math.max(prev.score, exScore) : exScore,
      total
    };
    saveProgress();
    showToast(i18n[lang]["ls.doneSaved"]);
    renderProgressCards();
  });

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

    renderProgressCards();
    renderLevelTabs();
    renderLessonsList();
    if (currentLesson) {
      renderLessonDetail();
      if (activeWrongEx && activeWrongEx.explain) {
        detailExFeedbackText.textContent = activeWrongEx.explain[lang] || activeWrongEx.explain.en;
      }
    }
  }

  if (langSelect) {
    langSelect.addEventListener("change", () => applyLanguage(langSelect.value));
  }

  applyLanguage(lang);
})();
