(() => {
  const PROGRESS_KEY = "mashhura_course_progress_v1";
  const GUIDE_KEY = "mashhura_course_guide_seen";
  const LANG_KEY = "mashhura_lang";

  const i18n = {
    uz: {
      "nav.guide": "Yo'riqnoma",
      "nav.home": "← Bosh sahifa",
      "hero.tag": "POLYGLOT O'RGANISH KURSI",
      "hero.title": "10 Darsda 100 ta Inglizcha So'z",
      "hero.subtitle": "Mavzular bo'yicha tuzilgan interaktiv darslar, talaffuz va har bir dars oxirida kichik test!",
      "hero.startBtn": "🚀 Bepul boshlash",
      "hero.progressLabel": "O'rganilgan darslar",
      "guide.title": "Qanday boshlash kerak? (3 qadam)",
      "guide.close": "Tushunarli ✕",
      "guide.s1Title": "Darsni tanlang",
      "guide.s1Desc": "Barcha 10 ta dars mutlaqo bepul. \"Bepul boshlash\" tugmasini bosing.",
      "guide.s2Title": "So'zlarni o'rganing",
      "guide.s2Desc": "Har bir darsda 10 ta so'z bor. Kartochkani bosing va talaffuzni tinglang.",
      "guide.s3Title": "Test topshiring",
      "guide.s3Desc": "Dars oxirida kichik test ishlang — natijangiz brauzerda saqlanadi.",
      "study.back": "← Darslarga qaytish",
      "study.quizBtn": "📝 Testni boshlash",
      "study.flipHint": "Tarjimasini ko'rish uchun bosing",
      "study.flipBackHint": "Ortga qaytarish uchun bosing",
      "study.speak": "🔊 Talaffuzni eshitish",
      "study.prev": "← Oldingi",
      "study.next": "Keyingi →",
      "study.finishToQuiz": "Testga o'tish →",
      "study.voiceLabel": "Ovoz:",
      "quiz.doneTag": "NATIJA",
      "quiz.retry": "Qayta ishlash",
      "quiz.backLessons": "Darslarga qaytish",
      "pro.title": "Pro tez kunda!",
      "pro.desc": "4–10-darslar hozir tayyorlanmoqda va tez orada ochiladi. Ungacha 1–3-bepul darslarni bemalol o'rganishingiz mumkin!",
      "pro.okBtn": "Tushunarli",
      freeBadge: "Bepul",
      proBadge: "🔒 Pro",
      wordsUnit: "10 ta so'z",
      doneBadge: "✓ Tugallangan",
      quizTagPrefix: "TEST",
      quizGreat: "Ajoyib natija!",
      quizGood: "Yaxshi harakat!",
      quizDesc: "Dars muvaffaqiyatli tugallandi va natijangiz brauzerda saqlab qo'yildi.",
      noSpeech: "Brauzeringiz ovozli talaffuzni qo'llab-quvvatlamaydi."
    },
    en: {
      "nav.guide": "Guide",
      "nav.home": "← Home",
      "hero.tag": "POLYGLOT LEARNING COURSE",
      "hero.title": "100 English Words in 10 Lessons",
      "hero.subtitle": "Topic-based interactive lessons, pronunciation audio, and a quick quiz at the end of every lesson!",
      "hero.startBtn": "🚀 Start for Free",
      "hero.progressLabel": "Completed lessons",
      "guide.title": "How to get started (3 steps)",
      "guide.close": "Got it ✕",
      "guide.s1Title": "Pick any lesson",
      "guide.s1Desc": "All 10 lessons are completely free. Tap \"Start for Free\" to begin.",
      "guide.s2Title": "Learn the words",
      "guide.s2Desc": "Each lesson has 10 words. Tap a card to flip and listen to pronunciation.",
      "guide.s3Title": "Take the quiz",
      "guide.s3Desc": "Finish the mini quiz at the end — your progress is saved in your browser.",
      "study.back": "← Back to lessons",
      "study.quizBtn": "📝 Start Quiz",
      "study.flipHint": "Tap to reveal translation",
      "study.flipBackHint": "Tap to flip back",
      "study.speak": "🔊 Listen",
      "study.prev": "← Previous",
      "study.next": "Next →",
      "study.finishToQuiz": "Go to Quiz →",
      "study.voiceLabel": "Voice:",
      "quiz.doneTag": "RESULT",
      "quiz.retry": "Try Again",
      "quiz.backLessons": "Back to Lessons",
      "pro.title": "Pro Coming Soon!",
      "pro.desc": "Lessons 4–10 are currently being prepared and will launch soon. Meanwhile, enjoy free lessons 1–3!",
      "pro.okBtn": "Got it",
      freeBadge: "Free",
      proBadge: "🔒 Pro",
      wordsUnit: "10 words",
      doneBadge: "✓ Completed",
      quizTagPrefix: "QUIZ",
      quizGreat: "Awesome job!",
      quizGood: "Good effort!",
      quizDesc: "Lesson completed and your score has been saved in your browser.",
      noSpeech: "Your browser does not support speech synthesis."
    }
  };

  // 10 ta dars, har birida 10 ta so'z (1-3 bepul, 4-10 Pro)
  const lessons = [
    {
      id: 1,
      isPro: false,
      titleUz: "Kundalik salomlashish",
      titleEn: "Everyday Greetings",
      words: [
        { en: "Hello", uz: "Salom" },
        { en: "Good morning", uz: "Xayrli tong" },
        { en: "Thank you", uz: "Rahmat" },
        { en: "Please", uz: "Iltimos" },
        { en: "Excuse me", uz: "Kechirasiz" },
        { en: "Goodbye", uz: "Xayr" },
        { en: "Welcome", uz: "Xush kelibsiz" },
        { en: "How are you?", uz: "Qalaysiz?" },
        { en: "Nice to meet you", uz: "Tanishganimdan xursandman" },
        { en: "See you soon", uz: "Tez orada ko'rishamiz" }
      ]
    },
    {
      id: 2,
      isPro: false,
      titleUz: "Oila va do'stlar",
      titleEn: "Family & Friends",
      words: [
        { en: "Mother", uz: "Ona" },
        { en: "Father", uz: "Ota" },
        { en: "Sister", uz: "Opa / Singil" },
        { en: "Brother", uz: "Aka / Uka" },
        { en: "Friend", uz: "Do'st" },
        { en: "Family", uz: "Oila" },
        { en: "Parents", uz: "Ota-ona" },
        { en: "Child", uz: "Bola" },
        { en: "Neighbor", uz: "Qo'shni" },
        { en: "Together", uz: "Birgalikda" }
      ]
    },
    {
      id: 3,
      isPro: false,
      titleUz: "Dasturlash asoslari",
      titleEn: "Coding Basics",
      words: [
        { en: "Code", uz: "Kod" },
        { en: "Developer", uz: "Dasturchi" },
        { en: "Variable", uz: "O'zgaruvchi" },
        { en: "Function", uz: "Funksiya" },
        { en: "Browser", uz: "Brauzer" },
        { en: "Website", uz: "Veb-sayt" },
        { en: "Button", uz: "Tugma" },
        { en: "Database", uz: "Ma'lumotlar bazasi" },
        { en: "Error", uz: "Xato" },
        { en: "Success", uz: "Muvaffaqiyat" }
      ]
    },
    {
      id: 4,
      isPro: false,
      titleUz: "Sayohat va yo'nalishlar",
      titleEn: "Travel & Directions",
      words: [
        { en: "Airport", uz: "Aeroport" },
        { en: "Ticket", uz: "Chipta" },
        { en: "Passport", uz: "Pasport" },
        { en: "Hotel", uz: "Mehmonxona" },
        { en: "Map", uz: "Xarita" },
        { en: "Luggage", uz: "Yuk" },
        { en: "Train", uz: "Poyezd" },
        { en: "Street", uz: "Ko'cha" },
        { en: "Left", uz: "Chapga" },
        { en: "Right", uz: "O'ngga" }
      ]
    },
    {
      id: 5,
      isPro: false,
      titleUz: "Taomlar va restoran",
      titleEn: "Food & Dining",
      words: [
        { en: "Water", uz: "Suv" },
        { en: "Bread", uz: "Non" },
        { en: "Coffee", uz: "Qahva" },
        { en: "Tea", uz: "Choy" },
        { en: "Menu", uz: "Menyu" },
        { en: "Delicious", uz: "Mazali" },
        { en: "Breakfast", uz: "Nonushta" },
        { en: "Dinner", uz: "Kechki ovqat" },
        { en: "Fruit", uz: "Meva" },
        { en: "Bill", uz: "Hisob" }
      ]
    },
    {
      id: 6,
      isPro: false,
      titleUz: "Ish va karyera",
      titleEn: "Work & Career",
      words: [
        { en: "Office", uz: "Ofis" },
        { en: "Meeting", uz: "Uchrashuv" },
        { en: "Project", uz: "Loyiha" },
        { en: "Goal", uz: "Maqsad" },
        { en: "Team", uz: "Jamoa" },
        { en: "Skill", uz: "Ko'nikma" },
        { en: "Salary", uz: "Maosh" },
        { en: "Experience", uz: "Tajriba" },
        { en: "Resume", uz: "Rezyume" },
        { en: "Deadline", uz: "Muddat" }
      ]
    },
    {
      id: 7,
      isPro: false,
      titleUz: "Texnologiya va internet",
      titleEn: "Tech & Internet",
      words: [
        { en: "Network", uz: "Tarmoq" },
        { en: "Password", uz: "Parol" },
        { en: "Download", uz: "Yuklab olish" },
        { en: "Upload", uz: "Yuklash" },
        { en: "Screen", uz: "Ekran" },
        { en: "Keyboard", uz: "Klaviatura" },
        { en: "Update", uz: "Yangilash" },
        { en: "Cloud", uz: "Bulutli xotira" },
        { en: "Security", uz: "Xavfsizlik" },
        { en: "Application", uz: "Ilova" }
      ]
    },
    {
      id: 8,
      isPro: false,
      titleUz: "His-tuyg'ular va fe'llar",
      titleEn: "Emotions & Actions",
      words: [
        { en: "Happy", uz: "Baxtli" },
        { en: "Excited", uz: "Hayajonlangan" },
        { en: "Confident", uz: "Ishonchli" },
        { en: "Curious", uz: "Qiziquvchan" },
        { en: "Learn", uz: "O'rganmoq" },
        { en: "Create", uz: "Yaratmoq" },
        { en: "Think", uz: "O'ylamoq" },
        { en: "Listen", uz: "Tinglamoq" },
        { en: "Speak", uz: "Gapirmoq" },
        { en: "Improve", uz: "Yaxshilamoq" }
      ]
    },
    {
      id: 9,
      isPro: false,
      titleUz: "Tabiat va ob-havo",
      titleEn: "Nature & Weather",
      words: [
        { en: "Sun", uz: "Quyosh" },
        { en: "Rain", uz: "Yomg'ir" },
        { en: "Snow", uz: "Qor" },
        { en: "Wind", uz: "Shamol" },
        { en: "Mountain", uz: "Tog'" },
        { en: "River", uz: "Daryo" },
        { en: "Tree", uz: "Daraxt" },
        { en: "Sky", uz: "Osmon" },
        { en: "Spring", uz: "Bahor" },
        { en: "Warm", uz: "Iliq" }
      ]
    },
    {
      id: 10,
      isPro: false,
      titleUz: "Biznes va muzokaralar",
      titleEn: "Business & Negotiations",
      words: [
        { en: "Agreement", uz: "Kelishuv" },
        { en: "Client", uz: "Mijoz" },
        { en: "Partner", uz: "Hamkor" },
        { en: "Price", uz: "Narx" },
        { en: "Discount", uz: "Chegirma" },
        { en: "Quality", uz: "Sifat" },
        { en: "Strategy", uz: "Strategiya" },
        { en: "Profit", uz: "Foyda" },
        { en: "Market", uz: "Bozor" },
        { en: "Growth", uz: "O'sish" }
      ]
    }
  ];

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

  // State
  let rawLang = storageGet(LANG_KEY, "uz");
  let lang = rawLang === "en" ? "en" : "uz";
  let completedLessons = loadProgress(); // { "1": 5, ... } (best score out of 5)
  let activeLesson = null;
  let wordIndex = 0;
  let quizQuestions = [];
  let quizIndex = 0;
  let quizScore = 0;

  // Elements
  const courseHomeView = document.getElementById("courseHomeView");
  const studyView = document.getElementById("studyView");
  const lessonsGrid = document.getElementById("lessonsGrid");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const guideBanner = document.getElementById("guideBanner");
  const toggleGuideBtn = document.getElementById("toggleGuideBtn");
  const closeGuideBtn = document.getElementById("closeGuideBtn");
  const freeStartBtn = document.getElementById("freeStartBtn");
  const langBtns = document.querySelectorAll(".lang-btn");

  const backToLessonsBtn = document.getElementById("backToLessonsBtn");
  const studyLessonTitle = document.getElementById("studyLessonTitle");
  const startQuizNowBtn = document.getElementById("startQuizNowBtn");
  const flashcardArea = document.getElementById("flashcardArea");
  const flashcard = document.getElementById("flashcard");
  const frontWord = document.getElementById("frontWord");
  const backWord = document.getElementById("backWord");
  const speakBtn = document.getElementById("speakBtn");
  const prevWordBtn = document.getElementById("prevWordBtn");
  const nextWordBtn = document.getElementById("nextWordBtn");
  const wordCounter = document.getElementById("wordCounter");

  const quizBox = document.getElementById("quizBox");
  const quizQuestionArea = document.getElementById("quizQuestionArea");
  const quizProgressTag = document.getElementById("quizProgressTag");
  const quizQuestionText = document.getElementById("quizQuestionText");
  const quizOptions = document.getElementById("quizOptions");
  const quizResultArea = document.getElementById("quizResultArea");
  const quizResultTitle = document.getElementById("quizResultTitle");
  const quizScoreText = document.getElementById("quizScoreText");
  const quizResultDesc = document.getElementById("quizResultDesc");
  const retryQuizBtn = document.getElementById("retryQuizBtn");
  const finishLessonBtn = document.getElementById("finishLessonBtn");

  const voiceSelect = document.getElementById("voiceSelect");
  const toastEl = document.getElementById("toast");

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) return JSON.parse(raw) || {};
    } catch (_) {}
    return {};
  }

  function saveProgress() {
    storageSet(PROGRESS_KEY, JSON.stringify(completedLessons));
  }

  // Language
  function applyLang(newLang) {
    lang = newLang === "en" ? "en" : "uz";
    storageSet(LANG_KEY, lang);
    document.documentElement.lang = lang;

    langBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.lang === lang));

    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    renderLessons();
    if (activeLesson) {
      studyLessonTitle.textContent =
        lang === "uz"
          ? `${activeLesson.id}-dars: ${activeLesson.titleUz}`
          : `Lesson ${activeLesson.id}: ${activeLesson.titleEn}`;
      updateNextBtnLabel();
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  // First-time 3-step guide
  if (!storageGet(GUIDE_KEY, "")) {
    guideBanner.style.display = "block";
  }

  toggleGuideBtn.addEventListener("click", () => {
    const isHidden = guideBanner.style.display === "none";
    guideBanner.style.display = isHidden ? "block" : "none";
  });

  closeGuideBtn.addEventListener("click", () => {
    guideBanner.style.display = "none";
    storageSet(GUIDE_KEY, "1");
  });

  // Render 10 lessons
  function renderLessons() {
    const dict = i18n[lang];
    const doneCount = Object.keys(completedLessons).length;
    progressText.textContent = `${doneCount} / ${lessons.length}`;
    progressFill.style.width = `${(doneCount / lessons.length) * 100}%`;

    lessonsGrid.innerHTML = "";
    lessons.forEach((lesson) => {
      const isDone = completedLessons[lesson.id] !== undefined;
      const card = document.createElement("article");
      card.className = `lesson-card glass-card ${lesson.isPro ? "locked" : ""}`;

      const title = lang === "uz" ? lesson.titleUz : lesson.titleEn;
      const badgeHtml = `<span class="badge-free">${dict.freeBadge}</span>`;
      const doneHtml = isDone
        ? `<span class="badge-done">${dict.doneBadge} (${completedLessons[lesson.id]}/5)</span>`
        : "";

      card.innerHTML = `
        <div class="lesson-left">
          <div class="lesson-num-box">${lesson.id}</div>
          <div class="lesson-info">
            <h3>${lesson.id}. ${title}</h3>
            <span class="lesson-meta">${dict.wordsUnit}</span>
          </div>
        </div>
        <div class="lesson-badges">
          ${badgeHtml}
          ${doneHtml}
        </div>
      `;

      card.addEventListener("click", () => {
        openLesson(lesson);
      });

      lessonsGrid.appendChild(card);
    });
  }

  // Big "Bepul boshlash" button
  freeStartBtn.addEventListener("click", () => {
    storageSet(GUIDE_KEY, "1");
    const nextFree = lessons.find((l) => completedLessons[l.id] === undefined) || lessons[0];
    openLesson(nextFree);
  });

  // Open Lesson Study View
  function openLesson(lesson) {
    activeLesson = lesson;
    wordIndex = 0;

    courseHomeView.style.display = "none";
    studyView.classList.add("active");
    flashcardArea.style.display = "block";
    quizBox.classList.remove("active");

    studyLessonTitle.textContent =
      lang === "uz"
        ? `${lesson.id}-dars: ${lesson.titleUz}`
        : `Lesson ${lesson.id}: ${lesson.titleEn}`;

    renderStudyCard();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeStudyView() {
    activeLesson = null;
    studyView.classList.remove("active");
    courseHomeView.style.display = "block";
    renderLessons();
  }

  backToLessonsBtn.addEventListener("click", closeStudyView);

  function updateNextBtnLabel() {
    if (!activeLesson) return;
    const dict = i18n[lang];
    nextWordBtn.textContent =
      wordIndex === activeLesson.words.length - 1 ? dict["study.finishToQuiz"] : dict["study.next"];
  }

  function renderStudyCard() {
    flashcard.classList.remove("flipped");
    const word = activeLesson.words[wordIndex];
    frontWord.textContent = word.en;
    backWord.textContent = word.uz;
    wordCounter.textContent = `${wordIndex + 1} / ${activeLesson.words.length}`;
    updateNextBtnLabel();
  }

  flashcard.addEventListener("click", () => {
    flashcard.classList.toggle("flipped");
  });

  flashcard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flashcard.click();
    }
  });

  if (window.MashhuraSpeech) {
    window.MashhuraSpeech.initVoiceSelect(voiceSelect);
  }

  speakBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!activeLesson) return;
    if (window.MashhuraSpeech) {
      window.MashhuraSpeech.speakEnglish(
        activeLesson.words[wordIndex].en,
        voiceSelect,
        () => showToast(i18n[lang].noSpeech)
      );
    }
  });

  prevWordBtn.addEventListener("click", () => {
    if (!activeLesson) return;
    if (wordIndex > 0) {
      wordIndex--;
      renderStudyCard();
    }
  });

  nextWordBtn.addEventListener("click", () => {
    if (!activeLesson) return;
    if (wordIndex < activeLesson.words.length - 1) {
      wordIndex++;
      renderStudyCard();
    } else {
      startQuiz();
    }
  });

  // Quiz Engine (5 questions per lesson)
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuiz() {
    if (!activeLesson) return;
    flashcardArea.style.display = "none";
    quizBox.classList.add("active");
    quizQuestionArea.style.display = "block";
    quizResultArea.style.display = "none";

    const picked = shuffle(activeLesson.words).slice(0, 5);
    quizQuestions = picked.map((target) => {
      const distractors = shuffle(activeLesson.words.filter((w) => w.en !== target.en))
        .slice(0, 3)
        .map((w) => w.uz);
      return {
        prompt: target.en,
        correct: target.uz,
        options: shuffle([target.uz, ...distractors])
      };
    });

    quizIndex = 0;
    quizScore = 0;
    renderQuizQuestion();
  }

  startQuizNowBtn.addEventListener("click", startQuiz);

  function renderQuizQuestion() {
    const q = quizQuestions[quizIndex];
    quizProgressTag.textContent = `${i18n[lang].quizTagPrefix} • ${quizIndex + 1} / ${quizQuestions.length}`;
    quizQuestionText.textContent = `"${q.prompt}" — ?`;
    quizOptions.innerHTML = "";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleAnswer(btn, opt, q.correct));
      quizOptions.appendChild(btn);
    });
  }

  function handleAnswer(clickedBtn, chosen, correct) {
    const allBtns = quizOptions.querySelectorAll(".quiz-opt");
    allBtns.forEach((b) => {
      b.disabled = true;
      if (b.textContent === correct) b.classList.add("correct");
    });

    if (chosen === correct) {
      quizScore++;
    } else {
      clickedBtn.classList.add("wrong");
    }

    setTimeout(() => {
      quizIndex++;
      if (quizIndex < quizQuestions.length) {
        renderQuizQuestion();
      } else {
        showQuizResult();
      }
    }, 650);
  }

  function showQuizResult() {
    quizQuestionArea.style.display = "none";
    quizResultArea.style.display = "block";

    const dict = i18n[lang];
    quizResultTitle.textContent = quizScore >= 4 ? dict.quizGreat : dict.quizGood;
    quizScoreText.textContent = `${quizScore} / ${quizQuestions.length}`;
    quizResultDesc.textContent = dict.quizDesc;

    const prevBest = completedLessons[activeLesson.id] || 0;
    completedLessons[activeLesson.id] = Math.max(prevBest, quizScore);
    saveProgress();
  }

  retryQuizBtn.addEventListener("click", startQuiz);
  finishLessonBtn.addEventListener("click", closeStudyView);

  // Initialize
  applyLang(lang);
})();
