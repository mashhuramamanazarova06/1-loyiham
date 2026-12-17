(() => {
  const STATE_KEY = "mashhura_platform_state_v1";
  const LANG_KEY = "mashhura_lang";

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

  const i18n = {
    uz: {
      "nav.home": "Bosh sahifa",
      "nav.test": "Daraja testi",
      "nav.courses": "Kurslar",
      "nav.results": "Natijalarim",
      "hero.badge": "100% Bepul • A1–B2 • O'zbek & English",
      "hero.title1": "Ingliz tilini",
      "hero.title2": "tizimli va bepul",
      "hero.title3": "o'rganing",
      "hero.desc": "20 savollik daraja testi bilan bilimingizni aniqlang, A1 va A2 kurslarida qisqa darslar hamda testlar orqali mashq qiling va barcha natijalaringizni kuzatib boring.",
      "hero.ctaTest": "Daraja testini topshirish →",
      "hero.ctaCourses": "Kurslarga o'tish",
      "hero.cardTag": "SIZNING HOLATINGIZ",
      "hero.noLevel": "Daraja aniqlanmagan",
      "hero.noLevelSub": "Boshlash uchun 20 savollik daraja testini topshiring yoki A1 kursidan boshlang.",
      "hero.a1Label": "A1 darslar",
      "hero.a2Label": "A2 darslar",
      "test.tag": "DARAJA TESTI (A1–B2)",
      "test.title": "20 Savollik Bilim Darajasi Testi",
      "test.subtitle": "Grammatika va lug'at bo'yicha 20 ta savolga javob bering. Oxirida CEFR darajangiz (A1–B2) va shaxsiy tavsiya beriladi.",
      "test.introDesc": "Test 20 ta savoldan iborat (A1 dan B2 gacha). Vaqt cheklanmagan. Tayyor bo'lsangiz boshlang!",
      "test.startBtn": "Testni boshlash",
      "test.resultTag": "TEST NATIJASI",
      "test.goCourseBtn": "Kursni boshlash →",
      "test.retakeBtn": "Qayta topshirish",
      "courses.tag": "KURSLAR",
      "courses.title": "A1 va A2 Ingliz Tili Kurslari",
      "courses.subtitle": "Har bir kursda 5 tadan qisqa dars, misollar (talaffuzi bilan) va kichik test mavjud. Hammasi bepul!",
      "results.tag": "NATIJALARIM",
      "results.title": "Sizning O'quv Natijalaringiz",
      "results.subtitle": "Barcha natijalar brauzeringiz xotirasida saqlanadi.",
      "results.testCardTag": "DARAJA TESTI",
      "results.completedLabel": "Tugallangan darslar",
      "results.historyTitle": "Tugallangan darslar ro'yxati",
      "results.resetBtn": "Natijalarni tozalash",
      "tools.tag": "QO'SHIMCHA ILOVALAR",
      "tools.title": "Foydali O'quv va Dasturlash Ilovalari",
      "tools.subtitle": "Barcha mavjud ilovalaringizdan istalgancha bepul foydalanishingiz mumkin.",
      "subjects.tag": "YANGI BO'LIMLAR",
      "subjects.title": "Dasturlash va Matematika",
      "subjects.subtitle": "Ingliz tilidan tashqari amaliy kodlash mashqlari va 11-sinf / SAT matematika masalalari.",
      "subjects.codeCat": "Dasturlash • 6 mashq",
      "subjects.codeTitle": "HTML, CSS & JavaScript Amaliyoti",
      "subjects.codeDesc": "Kod yozing, natijani jonli ko'ring, maslahat oling va javobingizni tekshiring. 1–3-mashqlar bepul!",
      "subjects.mathCat": "Matematika • 11-sinf & SAT",
      "subjects.mathTitle": "Algebra, Funksiyalar & Geometriya",
      "subjects.mathDesc": "6 ta amaliy masala, javobni tekshirish va bosqichma-bosqich tushuntirilgan yechimlar. 1–3-masalalar bepul!",
      "subjects.openBtn": "Ochish →",
      "lesson.startQuiz": "Kichik testni boshlash (4 savol) →",
      "lesson.doneBtn": "Yopish va saqlash",
      "footer.rights": "Bepul ingliz tili o'rganish platformasi.",
      "footer.top": "Yuqoriga ↑",
      tabA1: "A1 — Boshlang'ich (5 dars)",
      tabA2: "A2 — Asosiy (5 dars)",
      openBtn: "Ochish →",
      startLessonBtn: "Darsni ochish",
      doneBadge: "✓ Tugallangan",
      noTestYet: "Hali topshirilmagan",
      testScorePrefix: "To'g'ri javoblar:",
      noHistory: "Hali birorta dars tugallanmagan. A1 yoki A2 kursidan boshlang!",
      resetDone: "Barcha natijalar tozalandi.",
      heroLevelPrefix: "Sizning darajangiz:",
      advice: {
        A1: "Sizga A1 (Boshlang'ich) kursidan boshlashni tavsiya qilamiz — asosiy zamonlar va kundalik iboralarni mustahkamlaysiz.",
        A2: "Yaxshi boshlanish! A1 ni tez ko'zdan kechirib, A2 kursidagi 5 ta darsni o'rganishingiz tavsiya etiladi.",
        B1: "Ajoyib! Siz o'rta (B1) darajadasiz. A2 kursini mustahkamlab, Phrasebook va Flashcards ilovalarida lug'atingizni boyiting.",
        B2: "Barakalla! Yuqori-o'rta (B2) daraja. Barcha ilovalardan foydalanib, nutq va so'z boyligingizni yanada oshiring."
      }
    },
    en: {
      "nav.home": "Home",
      "nav.test": "Level Test",
      "nav.courses": "Courses",
      "nav.results": "My Results",
      "hero.badge": "100% Free • A1–B2 • Uzbek & English",
      "hero.title1": "Learn English",
      "hero.title2": "systematically & free",
      "hero.title3": "at your pace",
      "hero.desc": "Find your CEFR level with a 20-question placement test, study structured A1 and A2 lessons with mini-quizzes, and track all your results in one place.",
      "hero.ctaTest": "Take Level Test →",
      "hero.ctaCourses": "Explore Courses",
      "hero.cardTag": "YOUR PROGRESS",
      "hero.noLevel": "Level not tested yet",
      "hero.noLevelSub": "Take the 20-question placement test or start directly from the A1 course.",
      "hero.a1Label": "A1 lessons",
      "hero.a2Label": "A2 lessons",
      "test.tag": "PLACEMENT TEST (A1–B2)",
      "test.title": "20-Question English Level Test",
      "test.subtitle": "Answer 20 grammar and vocabulary questions. Get your CEFR level (A1–B2) and a personalized study recommendation.",
      "test.introDesc": "The test has 20 questions from A1 to B2. No time limit. Ready when you are!",
      "test.startBtn": "Start Test",
      "test.resultTag": "TEST RESULT",
      "test.goCourseBtn": "Start Course →",
      "test.retakeBtn": "Retake Test",
      "courses.tag": "COURSES",
      "courses.title": "A1 & A2 English Courses",
      "courses.subtitle": "Each course includes 5 short lessons, audio examples, and a mini-quiz. Completely free!",
      "results.tag": "MY RESULTS",
      "results.title": "Your Learning Progress",
      "results.subtitle": "All results are saved locally in your browser.",
      "results.testCardTag": "LEVEL TEST",
      "results.completedLabel": "Completed lessons",
      "results.historyTitle": "Completed Lessons History",
      "results.resetBtn": "Reset Progress",
      "tools.tag": "LEARNING TOOLS",
      "tools.title": "Your Interactive Study & Coding Apps",
      "tools.subtitle": "All of your existing tools are preserved and free to use anytime.",
      "subjects.tag": "NEW SUBJECTS",
      "subjects.title": "Programming & Mathematics",
      "subjects.subtitle": "Hands-on coding exercises and 11th-grade / SAT math problems alongside English.",
      "subjects.codeCat": "Coding • 6 exercises",
      "subjects.codeTitle": "HTML, CSS & JavaScript Practice",
      "subjects.codeDesc": "Write code, see live output, get hints, and check your answer. Exercises 1–3 are free!",
      "subjects.mathCat": "Mathematics • Grade 11 & SAT",
      "subjects.mathTitle": "Algebra, Functions & Geometry",
      "subjects.mathDesc": "6 practice problems with answer checking and step-by-step solutions. Problems 1–3 are free!",
      "subjects.openBtn": "Open →",
      "lesson.startQuiz": "Start Mini-Quiz (4 questions) →",
      "lesson.doneBtn": "Close & Save",
      "footer.rights": "Free interactive English learning platform.",
      "footer.top": "Back to top ↑",
      tabA1: "A1 — Beginner (5 lessons)",
      tabA2: "A2 — Elementary (5 lessons)",
      openBtn: "Open →",
      startLessonBtn: "Open Lesson",
      doneBadge: "✓ Completed",
      noTestYet: "Not taken yet",
      testScorePrefix: "Correct answers:",
      noHistory: "No lessons completed yet. Start with the A1 or A2 course!",
      resetDone: "All progress has been reset.",
      heroLevelPrefix: "Your current level:",
      advice: {
        A1: "We recommend starting with the A1 (Beginner) course to build a strong foundation.",
        A2: "Nice start! Review A1 quickly and complete all 5 lessons in the A2 course.",
        B1: "Great job! You are at B1 (Intermediate). Practice with A2 lessons, Flashcards, and Phrasebook.",
        B2: "Excellent! Upper-Intermediate (B2). Keep sharpening your vocabulary with all study tools."
      }
    }
  };

  // 20-Question Placement Test (A1 -> B2)
  const levelTestQuestions = [
    { level: "A1", q: "I ___ a student.", opts: ["am", "is", "are", "be"], ans: 0 },
    { level: "A1", q: "She ___ in Tashkent.", opts: ["live", "lives", "living", "to live"], ans: 1 },
    { level: "A1", q: "___ is your name?", opts: ["Who", "Where", "What", "When"], ans: 2 },
    { level: "A1", q: "I have ___ apple.", opts: ["a", "an", "two", "the"], ans: 1 },
    { level: "A1", q: "They ___ playing football now.", opts: ["is", "am", "are", "was"], ans: 2 },
    { level: "A2", q: "Yesterday, we ___ to the park.", opts: ["go", "goes", "went", "gone"], ans: 2 },
    { level: "A2", q: "This book is ___ than that one.", opts: ["good", "better", "best", "more good"], ans: 1 },
    { level: "A2", q: "You ___ wear a seatbelt in a car.", opts: ["must", "can't", "would", "did"], ans: 0 },
    { level: "A2", q: "I am going ___ English every day.", opts: ["learn", "to learn", "learning", "learned"], ans: 1 },
    { level: "A2", q: "How ___ brothers do you have?", opts: ["much", "many", "any", "some"], ans: 1 },
    { level: "B1", q: "I have lived here ___ 2021.", opts: ["for", "since", "from", "during"], ans: 1 },
    { level: "B1", q: "If it rains tomorrow, we ___ at home.", opts: ["stay", "stayed", "will stay", "would stay"], ans: 2 },
    { level: "B1", q: "The project ___ by Mashhura yesterday.", opts: ["finished", "was finished", "is finishing", "has finish"], ans: 1 },
    { level: "B1", q: "She asked me where I ___.", opts: ["live", "lived", "am living", "will live"], ans: 1 },
    { level: "B1", q: "He is interested ___ learning new languages.", opts: ["on", "at", "in", "for"], ans: 2 },
    { level: "B2", q: "If I ___ more time, I would learn Japanese too.", opts: ["have", "had", "will have", "would have"], ans: 1 },
    { level: "B2", q: "By next year, she ___ her university degree.", opts: ["will finish", "will have finished", "finishes", "finished"], ans: 1 },
    { level: "B2", q: "Not only ___ English, but she also writes clean code.", opts: ["she speaks", "does she speak", "speaks she", "is she speak"], ans: 1 },
    { level: "B2", q: "I wish I ___ taller.", opts: ["am", "was", "were", "will be"], ans: 2 },
    { level: "B2", q: "Despite ___ tired, he kept practicing.", opts: ["be", "being", "to be", "was"], ans: 1 }
  ];

  // A1 & A2 Courses (5 lessons each, 4-question mini-quiz each)
  const coursesData = {
    A1: [
      {
        id: "A1-1",
        num: 1,
        titleUz: "To Be va Olmoshlar",
        titleEn: "To Be & Pronouns",
        expUz: "Ingliz tilida 'am / is / are' fe'li 'bo'lmoq' ma'nosini bildiradi: I am, He/She/It is, You/We/They are.",
        expEn: "The verb 'to be' uses 'am' with I, 'is' with he/she/it, and 'are' with you/we/they.",
        examples: [
          { en: "I am a student.", uz: "Men talabaman." },
          { en: "She is a good developer.", uz: "U yaxshi dasturchi." },
          { en: "We are ready to learn.", uz: "Biz o'rganishga tayyormiz." }
        ],
        quiz: [
          { q: "I ___ happy today.", opts: ["am", "is", "are", "be"], ans: 0 },
          { q: "They ___ from Uzbekistan.", opts: ["am", "is", "are", "was"], ans: 2 },
          { q: "He ___ my friend.", opts: ["am", "is", "are", "were"], ans: 1 },
          { q: "You ___ very kind.", opts: ["am", "is", "are", "be"], ans: 2 }
        ]
      },
      {
        id: "A1-2",
        num: 2,
        titleUz: "Hozirgi Oddiy Zamon (Present Simple)",
        titleEn: "Present Simple & Daily Verbs",
        expUz: "Har kungi odatlar uchun Present Simple ishlatiladi. He/She/It bilan fe'l oxiriga -s/-es qo'shiladi.",
        expEn: "Use Present Simple for daily habits. Add -s/-es to the verb for he, she, and it.",
        examples: [
          { en: "I study English every morning.", uz: "Men har tong ingliz tili o'rganaman." },
          { en: "He writes clean code.", uz: "U toza kod yozadi." },
          { en: "Do you like coffee?", uz: "Siz qahvani yoqtirasizmi?" }
        ],
        quiz: [
          { q: "She ___ to school by bus.", opts: ["go", "goes", "going", "went"], ans: 1 },
          { q: "I ___ books every evening.", opts: ["read", "reads", "reading", "to read"], ans: 0 },
          { q: "___ he speak English?", opts: ["Do", "Does", "Is", "Are"], ans: 1 },
          { q: "We ___ not watch TV much.", opts: ["do", "does", "are", "is"], ans: 0 }
        ]
      },
      {
        id: "A1-3",
        num: 3,
        titleUz: "Sonlar, Vaqt va Kunlar",
        titleEn: "Numbers, Time & Days",
        expUz: "Vaqtni aytishda 'at' (at 7 o'clock), kunlar oldidan esa 'on' (on Monday) ishlatiladi.",
        expEn: "Use 'at' for exact times (at 7 o'clock) and 'on' for days of the week (on Monday).",
        examples: [
          { en: "I wake up at seven o'clock.", uz: "Men soat yettida uyg'onaman." },
          { en: "Our lesson is on Monday.", uz: "Darsimiz dushanba kuni." },
          { en: "There are seven days in a week.", uz: "Bir haftada yetti kun bor." }
        ],
        quiz: [
          { q: "The meeting is ___ 9:00 AM.", opts: ["in", "on", "at", "to"], ans: 2 },
          { q: "I have a test ___ Friday.", opts: ["at", "on", "in", "by"], ans: 1 },
          { q: "What comes after Tuesday?", opts: ["Monday", "Wednesday", "Sunday", "Friday"], ans: 1 },
          { q: "Ten plus five is ___.", opts: ["fourteen", "fifteen", "fifty", "twelve"], ans: 1 }
        ]
      },
      {
        id: "A1-4",
        num: 4,
        titleUz: "Artikllar (A / An / The) va Ko'plik",
        titleEn: "Articles & Plurals",
        expUz: "Undosh tovush bilan boshlansa 'a', unli tovush bilan boshlansa 'an' qo'yiladi. Ko'plik uchun odatda -s qo'shiladi.",
        expEn: "Use 'a' before consonant sounds, 'an' before vowel sounds, and add -s for regular plurals.",
        examples: [
          { en: "I have a laptop and an umbrella.", uz: "Menda noutbuk va soyabon bor." },
          { en: "The sun is bright today.", uz: "Bugun quyosh yorqin." },
          { en: "There are three books on the desk.", uz: "Stol ustida uchta kitob bor." }
        ],
        quiz: [
          { q: "She bought ___ orange.", opts: ["a", "an", "two", "many"], ans: 1 },
          { q: "He is ___ engineer.", opts: ["a", "an", "the", "one"], ans: 1 },
          { q: "Plural of 'city' is ___.", opts: ["citys", "cities", "cityes", "city"], ans: 1 },
          { q: "Look at ___ moon!", opts: ["a", "an", "the", "some"], ans: 2 }
        ]
      },
      {
        id: "A1-5",
        num: 5,
        titleUz: "Kundalik Savollar (Wh- Questions)",
        titleEn: "Everyday Questions",
        expUz: "Savol so'zlari: What (nima), Where (qayerda), When (qachon), Who (kim), Why (nega), How (qanday).",
        expEn: "Question words: What, Where, When, Who, Why, and How help you ask for specific information.",
        examples: [
          { en: "Where do you live?", uz: "Qayerda yashaysiz?" },
          { en: "Why are you learning English?", uz: "Nega ingliz tilini o'rganyapsiz?" },
          { en: "How much does it cost?", uz: "Bu qancha turadi?" }
        ],
        quiz: [
          { q: "___ do you live?", opts: ["Who", "Where", "What", "Which"], ans: 1 },
          { q: "___ is your favorite teacher?", opts: ["Who", "Where", "When", "Why"], ans: 0 },
          { q: "___ does the class start?", opts: ["Who", "When", "What", "How many"], ans: 1 },
          { q: "___ are you smiling?", opts: ["Why", "Where", "Who", "Which"], ans: 0 }
        ]
      }
    ],
    A2: [
      {
        id: "A2-1",
        num: 1,
        titleUz: "O'tgan Zamon (Past Simple)",
        titleEn: "Past Simple",
        expUz: "O'tgan zamonda to'g'ri fe'llarga -ed qo'shiladi (worked), noto'g'ri fe'llar esa o'zgaradi (go -> went). Savolda 'Did' ishlatiladi.",
        expEn: "Regular verbs add -ed in the past (worked), while irregular verbs change form (go -> went). Use 'Did' for questions.",
        examples: [
          { en: "I finished my homework yesterday.", uz: "Kecha uy vazifamni tugatdim." },
          { en: "We went to Samarkand last summer.", uz: "O'tgan yozda Samarqandga bordik." },
          { en: "Did you watch the movie?", uz: "Kino ko'rdingizmi?" }
        ],
        quiz: [
          { q: "She ___ a letter yesterday.", opts: ["write", "writes", "wrote", "written"], ans: 2 },
          { q: "___ you go to class on Monday?", opts: ["Do", "Did", "Was", "Were"], ans: 1 },
          { q: "They ___ very happy last night.", opts: ["was", "were", "are", "be"], ans: 1 },
          { q: "I didn't ___ him at the library.", opts: ["saw", "seen", "see", "sees"], ans: 2 }
        ]
      },
      {
        id: "A2-2",
        num: 2,
        titleUz: "Kelajak Zamon (Going to & Will)",
        titleEn: "Future: Going to & Will",
        expUz: "Oldindan rejalashtirilgan ishlar uchun 'going to', tezkor qarorlar va va'dalar uchun 'will' ishlatiladi.",
        expEn: "Use 'going to' for planned intentions and 'will' for spontaneous decisions or promises.",
        examples: [
          { en: "I am going to practice speaking tonight.", uz: "Bugun kechqurun gapirishni mashq qilmoqchiman." },
          { en: "I will help you with the code.", uz: "Kodda sizga yordam beraman." },
          { en: "It will be sunny tomorrow.", uz: "Ertaga quyoshli bo'ladi." }
        ],
        quiz: [
          { q: "We ___ going to travel next month.", opts: ["is", "am", "are", "will"], ans: 2 },
          { q: "Don't worry, I ___ call you soon.", opts: ["am", "will", "going", "did"], ans: 1 },
          { q: "She is ___ to buy a new laptop.", opts: ["go", "goes", "going", "went"], ans: 2 },
          { q: "Will they ___ the project?", opts: ["finish", "finished", "finishing", "to finish"], ans: 0 }
        ]
      },
      {
        id: "A2-3",
        num: 3,
        titleUz: "Sifat Darajalari (Comparatives & Superlatives)",
        titleEn: "Comparatives & Superlatives",
        expUz: "Qisqa sifatlarga -er / -est (faster, the fastest), uzun sifatlarga esa more / the most qo'shiladi.",
        expEn: "Short adjectives take -er / -est (faster, the fastest); longer adjectives use 'more' / 'the most'.",
        examples: [
          { en: "Python is easier than C++.", uz: "Python C++ dan osonroq." },
          { en: "This is the most useful app.", uz: "Bu eng foydali ilova." },
          { en: "Today is better than yesterday.", uz: "Bugun kechadan yaxshiroq." }
        ],
        quiz: [
          { q: "My bag is ___ than yours.", opts: ["heavy", "heavier", "heaviest", "more heavy"], ans: 1 },
          { q: "She is the ___ student in class.", opts: ["smart", "smarter", "smartest", "more smart"], ans: 2 },
          { q: "This book is ___ interesting than that.", opts: ["much", "more", "most", "very"], ans: 1 },
          { q: "Good -> Better -> ___", opts: ["Goodest", "Best", "More good", "Betterest"], ans: 1 }
        ]
      },
      {
        id: "A2-4",
        num: 4,
        titleUz: "Modal Fe'llar (Can, Must, Should)",
        titleEn: "Modal Verbs: Can, Must, Should",
        expUz: "'Can' — qobiliyat, 'Must' — majburiyat, 'Should' — maslahat berish uchun ishlatiladi. Ulardan keyin fe'l oddiy shaklda keladi.",
        expEn: "'Can' expresses ability, 'must' expresses obligation, and 'should' gives advice. Follow them with a base verb.",
        examples: [
          { en: "I can speak two languages.", uz: "Men ikki tilda gapira olaman." },
          { en: "You should practice every day.", uz: "Siz har kuni mashq qilishingiz kerak." },
          { en: "We must respect everyone.", uz: "Biz hammani hurmat qilishimiz shart." }
        ],
        quiz: [
          { q: "You look tired. You ___ rest.", opts: ["should", "can't", "mustn't", "did"], ans: 0 },
          { q: "She ___ swim very fast.", opts: ["cans", "can", "to can", "canning"], ans: 1 },
          { q: "Students ___ be quiet in the exam.", opts: ["must", "shouldn't", "could not", "are"], ans: 0 },
          { q: "Can you ___ me a favor?", opts: ["did", "doing", "do", "to do"], ans: 2 }
        ]
      },
      {
        id: "A2-5",
        num: 5,
        titleUz: "Davomli Hozirgi Zamon (Present Continuous)",
        titleEn: "Present Continuous & Plans",
        expUz: "Ayni damda bo'layotgan ishlar va yaqin kelajakdagi aniq rejalar uchun 'am/is/are + verb-ing' ishlatiladi.",
        expEn: "Use 'am/is/are + verb-ing' for actions happening right now or fixed near-future plans.",
        examples: [
          { en: "I am learning English right now.", uz: "Men hozir ingliz tilini o'rganyapman." },
          { en: "They are meeting at 5 PM.", uz: "Ular soat 5 da uchrashishyapti." },
          { en: "Is it raining outside?", uz: "Tashqarida yomg'ir yog'yaptimi?" }
        ],
        quiz: [
          { q: "Look! She ___ running.", opts: ["am", "is", "are", "be"], ans: 1 },
          { q: "We are ___ a new website now.", opts: ["build", "builds", "building", "built"], ans: 2 },
          { q: "What ___ you doing?", opts: ["is", "am", "are", "do"], ans: 2 },
          { q: "He ___ sleeping at the moment.", opts: ["isn't", "aren't", "doesn't", "don't"], ans: 0 }
        ]
      }
    ]
  };

  // Existing Apps (Preserved!)
  const existingTools = [
    {
      emoji: "🗣️",
      url: "flashcards.html",
      gradient: "linear-gradient(135deg, #4c1d95, #2563eb)",
      tags: ["100 Words", "Audio", "Quiz"],
      uz: { cat: "Tillar", title: "Polyglot Flashcards Kursi", desc: "10 ta mavzuli dars, 100 ta so'z, tabiiy talaffuz va testlar." },
      en: { cat: "Languages", title: "Polyglot Flashcards Course", desc: "10 themed lessons, 100 words, natural audio, and quizzes." }
    },
    {
      emoji: "📖",
      url: "phrasebook.html",
      gradient: "linear-gradient(135deg, #701a75, #4f46e5)",
      tags: ["Search", "EN / UZ", "Audio"],
      uz: { cat: "Tillar", title: "Bilingual Phrasebook", desc: "Inglizcha va o'zbekcha iboralar lug'ati, qidiruv va talaffuz." },
      en: { cat: "Languages", title: "Bilingual Phrasebook", desc: "English & Uzbek phrasebook with instant search and pronunciation." }
    },
    {
      emoji: "⏱️",
      url: "timer.html",
      gradient: "linear-gradient(135deg, #064e3b, #0284c7)",
      tags: ["25 / 5 min", "Focus"],
      uz: { cat: "O'qish", title: "Student Focus Timer", desc: "25 daqiqa o'qish va 5 daqiqa dam olish Pomodoro taymeri." },
      en: { cat: "Study", title: "Student Focus Timer", desc: "25-minute study and 5-minute break Pomodoro focus timer." }
    },
    {
      emoji: "🎟️",
      url: "promo.html",
      gradient: "linear-gradient(135deg, #312e81, #0891b2)",
      tags: ["Generator", "Calculator"],
      uz: { cat: "Web Ilova", title: "Smart Promo-Kod Engine", desc: "Promo-kod yaratish, nusxalash va chegirmali narx kalkulyatori." },
      en: { cat: "Web App", title: "Smart Promo-Code Engine", desc: "Promo-code generator, copy tool, and discount calculator." }
    },
    {
      emoji: "📝",
      url: "quiz.html",
      gradient: "linear-gradient(135deg, #0f172a, #6366f1)",
      tags: ["10 Savol", "Flashcards", "Test"],
      uz: { cat: "Tillar", title: "So'z testi", desc: "Flashcards so'zlari asosida 10 savollik inglizcha-o'zbekcha tezkor test." },
      en: { cat: "Languages", title: "Vocabulary Quiz", desc: "10-question English-Uzbek quiz powered by your Flashcards vocabulary." }
    },
    {
      emoji: "✨",
      url: "template.html",
      gradient: "linear-gradient(135deg, #1e1b4b, #9333ea)",
      tags: ["Animations", "Portfolio"],
      uz: { cat: "UI Dizayn", title: "Motion Portfolio Template", desc: "Animatsiyali zamonaviy portfolio shablonining jonli namunasi." },
      en: { cat: "UI Design", title: "Motion Portfolio Template", desc: "Live animated portfolio template showcase." }
    }
  ];

  function loadState() {
    try {
      const raw = storageGet(STATE_KEY, "");
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          testResult: parsed.testResult || null,
          completedLessons: parsed.completedLessons || {}
        };
      }
    } catch (_) {}
    return { testResult: null, completedLessons: {} };
  }

  function saveState() {
    storageSet(STATE_KEY, JSON.stringify(state));
  }

  let lang = storageGet(LANG_KEY, "uz") === "en" ? "en" : "uz";
  let state = loadState();
  let activeCourseTab = "A1";

  // Elements
  const langBtns = document.querySelectorAll(".lang-btn");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const heroLevelTitle = document.getElementById("heroLevelTitle");
  const heroLevelSub = document.getElementById("heroLevelSub");
  const heroA1Stat = document.getElementById("heroA1Stat");
  const heroA2Stat = document.getElementById("heroA2Stat");

  // Test Elements
  const testIntro = document.getElementById("testIntro");
  const testActive = document.getElementById("testActive");
  const testResultEl = document.getElementById("testResult");
  const startTestBtn = document.getElementById("startTestBtn");
  const retakeTestBtn = document.getElementById("retakeTestBtn");
  const testProgressLabel = document.getElementById("testProgressLabel");
  const testLevelBadge = document.getElementById("testLevelBadge");
  const testProgressFill = document.getElementById("testProgressFill");
  const testQuestionText = document.getElementById("testQuestionText");
  const testOptions = document.getElementById("testOptions");
  const resultLevelBadge = document.getElementById("resultLevelBadge");
  const resultScoreLine = document.getElementById("resultScoreLine");
  const resultAdvice = document.getElementById("resultAdvice");
  const goRecommendedBtn = document.getElementById("goRecommendedBtn");

  // Course Elements
  const tabA1Btn = document.getElementById("tabA1Btn");
  const tabA2Btn = document.getElementById("tabA2Btn");
  const courseLessonsGrid = document.getElementById("courseLessonsGrid");

  // Results Elements
  const resTestLevel = document.getElementById("resTestLevel");
  const resTestScore = document.getElementById("resTestScore");
  const resA1Progress = document.getElementById("resA1Progress");
  const resA2Progress = document.getElementById("resA2Progress");
  const resultsHistoryList = document.getElementById("resultsHistoryList");
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  // Tools Grid
  const toolsGrid = document.getElementById("toolsGrid");

  // Lesson Modal
  const lessonModal = document.getElementById("lessonModal");
  const lessonModalClose = document.getElementById("lessonModalClose");
  const lmLevelTag = document.getElementById("lmLevelTag");
  const lmTitle = document.getElementById("lmTitle");
  const lmContentView = document.getElementById("lmContentView");
  const lmExplanation = document.getElementById("lmExplanation");
  const lmExamples = document.getElementById("lmExamples");
  const lmStartQuizBtn = document.getElementById("lmStartQuizBtn");
  const lmQuizView = document.getElementById("lmQuizView");
  const lmQuizProgress = document.getElementById("lmQuizProgress");
  const lmQuizQuestion = document.getElementById("lmQuizQuestion");
  const lmQuizOptions = document.getElementById("lmQuizOptions");
  const lmResultView = document.getElementById("lmResultView");
  const lmScoreBadge = document.getElementById("lmScoreBadge");
  const lmResultMsg = document.getElementById("lmResultMsg");
  const lmDoneBtn = document.getElementById("lmDoneBtn");
  const toastEl = document.getElementById("toast");

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Mobile Menu
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Placement Test Logic
  let testIdx = 0;
  let testScore = 0;

  function startTest() {
    testIdx = 0;
    testScore = 0;
    testIntro.style.display = "none";
    testResultEl.style.display = "none";
    testActive.style.display = "block";
    renderTestQuestion();
  }

  function renderTestQuestion() {
    const q = levelTestQuestions[testIdx];
    testProgressLabel.textContent = `${testIdx + 1} / ${levelTestQuestions.length}`;
    testLevelBadge.textContent = q.level;
    testProgressFill.style.width = `${((testIdx + 1) / levelTestQuestions.length) * 100}%`;
    testQuestionText.textContent = q.q;
    testOptions.innerHTML = "";

    q.opts.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleTestAnswer(btn, i, q.ans));
      testOptions.appendChild(btn);
    });
  }

  function handleTestAnswer(btn, chosen, correct) {
    const all = testOptions.querySelectorAll(".quiz-opt");
    all.forEach((b, idx) => {
      b.disabled = true;
      if (idx === correct) b.classList.add("correct");
    });
    if (chosen === correct) {
      testScore++;
    } else {
      btn.classList.add("wrong");
    }

    setTimeout(() => {
      testIdx++;
      if (testIdx < levelTestQuestions.length) {
        renderTestQuestion();
      } else {
        finishTest();
      }
    }, 550);
  }

  function computeCefrLevel(score) {
    if (score >= 16) return "B2";
    if (score >= 11) return "B1";
    if (score >= 6) return "A2";
    return "A1";
  }

  function finishTest() {
    const level = computeCefrLevel(testScore);
    state.testResult = { level, score: testScore, total: levelTestQuestions.length };
    saveState();

    testActive.style.display = "none";
    testResultEl.style.display = "block";
    renderTestResultBox();
    renderSummaryAndResults();
  }

  function renderTestResultBox() {
    if (!state.testResult) return;
    const { level, score, total } = state.testResult;
    const dict = i18n[lang];
    resultLevelBadge.textContent = level;
    resultScoreLine.textContent = `${dict.testScorePrefix} ${score} / ${total}`;
    resultAdvice.textContent = dict.advice[level];
  }

  startTestBtn.addEventListener("click", startTest);
  retakeTestBtn.addEventListener("click", startTest);
  goRecommendedBtn.addEventListener("click", () => {
    if (state.testResult && state.testResult.level === "A2") {
      switchCourseTab("A2");
    } else {
      switchCourseTab("A1");
    }
  });

  // Courses Render & Lesson Modal
  function switchCourseTab(course) {
    activeCourseTab = course;
    tabA1Btn.classList.toggle("active", course === "A1");
    tabA2Btn.classList.toggle("active", course === "A2");
    renderCourseLessons();
  }

  tabA1Btn.addEventListener("click", () => switchCourseTab("A1"));
  tabA2Btn.addEventListener("click", () => switchCourseTab("A2"));

  function renderCourseLessons() {
    const dict = i18n[lang];
    const list = coursesData[activeCourseTab];
    courseLessonsGrid.innerHTML = "";

    list.forEach((lesson) => {
      const done = state.completedLessons[lesson.id];
      const title = lang === "uz" ? lesson.titleUz : lesson.titleEn;
      const card = document.createElement("article");
      card.className = "glass-card course-lesson-card";
      card.innerHTML = `
        <div class="lesson-left">
          <div class="lesson-num-box">${lesson.num}</div>
          <div>
            <h3 style="font-size: 1.05rem; margin-bottom: 3px;">${activeCourseTab} • ${title}</h3>
            <span class="lesson-meta">${done ? `${dict.doneBadge} (${done.score}/${done.total})` : dict.startLessonBtn}</span>
          </div>
        </div>
        <span class="btn btn-sm btn-primary">${dict.openBtn}</span>
      `;
      card.addEventListener("click", () => openLessonModal(activeCourseTab, lesson));
      courseLessonsGrid.appendChild(card);
    });
  }

  let currentModalLesson = null;
  let lmQuizIdx = 0;
  let lmQuizScore = 0;

  function openLessonModal(courseCode, lesson) {
    currentModalLesson = { courseCode, lesson };
    lmLevelTag.textContent = `${courseCode} • ${lang === "uz" ? `${lesson.num}-dars` : `Lesson ${lesson.num}`}`;
    lmTitle.textContent = lang === "uz" ? lesson.titleUz : lesson.titleEn;
    lmExplanation.textContent = lang === "uz" ? lesson.expUz : lesson.expEn;

    lmExamples.innerHTML = "";
    lesson.examples.forEach((ex) => {
      const row = document.createElement("div");
      row.className = "lm-example-row";
      const txt = document.createElement("div");
      txt.innerHTML = `<strong>${ex.en}</strong><span>${ex.uz}</span>`;
      const spk = document.createElement("button");
      spk.type = "button";
      spk.className = "btn btn-sm btn-secondary";
      spk.textContent = "🔊";
      spk.setAttribute("aria-label", "Listen");
      spk.addEventListener("click", () => {
        if (window.MashhuraSpeech) {
          window.MashhuraSpeech.speakEnglish(ex.en, null);
        }
      });
      row.appendChild(txt);
      row.appendChild(spk);
      lmExamples.appendChild(row);
    });

    lmContentView.style.display = "block";
    lmQuizView.style.display = "none";
    lmResultView.style.display = "none";

    lessonModal.classList.add("open");
    lessonModal.setAttribute("aria-hidden", "false");
  }

  function closeLessonModal() {
    lessonModal.classList.remove("open");
    lessonModal.setAttribute("aria-hidden", "true");
  }

  lessonModalClose.addEventListener("click", closeLessonModal);
  lessonModal.addEventListener("click", (e) => {
    if (e.target === lessonModal) closeLessonModal();
  });

  lmStartQuizBtn.addEventListener("click", () => {
    if (!currentModalLesson) return;
    lmQuizIdx = 0;
    lmQuizScore = 0;
    lmContentView.style.display = "none";
    lmQuizView.style.display = "block";
    renderLessonQuizQ();
  });

  function renderLessonQuizQ() {
    const q = currentModalLesson.lesson.quiz[lmQuizIdx];
    const total = currentModalLesson.lesson.quiz.length;
    lmQuizProgress.textContent = `${lmQuizIdx + 1} / ${total}`;
    lmQuizQuestion.textContent = q.q;
    lmQuizOptions.innerHTML = "";

    q.opts.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const all = lmQuizOptions.querySelectorAll(".quiz-opt");
        all.forEach((b, i) => {
          b.disabled = true;
          if (i === q.ans) b.classList.add("correct");
        });
        if (idx === q.ans) lmQuizScore++;
        else btn.classList.add("wrong");

        setTimeout(() => {
          lmQuizIdx++;
          if (lmQuizIdx < total) renderLessonQuizQ();
          else finishLessonQuiz(total);
        }, 550);
      });
      lmQuizOptions.appendChild(btn);
    });
  }

  function finishLessonQuiz(total) {
    const { courseCode, lesson } = currentModalLesson;
    const prev = state.completedLessons[lesson.id];
    const best = prev ? Math.max(prev.score, lmQuizScore) : lmQuizScore;
    state.completedLessons[lesson.id] = {
      course: courseCode,
      titleUz: lesson.titleUz,
      titleEn: lesson.titleEn,
      score: best,
      total
    };
    saveState();

    lmQuizView.style.display = "none";
    lmResultView.style.display = "block";
    lmScoreBadge.textContent = `${lmQuizScore} / ${total}`;
    lmResultMsg.textContent =
      lang === "uz"
        ? "Dars natijangiz brauzerda saqlandi!"
        : "Your lesson score has been saved in your browser!";

    renderCourseLessons();
    renderSummaryAndResults();
  }

  lmDoneBtn.addEventListener("click", closeLessonModal);

  // Summary & Results
  function renderSummaryAndResults() {
    const dict = i18n[lang];
    const a1Done = coursesData.A1.filter((l) => state.completedLessons[l.id]).length;
    const a2Done = coursesData.A2.filter((l) => state.completedLessons[l.id]).length;

    heroA1Stat.textContent = `${a1Done} / 5`;
    heroA2Stat.textContent = `${a2Done} / 5`;
    resA1Progress.textContent = `${a1Done} / 5`;
    resA2Progress.textContent = `${a2Done} / 5`;

    if (state.testResult) {
      const { level, score, total } = state.testResult;
      heroLevelTitle.textContent = `${dict.heroLevelPrefix} ${level}`;
      heroLevelSub.textContent = dict.advice[level];
      resTestLevel.textContent = level;
      resTestScore.textContent = `${dict.testScorePrefix} ${score} / ${total}`;
    } else {
      heroLevelTitle.textContent = dict["hero.noLevel"];
      heroLevelSub.textContent = dict["hero.noLevelSub"];
      resTestLevel.textContent = "—";
      resTestScore.textContent = dict.noTestYet;
    }

    const entries = Object.entries(state.completedLessons);
    resultsHistoryList.innerHTML = "";
    if (entries.length === 0) {
      resultsHistoryList.innerHTML = `<p style="color: var(--text-secondary); font-size: 0.92rem;">${dict.noHistory}</p>`;
      return;
    }

    entries.forEach(([id, item]) => {
      const row = document.createElement("div");
      row.className = "history-row";
      const title = lang === "uz" ? item.titleUz : item.titleEn;
      row.innerHTML = `
        <span><strong>${id}</strong> • ${title}</span>
        <span class="badge-done">${item.score} / ${item.total}</span>
      `;
      resultsHistoryList.appendChild(row);
    });
  }

  resetProgressBtn.addEventListener("click", () => {
    state = { testResult: null, completedLessons: {} };
    saveState();
    testIntro.style.display = "grid";
    testActive.style.display = "none";
    testResultEl.style.display = "none";
    renderCourseLessons();
    renderSummaryAndResults();
    showToast(i18n[lang].resetDone);
  });

  // Render Existing Tools (Preserved!)
  function renderTools() {
    const dict = i18n[lang];
    toolsGrid.innerHTML = "";
    existingTools.forEach((tool) => {
      const t = tool[lang];
      const card = document.createElement("article");
      card.className = "project-card glass-card glow-card";
      card.innerHTML = `
        <div class="project-thumb" style="background: ${tool.gradient}">
          <span class="project-thumb-emoji">${tool.emoji}</span>
        </div>
        <div class="project-body">
          <span class="project-cat">${t.cat}</span>
          <h3>${t.title}</h3>
          <p>${t.desc}</p>
          <div class="project-tags">
            ${tool.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join("")}
          </div>
          <a href="${tool.url}" class="btn btn-sm btn-primary project-open-btn">${dict.openBtn}</a>
        </div>
      `;
      toolsGrid.appendChild(card);
    });
  }

  // Language Switcher
  function applyLanguage(newLang) {
    lang = newLang === "en" ? "en" : "uz";
    storageSet(LANG_KEY, lang);
    document.documentElement.lang = lang;

    langBtns.forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    tabA1Btn.textContent = dict.tabA1;
    tabA2Btn.textContent = dict.tabA2;

    renderCourseLessons();
    renderTools();
    renderSummaryAndResults();
    renderTestResultBox();
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Initialize
  applyLanguage(lang);
})();
