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

  const i18n = window.I18N.translations;

  // 20-Question Placement Test (A1 -> B2)
  // Note: kk, tg, prs explanations are [MT - needs native review]
  const levelTestQuestions = [
    {
      level: "A1", q: "I ___ a student.", opts: ["am", "is", "are", "be"], ans: 0,
      explain: {
        uz: "'I' olmoshi bilan har doim 'am' ishlatiladi (I am). 'is' — he/she/it, 'are' — you/we/they uchun.",
        en: "Always use 'am' with 'I' (I am). 'is' is for he/she/it and 'are' is for you/we/they.",
        kk: "'I' есімдігімен әрқашан 'am' қолданылады (I am). 'is' — he/she/it, 'are' — you/we/they үшін.",
        tg: "Бо ҷонишини 'I' ҳамеша 'am' истифода мешавад (I am). 'is' барои he/she/it ва 'are' барои you/we/they аст.",
        prs: "همراه با 'I' همیشه از 'am' استفاده می‌شود (I am). 'is' برای he/she/it و 'are' برای you/we/they است."
      }
    },
    {
      level: "A1", q: "She ___ in Tashkent.", opts: ["live", "lives", "living", "to live"], ans: 1,
      explain: {
        uz: "Present Simpleda 'he/she/it' bilan fe'lga '-s' qo'shiladi: She lives.",
        en: "In Present Simple, add '-s' to the verb after he/she/it: She lives.",
        kk: "Present Simple шағында he/she/it-тен кейін етістікке '-s' жалғанады: She lives.",
        tg: "Дар Present Simple пас аз he/she/it ба феъл '-s' илова мешавад: She lives.",
        prs: "در زمان حال ساده بعد از he/she/it به فعل '-s' اضافه می‌شود: She lives."
      }
    },
    {
      level: "A1", q: "___ is your name?", opts: ["Who", "Where", "What", "When"], ans: 2,
      explain: {
        uz: "Ismni so'rashda 'What' (nima) ishlatiladi: What is your name?",
        en: "Use 'What' to ask about a name or thing: What is your name?",
        kk: "Есімді сұрау үшін 'What' (не) қолданылады: What is your name?",
        tg: "Барои пурсидани ном 'What' истифода мешавад: What is your name?",
        prs: "برای پرسیدن نام از 'What' استفاده می‌شود: What is your name?"
      }
    },
    {
      level: "A1", q: "I have ___ apple.", opts: ["a", "an", "two", "the"], ans: 1,
      explain: {
        uz: "'Apple' unli tovush bilan boshlangani uchun 'an' artikli qo'yiladi: an apple.",
        en: "Use 'an' before words starting with a vowel sound: an apple.",
        kk: "'Apple' дауысты дыбыстан басталғандықтан 'an' артиклі қолданылады: an apple.",
        tg: "Азбаски 'apple' бо садонок оғоз мешавад, артикли 'an' гузошта мешавад: an apple.",
        prs: "چون 'apple' با صدای مصوت شروع می‌شود، از 'an' استفاده می‌کنیم: an apple."
      }
    },
    {
      level: "A1", q: "They ___ playing football now.", opts: ["is", "am", "are", "was"], ans: 2,
      explain: {
        uz: "'They' ko'plik olmoshi bo'lgani uchun hozirgi zamonda 'are' ishlatiladi: They are playing.",
        en: "'They' is plural, so use 'are' in Present Continuous: They are playing.",
        kk: "'They' көпше түрде болғандықтан осы шақта 'are' қолданылады: They are playing.",
        tg: "'They' шумораи ҷамъ аст, бинобар ин 'are' истифода мешавад: They are playing.",
        prs: "'They' جمع است، پس از 'are' استفاده می‌شود: They are playing."
      }
    },
    {
      level: "A2", q: "Yesterday, we ___ to the park.", opts: ["go", "goes", "went", "gone"], ans: 2,
      explain: {
        uz: "'Yesterday' o'tgan zamonni bildiradi. 'Go' noto'g'ri fe'l bo'lib, V2 shakli 'went' bo'ladi.",
        en: "'Yesterday' signals Past Simple. 'Go' is irregular, so its past form is 'went'.",
        kk: "'Yesterday' өткен шақты білдіреді. 'Go' бұрыс етістігінің өткен шақ түрі — 'went'.",
        tg: "'Yesterday' замони гузаштаро нишон медиҳад. Шакли гузаштаи 'go' — 'went' аст.",
        prs: "'Yesterday' زمان گذشته را نشان می‌دهد و شکل گذشته 'go' برابر با 'went' است."
      }
    },
    {
      level: "A2", q: "This book is ___ than that one.", opts: ["good", "better", "best", "more good"], ans: 1,
      explain: {
        uz: "'Good' sifatining qiyosiy darajasi noto'g'ri shaklda yasaladi: good -> better -> best.",
        en: "'Good' has an irregular comparative form: better (never 'more good').",
        kk: "'Good' сын есімінің салыстырмалы шырайы бұрыс жасалады: better ('more good' емес).",
        tg: "Дараҷаи қиёсии 'good' истисноӣ аст: better (на 'more good').",
        prs: "صفت تفضیلی 'good' بی‌قاعده است و به شکل 'better' می‌آید (نه more good)."
      }
    },
    {
      level: "A2", q: "You ___ wear a seatbelt in a car.", opts: ["must", "can't", "would", "did"], ans: 0,
      explain: {
        uz: "Qoida va majburiyatni bildirish uchun 'must' modal fe'li ishlatiladi.",
        en: "Use 'must' to express a rule or strong obligation.",
        kk: "Міндет пен ережені білдіру үшін 'must' модаль етістігі қолданылады.",
        tg: "Барои ифодаи қоида ва уҳдадорӣ феъли модалии 'must' истифода мешавад.",
        prs: "برای بیان قانون و الزام از فعل کمکی 'must' استفاده می‌شود."
      }
    },
    {
      level: "A2", q: "I am going ___ English every day.", opts: ["learn", "to learn", "learning", "learned"], ans: 1,
      explain: {
        uz: "'Be going to + V1' tuzilmasida fe'l oldidan 'to' qo'yiladi: going to learn.",
        en: "The future structure is 'be going to + base verb': going to learn.",
        kk: "'Be going to + етістік' құрылымында 'to' қойылады: going to learn.",
        tg: "Дар сохтори 'be going to + феъл' пеш аз феъл 'to' меояд: going to learn.",
        prs: "در ساختار 'be going to + فعل' باید از 'to' استفاده شود: going to learn."
      }
    },
    {
      level: "A2", q: "How ___ brothers do you have?", opts: ["much", "many", "any", "some"], ans: 1,
      explain: {
        uz: "'Brothers' sanaladigan ko'plik ot bo'lgani uchun 'How many' ishlatiladi ('much' sanalmaydiganlar bilan).",
        en: "Use 'How many' with countable plural nouns like 'brothers' ('much' is for uncountable nouns).",
        kk: "'Brothers' саналатын көпше зат есім болғандықтан 'How many' қолданылады.",
        tg: "'Brothers' исми шуморидашавандаи ҷамъ аст, бинобар ин 'How many' истифода мешавад.",
        prs: "چون 'brothers' اسم جمع قابل شمارش است، از 'How many' استفاده می‌کنیم."
      }
    },
    {
      level: "B1", q: "I have lived here ___ 2021.", opts: ["for", "since", "from", "during"], ans: 1,
      explain: {
        uz: "Aniq boshlanish vaqti (2021) bilan 'since', davomiylik (3 years) bilan 'for' ishlatiladi.",
        en: "Use 'since' with a specific starting point (2021), and 'for' with a duration.",
        kk: "Нақты басталу уақытымен (2021) 'since', ал ұзақтықпен 'for' қолданылады.",
        tg: "Бо нуқтаи оғози мушаххас (2021) 'since' ва бо давомнокӣ 'for' истифода мешавад.",
        prs: "برای نقطه شروع مشخص (۲۰۲۱) از 'since' و برای مدت زمان از 'for' استفاده می‌شود."
      }
    },
    {
      level: "B1", q: "If it rains tomorrow, we ___ at home.", opts: ["stay", "stayed", "will stay", "would stay"], ans: 2,
      explain: {
        uz: "First Conditional (real kelajak sharti): If + Present Simple, will + V1.",
        en: "First Conditional for real future possibilities uses: If + Present Simple, will + base verb.",
        kk: "First Conditional (нақты келер шақ шарты): If + Present Simple, will + етістік.",
        tg: "Шартии якум (First Conditional): If + Present Simple, will + феъл.",
        prs: "در شرطی نوع اول برای آینده واقعی از 'If + حال ساده، will + فعل' استفاده می‌شود."
      }
    },
    {
      level: "B1", q: "The project ___ by Mashhura yesterday.", opts: ["finished", "was finished", "is finishing", "has finish"], ans: 1,
      explain: {
        uz: "Majhul nisbat (Past Passive): loyiha bajarildi -> was/were + V3 (was finished).",
        en: "Past Simple Passive uses 'was/were + past participle': was finished.",
        kk: "Өткен шақ ырықсыз етісі (Past Passive): was/were + V3 -> was finished.",
        tg: "Тарзи мафъули гузашта (Past Passive): was/were + V3 -> was finished.",
        prs: "ساختار مجهول گذشته ساده به‌صورت 'was/were + اسم مفعول' است: was finished."
      }
    },
    {
      level: "B1", q: "She asked me where I ___.", opts: ["live", "lived", "am living", "will live"], ans: 1,
      explain: {
        uz: "O'zlashtirma gapda (Reported Speech) bosh fe'l o'tgan zamonda ('asked') bo'lsa, ichki fe'l ham o'tgan zamonga o'tadi: lived.",
        en: "In Reported Speech after a past reporting verb ('asked'), backshift the verb to past: lived.",
        kk: "Төлеу сөзде ('asked') басыңқы етістік өткен шақта болса, бағыныңқы етістік те өткен шаққа ауысады: lived.",
        tg: "Дар нутқи маъқул пас аз феъли гузашта ('asked') замони феъл ба гузашта мегузарад: lived.",
        prs: "در نقل‌قول غیرمستقیم بعد از فعل گذشته ('asked')، فعل جمله نیز به گذشته می‌رود: lived."
      }
    },
    {
      level: "B1", q: "He is interested ___ learning new languages.", opts: ["on", "at", "in", "for"], ans: 2,
      explain: {
        uz: "'Interested' sifati har doim 'in' predlogi bilan keladi: interested in.",
        en: "The adjective 'interested' is always followed by the preposition 'in': interested in.",
        kk: "'Interested' сын есімі әрқашан 'in' көмекші сөзімен келеді: interested in.",
        tg: "Сифати 'interested' ҳамеша бо пешоянди 'in' меояд: interested in.",
        prs: "صفت 'interested' همیشه با حرف اضافه 'in' به کار می‌رود: interested in."
      }
    },
    {
      level: "B2", q: "If I ___ more time, I would learn Japanese too.", opts: ["have", "had", "will have", "would have"], ans: 1,
      explain: {
        uz: "Second Conditional (xayoliy shart): If + Past Simple (had), would + V1.",
        en: "Second Conditional for unreal present situations uses: If + Past Simple (had), would + base verb.",
        kk: "Second Conditional (қиялдағы шарт): If + Past Simple (had), would + етістік.",
        tg: "Шартии дуюм (Second Conditional): If + Past Simple (had), would + феъл.",
        prs: "در شرطی نوع دوم برای وضعیت غیرواقعی از 'If + گذشته ساده (had)، would + فعل' استفاده می‌شود."
      }
    },
    {
      level: "B2", q: "By next year, she ___ her university degree.", opts: ["will finish", "will have finished", "finishes", "finished"], ans: 1,
      explain: {
        uz: "'By + kelajak vaqt' bilan Future Perfect ishlatiladi: will have + V3 (will have finished).",
        en: "With 'By + future time', use Future Perfect: will have + past participle (will have finished).",
        kk: "'By + келер уақыт' тіркесімен Future Perfect қолданылады: will have finished.",
        tg: "Бо 'By + вақти оянда' замони Future Perfect истифода мешавад: will have finished.",
        prs: "با 'By + زمان آینده' از آینده کامل استفاده می‌شود: will have finished."
      }
    },
    {
      level: "B2", q: "Not only ___ English, but she also writes clean code.", opts: ["she speaks", "does she speak", "speaks she", "is she speak"], ans: 1,
      explain: {
        uz: "Gap 'Not only' bilan boshlanganda inversiya bo'ladi (yordamchi fe'l egadan oldin keladi): does she speak.",
        en: "Negative adverbs like 'Not only' at the start require inversion: auxiliary + subject + verb (does she speak).",
        kk: "Сөйлем 'Not only'-ден басталғанда инверсия қолданылады: does she speak.",
        tg: "Вақте ҷумла бо 'Not only' оғоз мешавад, инверсия лозим аст: does she speak.",
        prs: "وقتی جمله با 'Not only' شروع شود، وارونگی لازم است: does she speak."
      }
    },
    {
      level: "B2", q: "I wish I ___ taller.", opts: ["am", "was", "were", "will be"], ans: 2,
      explain: {
        uz: "'I wish' dan keyin hozirgi xayoliy istak uchun barcha shaxslar bilan 'were' ishlatiladi.",
        en: "After 'I wish' for unreal present wishes, formal grammar uses 'were' for all subjects.",
        kk: "'I wish'-тен кейін қиялдағы тілек үшін барлық жақтарда 'were' қолданылады.",
        tg: "Пас аз 'I wish' барои орзуи ғайривоқеии ҳозира 'were' истифода мешавад.",
        prs: "بعد از 'I wish' برای آرزوی غیرواقعی در حال، از 'were' برای همه فاعل‌ها استفاده می‌شود."
      }
    },
    {
      level: "B2", q: "Despite ___ tired, he kept practicing.", opts: ["be", "being", "to be", "was"], ans: 1,
      explain: {
        uz: "'Despite' predlogidan keyin ot yoki gerund (V-ing) keladi: Despite being.",
        en: "'Despite' is a preposition and must be followed by a noun or -ing form (gerund): Despite being.",
        kk: "'Despite' сөзінен кейін зат есім немесе герундий (-ing) келеді: Despite being.",
        tg: "Пас аз 'Despite' исм ё герундий (-ing) меояд: Despite being.",
        prs: "بعد از 'Despite' باید اسم یا فعل با '-ing' بیاید: Despite being."
      }
    }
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
          // [MT - needs native review for kk, tg, prs]
          { q: "I ___ happy today.", opts: ["am", "is", "are", "be"], ans: 0, explain: {
            uz: "'I' bilan har doim 'am' ishlatiladi (I am).", en: "Always use 'am' with 'I' (I am).",
            kk: "'I' есімдігімен әрқашан 'am' қолданылады (I am).", tg: "Бо 'I' ҳамеша 'am' истифода мешавад (I am).", prs: "همراه با 'I' همیشه 'am' می‌آید (I am)."
          }},
          { q: "They ___ from Uzbekistan.", opts: ["am", "is", "are", "was"], ans: 2, explain: {
            uz: "'They' ko'plik olmoshi bilan hozirgi zamonda 'are' keladi.", en: "Use 'are' with plural subjects like 'they'.",
            kk: "'They' көпше есімдігімен 'are' қолданылады.", tg: "Бо 'they' (ҷамъ) 'are' истифода мешавад.", prs: "با 'they' (جمع) از 'are' استفاده می‌شود."
          }},
          { q: "He ___ my friend.", opts: ["am", "is", "are", "were"], ans: 1, explain: {
            uz: "'He/She/It' birlik olmoshlari bilan 'is' ishlatiladi.", en: "Use 'is' with singular third-person subjects (he/she/it).",
            kk: "'He/She/It' жекеше есімдіктерімен 'is' қолданылады.", tg: "Бо 'he/she/it' 'is' истифода мешавад.", prs: "با 'he/she/it' از 'is' استفاده می‌شود."
          }},
          { q: "You ___ very kind.", opts: ["am", "is", "are", "be"], ans: 2, explain: {
            uz: "'You' olmoshi bilan har doim 'are' ishlatiladi (You are).", en: "Always use 'are' with 'you' (You are).",
            kk: "'You' есімдігімен әрқашан 'are' қолданылады.", tg: "Бо 'you' ҳамеша 'are' истифода мешавад.", prs: "با 'you' همیشه از 'are' استفاده می‌شود."
          }}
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
          { q: "She ___ to school by bus.", opts: ["go", "goes", "going", "went"], ans: 1, explain: {
            uz: "Present Simpleda 'she' bilan fe'lga '-es' qo'shiladi: goes.", en: "In Present Simple, add '-es' after 'she': goes.",
            kk: "Present Simple-де 'she'-ден кейін '-es' жалғанады: goes.", tg: "Дар Present Simple пас аз 'she' '-es' меояд: goes.", prs: "در حال ساده بعد از 'she' به فعل '-es' اضافه می‌شود: goes."
          }},
          { q: "I ___ books every evening.", opts: ["read", "reads", "reading", "to read"], ans: 0, explain: {
            uz: "'I' bilan Present Simpleda fe'l o'zgarishsiz (V1) keladi: I read.", en: "With 'I', use the base verb in Present Simple: I read.",
            kk: "'I' есімдігімен етістік түбір күйінде қалады: I read.", tg: "Бо 'I' феъл бе тағйир меояд: I read.", prs: "با 'I' شکل ساده فعل به کار می‌رود: I read."
          }},
          { q: "___ he speak English?", opts: ["Do", "Does", "Is", "Are"], ans: 1, explain: {
            uz: "'He/She/It' bilan savol tuzishda 'Does' ishlatiladi.", en: "Use 'Does' to form Present Simple questions with he/she/it.",
            kk: "'He/She/It' үшін сұрақ 'Does' арқылы жасалады.", tg: "Бо 'he/she/it' савол бо 'Does' сохта мешавад.", prs: "برای سؤال با 'he/she/it' از 'Does' استفاده می‌شود."
          }},
          { q: "We ___ not watch TV much.", opts: ["do", "does", "are", "is"], ans: 0, explain: {
            uz: "'We' bilan inkor gapda 'do not' (don't) ishlatiladi.", en: "Use 'do not' with 'we' for negative Present Simple sentences.",
            kk: "'We' есімдігімен болымсыз түрде 'do not' қолданылады.", tg: "Бо 'we' шакли манфӣ бо 'do not' сохта мешавад.", prs: "با 'we' برای منفی کردن از 'do not' استفاده می‌شود."
          }}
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
          { q: "The meeting is ___ 9:00 AM.", opts: ["in", "on", "at", "to"], ans: 2, explain: {
            uz: "Aniq soat oldidan har doim 'at' ishlatiladi: at 9:00 AM.", en: "Use 'at' before exact clock times: at 9:00 AM.",
            kk: "Нақты сағат алдында 'at' қолданылады: at 9:00 AM.", tg: "Пеш аз соати дақиқ 'at' меояд: at 9:00 AM.", prs: "قبل از ساعت دقیق از 'at' استفاده می‌شود: at 9:00 AM."
          }},
          { q: "I have a test ___ Friday.", opts: ["at", "on", "in", "by"], ans: 1, explain: {
            uz: "Hafta kunlari oldidan 'on' ishlatiladi: on Friday.", en: "Use 'on' before days of the week: on Friday.",
            kk: "Апта күндерінің алдында 'on' қолданылады: on Friday.", tg: "Пеш аз рӯзҳои ҳафта 'on' меояд: on Friday.", prs: "قبل از روزهای هفته از 'on' استفاده می‌شود: on Friday."
          }},
          { q: "What comes after Tuesday?", opts: ["Monday", "Wednesday", "Sunday", "Friday"], ans: 1, explain: {
            uz: "Seshanbadan (Tuesday) keyin chorshanba (Wednesday) keladi.", en: "Wednesday comes right after Tuesday.",
            kk: "Сейсенбіден (Tuesday) кейін сәрсенбі (Wednesday) келеді.", tg: "Пас аз сешанбе (Tuesday) чоршанбе (Wednesday) меояд.", prs: "بعد از سه‌شنبه (Tuesday) چهارشنبه (Wednesday) می‌آید."
          }},
          { q: "Ten plus five is ___.", opts: ["fourteen", "fifteen", "fifty", "twelve"], ans: 1, explain: {
            uz: "10 + 5 = 15 (fifteen). 'Fifty' esa 50 degani.", en: "10 + 5 = 15 (fifteen). 'Fifty' means 50.",
            kk: "10 + 5 = 15 (fifteen). 'Fifty' — 50 деген сөз.", tg: "10 + 5 = 15 (fifteen). 'Fifty' маънои 50-ро дорад.", prs: "۱۰ + ۵ = ۱۵ (fifteen). 'Fifty' به معنای ۵۰ است."
          }}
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
          { q: "She bought ___ orange.", opts: ["a", "an", "two", "many"], ans: 1, explain: {
            uz: "'Orange' unli tovush bilan boshlanadi, shuning uchun 'an' qo'yiladi.", en: "'Orange' starts with a vowel sound, so use 'an'.",
            kk: "'Orange' дауысты дыбыстан басталғандықтан 'an' қолданылады.", tg: "'Orange' бо садонок оғоз мешавад, пас 'an' лозим аст.", prs: "'Orange' با صدای مصوت شروع می‌شود، پس 'an' می‌آید."
          }},
          { q: "He is ___ engineer.", opts: ["a", "an", "the", "one"], ans: 1, explain: {
            uz: "'Engineer' unli tovush ('e') bilan boshlangani uchun 'an' ishlatiladi.", en: "Use 'an' before 'engineer' because it starts with a vowel sound.",
            kk: "'Engineer' дауысты дыбыстан басталғандықтан 'an' қолданылады.", tg: "Пеш аз 'engineer' 'an' меояд, чун бо садонок оғоз мешавад.", prs: "قبل از 'engineer' چون با مصوت شروع می‌شود، 'an' می‌آید."
          }},
          { q: "Plural of 'city' is ___.", opts: ["citys", "cities", "cityes", "city"], ans: 1, explain: {
            uz: "Undosh + y bilan tugagan otlarda ko'plikda 'y' -> 'ies' ga o'zgaradi: cities.", en: "When a noun ends in consonant + y, change 'y' to 'ies': cities.",
            kk: "Дауыссыз + y-ға аяқталған сөздерде 'y' -> 'ies' болып өзгереді: cities.", tg: "Дар исмҳои бо ҳамсадо + y анҷомёфта 'y' ба 'ies' иваз мешавад: cities.", prs: "در اسم‌های ختم‌شده به صامت + y، حرف 'y' به 'ies' تبدیل می‌شود: cities."
          }},
          { q: "Look at ___ moon!", opts: ["a", "an", "the", "some"], ans: 2, explain: {
            uz: "Dunyoda yagona bo'lgan narsalar (moon, sun) oldidan 'the' ishlatiladi.", en: "Use 'the' for unique things in the world like 'the moon' or 'the sun'.",
            kk: "Әлемде жалғыз нәрселердің алдында 'the' қолданылады: the moon.", tg: "Барои чизҳои ягона дар олам 'the' истифода мешавад: the moon.", prs: "برای چیزهای یکتا در جهان مانند ماه و خورشید از 'the' استفاده می‌شود."
          }}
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
          { q: "___ do you live?", opts: ["Who", "Where", "What", "Which"], ans: 1, explain: {
            uz: "Joy/manzilni so'rashda 'Where' (qayerda) ishlatiladi.", en: "Use 'Where' to ask about a place or location.",
            kk: "Орынды сұрау үшін 'Where' (қайда) қолданылады.", tg: "Барои пурсидани макон 'Where' истифода мешавад.", prs: "برای پرسیدن مکان از 'Where' استفاده می‌شود."
          }},
          { q: "___ is your favorite teacher?", opts: ["Who", "Where", "When", "Why"], ans: 0, explain: {
            uz: "Shaxs (kim) haqida so'rashda 'Who' ishlatiladi.", en: "Use 'Who' to ask about a person.",
            kk: "Адам туралы сұрау үшін 'Who' (кім) қолданылады.", tg: "Барои пурсидани шахс 'Who' истифода мешавад.", prs: "برای پرسیدن درباره شخص از 'Who' استفاده می‌شود."
          }},
          { q: "___ does the class start?", opts: ["Who", "When", "What", "How many"], ans: 1, explain: {
            uz: "Vaqtni (qachon) so'rashda 'When' ishlatiladi.", en: "Use 'When' to ask about time.",
            kk: "Уақытты сұрау үшін 'When' (қашан) қолданылады.", tg: "Барои пурсидани вақт 'When' истифода мешавад.", prs: "برای پرسیدن زمان از 'When' استفاده می‌شود."
          }},
          { q: "___ are you smiling?", opts: ["Why", "Where", "Who", "Which"], ans: 0, explain: {
            uz: "Sababni (nega) so'rashda 'Why' ishlatiladi.", en: "Use 'Why' to ask for a reason.",
            kk: "Себепті сұрау үшін 'Why' (неге) қолданылады.", tg: "Барои пурсидани сабаб 'Why' истифода мешавад.", prs: "برای پرسیدن دلیل از 'Why' استفاده می‌شود."
          }}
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
          { q: "She ___ a letter yesterday.", opts: ["write", "writes", "wrote", "written"], ans: 2, explain: {
            uz: "'Yesterday' o'tgan zamonni bildiradi; 'write' fe'lining V2 shakli 'wrote'.", en: "'Yesterday' requires Past Simple. The past form of 'write' is 'wrote'.",
            kk: "'Yesterday' өткен шақты білдіреді; 'write' етістігінің өткен түрі — 'wrote'.", tg: "'Yesterday' замони гузаштаро талаб мекунад; шакли гузаштаи 'write' — 'wrote' аст.", prs: "'Yesterday' گذشته ساده می‌خواهد و شکل گذشته 'write' برابر 'wrote' است."
          }},
          { q: "___ you go to class on Monday?", opts: ["Do", "Did", "Was", "Were"], ans: 1, explain: {
            uz: "O'tgan zamonda asosiy fe'l ('go') bilan savol 'Did' yordamida tuziladi.", en: "Use 'Did' to ask Past Simple questions with a main verb like 'go'.",
            kk: "Өткен шақта негізгі етістікпен сұрақ 'Did' арқылы жасалады.", tg: "Дар замони гузашта савол бо феъли асосӣ бо 'Did' сохта мешавад.", prs: "در گذشته ساده برای سؤال با فعل اصلی از 'Did' استفاده می‌شود."
          }},
          { q: "They ___ very happy last night.", opts: ["was", "were", "are", "be"], ans: 1, explain: {
            uz: "'They' ko'plik olmoshi bilan o'tgan zamonda 'were' ishlatiladi.", en: "Use 'were' with plural 'they' in the past.",
            kk: "'They' көпше есімдігімен өткен шақта 'were' қолданылады.", tg: "Бо 'they' дар замони гузашта 'were' меояд.", prs: "با 'they' در زمان گذشته از 'were' استفاده می‌شود."
          }},
          { q: "I didn't ___ him at the library.", opts: ["saw", "seen", "see", "sees"], ans: 2, explain: {
            uz: "'Didn't' dan keyin fe'l har doim oddiy (V1) shaklda keladi: didn't see.", en: "After 'didn't', always use the base form of the verb: didn't see.",
            kk: "'Didn't'-тен кейін етістік әрқашан түбір күйінде келеді: didn't see.", tg: "Пас аз 'didn't' феъл ҳамеша дар шакли асосӣ меояд: didn't see.", prs: "بعد از 'didn't' همیشه شکل ساده فعل می‌آید: didn't see."
          }}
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
          { q: "We ___ going to travel next month.", opts: ["is", "am", "are", "will"], ans: 2, explain: {
            uz: "'We' bilan 'be going to' tuzilmasida 'are' ishlatiladi: We are going to.", en: "Use 'are' with 'we' in 'be going to': We are going to.",
            kk: "'We' есімдігімен 'are going to' қолданылады.", tg: "Бо 'we' сохтор 'are going to' мешавад.", prs: "با 'we' در این ساختار از 'are' استفاده می‌شود: We are going to."
          }},
          { q: "Don't worry, I ___ call you soon.", opts: ["am", "will", "going", "did"], ans: 1, explain: {
            uz: "Tezkor va'da va qarorlar uchun 'will + V1' ishlatiladi: I will call.", en: "Use 'will + base verb' for promises and spontaneous decisions.",
            kk: "Уәде мен жылдам шешім үшін 'will + етістік' қолданылады.", tg: "Барои ваъда ва қарори фаврӣ 'will + феъл' истифода мешавад.", prs: "برای وعده و تصمیم فوری از 'will + فعل' استفاده می‌شود."
          }},
          { q: "She is ___ to buy a new laptop.", opts: ["go", "goes", "going", "went"], ans: 2, explain: {
            uz: "Reja bildirish tuzilmasi 'is going to' shaklida bo'ladi.", en: "The planned future structure is 'is going to'.",
            kk: "Жоспарды білдіретін құрылым 'is going to' болады.", tg: "Сохтори нақшаи оянда 'is going to' аст.", prs: "ساختار برنامه‌ریزی برای آینده 'is going to' است."
          }},
          { q: "Will they ___ the project?", opts: ["finish", "finished", "finishing", "to finish"], ans: 0, explain: {
            uz: "'Will' modal fe'lidan keyin fe'l 'to' siz oddiy (V1) shaklda keladi: finish.", en: "After 'will', always use the base verb without 'to': finish.",
            kk: "'Will'-ден кейін етістік 'to'-сыз түбір күйде келеді: finish.", tg: "Пас аз 'will' феъл бе 'to' дар шакли асосӣ меояд: finish.", prs: "بعد از 'will' همیشه شکل ساده فعل بدون 'to' می‌آید: finish."
          }}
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
          { q: "My bag is ___ than yours.", opts: ["heavy", "heavier", "heaviest", "more heavy"], ans: 1, explain: {
            uz: "'Heavy' (-y bilan tugagan) qiyosiy darajada 'heavier' bo'ladi.", en: "'Heavy' ends in -y, so its comparative form is 'heavier'.",
            kk: "'Heavy' сөзінің салыстырмалы шырайы — 'heavier'.", tg: "Дараҷаи қиёсии 'heavy' — 'heavier' мешавад.", prs: "شکل تفضیلی 'heavy' برابر 'heavier' است."
          }},
          { q: "She is the ___ student in class.", opts: ["smart", "smarter", "smartest", "more smart"], ans: 2, explain: {
            uz: "'The' artikli bilan orttirma daraja (-est) ishlatiladi: the smartest.", en: "With 'the' for a group superlative, add '-est': the smartest.",
            kk: "'The' артиклімен күшейтпелі шырай (-est) қолданылады: the smartest.", tg: "Бо 'the' дараҷаи олӣ (-est) истифода мешавад: the smartest.", prs: "با 'the' برای صفت عالی از '-est' استفاده می‌شود: the smartest."
          }},
          { q: "This book is ___ interesting than that.", opts: ["much", "more", "most", "very"], ans: 1, explain: {
            uz: "Uzun sifatlar ('interesting') qiyosiy darajada 'more' bilan yasaladi.", en: "Long adjectives like 'interesting' use 'more' for comparatives.",
            kk: "Ұзын сын есімдер ('interesting') салыстырмалы түрде 'more' арқылы жасалады.", tg: "Сифатҳои дароз ('interesting') дар қиёс бо 'more' меоянд.", prs: "صفت‌های چندبخشی مانند 'interesting' برای تفضیلی با 'more' می‌آیند."
          }},
          { q: "Good -> Better -> ___", opts: ["Goodest", "Best", "More good", "Betterest"], ans: 1, explain: {
            uz: "'Good' noto'g'ri sifat: good -> better -> best.", en: "'Good' is irregular: good -> better -> best.",
            kk: "'Good' бұрыс сын есім: good -> better -> best.", tg: "'Good' сифати истисноӣ аст: good -> better -> best.", prs: "'Good' بی‌قاعده است: good -> better -> best."
          }}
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
          { q: "You look tired. You ___ rest.", opts: ["should", "can't", "mustn't", "did"], ans: 0, explain: {
            uz: "Maslahat berish uchun 'should' (dam olishingiz kerak) ishlatiladi.", en: "Use 'should' to give friendly advice.",
            kk: "Кеңес беру үшін 'should' қолданылады.", tg: "Барои додани маслиҳат 'should' истифода мешавад.", prs: "برای توصیه و پیشنهاد از 'should' استفاده می‌شود."
          }},
          { q: "She ___ swim very fast.", opts: ["cans", "can", "to can", "canning"], ans: 1, explain: {
            uz: "Modal fe'llarga ('can') hech qachon '-s' qo'shilmaydi: She can.", en: "Modal verbs like 'can' never take '-s': She can.",
            kk: "Модаль етістіктерге ('can') '-s' жалғанбайды: She can.", tg: "Ба феълҳои модалӣ ('can') '-s' илова намешавад: She can.", prs: "فعل‌های کمکی مانند 'can' هرگز '-s' نمی‌گیرند: She can."
          }},
          { q: "Students ___ be quiet in the exam.", opts: ["must", "shouldn't", "could not", "are"], ans: 0, explain: {
            uz: "Qat'iy qoida va majburiyatni bildirish uchun 'must' ishlatiladi.", en: "Use 'must' to express a strict rule or obligation.",
            kk: "Қатаң ереже мен міндетті білдіру үшін 'must' қолданылады.", tg: "Барои қоидаи қатъӣ ва уҳдадорӣ 'must' истифода мешавад.", prs: "برای بیان قانون قطعی و الزام از 'must' استفاده می‌شود."
          }},
          { q: "Can you ___ me a favor?", opts: ["did", "doing", "do", "to do"], ans: 2, explain: {
            uz: "'Can' dan keyin fe'l oddiy (V1) shaklda keladi: Can you do...", en: "After 'can', always use the base verb: do.",
            kk: "'Can'-нан кейін етістік түбір күйінде келеді: do.", tg: "Пас аз 'can' феъл дар шакли асосӣ меояд: do.", prs: "بعد از 'can' همیشه شکل ساده فعل می‌آید: do."
          }}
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
          { q: "Look! She ___ running.", opts: ["am", "is", "are", "be"], ans: 1, explain: {
            uz: "'She' bilan hozirgi davomli zamonda 'is' ishlatiladi: She is running.", en: "Use 'is' with 'she' in Present Continuous: She is running.",
            kk: "'She' есімдігімен 'is' қолданылады: She is running.", tg: "Бо 'she' дар замони ҳозираи давомдор 'is' меояд: She is running.", prs: "با 'she' در حال استمراری از 'is' استفاده می‌شود: She is running."
          }},
          { q: "We are ___ a new website now.", opts: ["build", "builds", "building", "built"], ans: 2, explain: {
            uz: "Present Continuous tuzilmasi: am/is/are + V-ing (building).", en: "Present Continuous uses 'am/is/are + verb-ing': building.",
            kk: "Present Continuous құрылымы: am/is/are + V-ing (building).", tg: "Сохтори Present Continuous: am/is/are + феъл-ing (building).", prs: "ساختار حال استمراری به‌صورت 'am/is/are + verb-ing' است: building."
          }},
          { q: "What ___ you doing?", opts: ["is", "am", "are", "do"], ans: 2, explain: {
            uz: "'You' bilan hozirgi davomli zamonda 'are' ishlatiladi: What are you doing?", en: "Use 'are' with 'you' in Present Continuous: What are you doing?",
            kk: "'You' есімдігімен 'are' қолданылады: What are you doing?", tg: "Бо 'you' 'are' истифода мешавад: What are you doing?", prs: "با 'you' از 'are' استفاده می‌شود: What are you doing?"
          }},
          { q: "He ___ sleeping at the moment.", opts: ["isn't", "aren't", "doesn't", "don't"], ans: 0, explain: {
            uz: "'He' bilan 'is not' (isn't) + V-ing ishlatiladi.", en: "With 'he', use 'isn't' + verb-ing in negative Present Continuous.",
            kk: "'He' есімдігімен 'isn't' + V-ing қолданылады.", tg: "Бо 'he' шакли манфии Present Continuous 'isn't' + V-ing аст.", prs: "با 'he' در حال استمراری منفی از 'isn't' + verb-ing استفاده می‌شود."
          }}
        ]
      }
    ],
    B1: [
      {
        id: "B1-1",
        num: 1,
        titleUz: "Present Perfect (For & Since)",
        titleEn: "Present Perfect (For & Since)",
        expUz: "O'tmishda boshlanib hozirgacha davom etayotgan ishlar uchun 'have/has + V3' ishlatiladi. 'For' — davomiylik, 'since' — boshlanish nuqtasi uchun.",
        expEn: "Use 'have/has + past participle' for actions continuing to the present. Use 'for' with durations and 'since' with starting points.",
        examples: [
          { en: "I have lived in Tashkent since 2021.", uz: "Men 2021-yildan beri Toshkentda yashayman." },
          { en: "She has studied English for three years.", uz: "U uch yildan beri ingliz tilini o'rganmoqda." },
          { en: "Have you ever visited Samarkand?", uz: "Siz hech Samarqandga borganmisiz?" }
        ],
        quiz: [
          // [MT - needs native review for kk, tg, prs]
          { q: "I have known him ___ five years.", opts: ["since", "for", "from", "during"], ans: 1, explain: {
            uz: "'Five years' davomiylikni bildiradi, shuning uchun 'for' ishlatiladi.", en: "'Five years' is a duration, so use 'for'.",
            kk: "'Five years' ұзақтықты білдіреді, сондықтан 'for' қолданылады.", tg: "'Five years' давомнокӣ аст, бинобар ин 'for' меояд.", prs: "'Five years' مدت زمان را نشان می‌دهد، پس از 'for' استفاده می‌شود."
          }},
          { q: "She has worked here ___ January.", opts: ["for", "since", "in", "at"], ans: 1, explain: {
            uz: "'January' aniq boshlanish vaqti, shuning uchun 'since' qo'yiladi.", en: "'January' is a specific starting point, so use 'since'.",
            kk: "'January' нақты басталу уақыты, сондықтан 'since' қолданылады.", tg: "'January' нуқтаи оғоз аст, пас 'since' истифода мешавад.", prs: "'January' نقطه شروع مشخص است، پس از 'since' استفاده می‌شود."
          }},
          { q: "They ___ already finished the task.", opts: ["has", "have", "are", "did"], ans: 1, explain: {
            uz: "Ko'plik 'They' bilan Present Perfectda 'have' ishlatiladi.", en: "With plural 'they', use 'have' in Present Perfect.",
            kk: "'They' көпше есімдігімен 'have' қолданылады.", tg: "Бо 'they' дар Present Perfect 'have' меояд.", prs: "با 'they' در حال کامل از 'have' استفاده می‌شود."
          }},
          { q: "Have you ___ this book?", opts: ["read", "reading", "reads", "to read"], ans: 0, explain: {
            uz: "'Have + V3' tuzilmasida 'read' ning V3 shakli ham 'read' (talaffuzi 'red').", en: "Present Perfect uses 'have + past participle': read.",
            kk: "'Have + V3' құрылымында 'read' етістігінің 3-ші түрі — 'read'.", tg: "Дар 'have + V3' шакли сеюми 'read' — 'read' аст.", prs: "در ساختار حال کامل از شکل سوم فعل 'read' استفاده می‌شود."
          }}
        ]
      },
      {
        id: "B1-2",
        num: 2,
        titleUz: "First Conditional (Shartli Gaplar)",
        titleEn: "First Conditional",
        expUz: "Kelajakda ro'y berishi mumkin bo'lgan real shartlar uchun: If + Present Simple, will + V1.",
        expEn: "For real future possibilities, use: If + Present Simple, will + base verb.",
        examples: [
          { en: "If it rains tomorrow, we will stay home.", uz: "Ertaga yomg'ir yog'sa, uyda qolamiz." },
          { en: "If you practice daily, you will improve.", uz: "Har kuni mashq qilsangiz, rivojlanasiz." },
          { en: "She will call us if she arrives early.", uz: "U ertaroq kelsa, bizga qo'ng'iroq qiladi." }
        ],
        quiz: [
          { q: "If I see him, I ___ him the news.", opts: ["tell", "told", "will tell", "would tell"], ans: 2, explain: {
            uz: "First Conditionalning natija qismida 'will + V1' ishlatiladi.", en: "The result clause of a First Conditional uses 'will + base verb'.",
            kk: "First Conditional нәтиже бөлімінде 'will + етістік' қолданылады.", tg: "Дар қисми натиҷаи First Conditional 'will + феъл' меояд.", prs: "در بخش نتیجه شرطی نوع اول از 'will + فعل' استفاده می‌شود."
          }},
          { q: "If she ___ hard, she will pass.", opts: ["study", "studies", "will study", "studied"], ans: 1, explain: {
            uz: "'If' qismida kelajak ma'nosi uchun ham Present Simple (studies) ishlatiladi.", en: "In the 'if' clause, use Present Simple (studies), not 'will'.",
            kk: "'If' бөлімінде келер шақ мағынасы үшін Present Simple (studies) қолданылады.", tg: "Дар қисми 'if' Present Simple (studies) истифода мешавад.", prs: "در بخش 'if' از حال ساده (studies) استفاده می‌شود، نه 'will'."
          }},
          { q: "We will miss the bus if we ___ hurry.", opts: ["don't", "doesn't", "won't", "didn't"], ans: 0, explain: {
            uz: "'We' bilan 'if' qismida Present Simple inkori 'don't' bo'ladi.", en: "Use Present Simple negative 'don't' with 'we' in the 'if' clause.",
            kk: "'If' бөлімінде 'we' үшін Present Simple болымсыз түрі 'don't' болады.", tg: "Бо 'we' дар қисми 'if' шакли манфии 'don't' меояд.", prs: "با 'we' در بخش 'if' منفی حال ساده به‌صورت 'don't' می‌آید."
          }},
          { q: "What will you do if it ___?", opts: ["rain", "rains", "rained", "will rain"], ans: 1, explain: {
            uz: "'It' bilan Present Simpleda fe'lga '-s' qo'shiladi: rains.", en: "With 'it' in the 'if' clause, use Present Simple: rains.",
            kk: "'It' есімдігімен Present Simple-де '-s' жалғанады: rains.", tg: "Бо 'it' дар Present Simple '-s' илова мешавад: rains.", prs: "با 'it' در حال ساده '-s' اضافه می‌شود: rains."
          }}
        ]
      },
      {
        id: "B1-3",
        num: 3,
        titleUz: "Majhul Nisbat (Passive Voice)",
        titleEn: "Passive Voice",
        expUz: "Ish-harakatni kim bajargani emas, natija muhim bo'lganda 'be + V3' (is made, was built) ishlatiladi.",
        expEn: "Use 'be + past participle' (is made, was built) when the focus is on the action rather than who did it.",
        examples: [
          { en: "English is spoken around the world.", uz: "Ingliz tili butun dunyoda gapiriladi." },
          { en: "This app was built by students.", uz: "Bu ilova talabalar tomonidan yaratilgan." },
          { en: "The emails are sent every morning.", uz: "Xatlar har tong yuboriladi." }
        ],
        quiz: [
          { q: "This house ___ in 1995.", opts: ["built", "was built", "is building", "has build"], ans: 1, explain: {
            uz: "O'tgan zamon majhul nisbati: was/were + V3 (was built).", en: "Past Simple Passive uses 'was/were + past participle': was built.",
            kk: "Өткен шақ ырықсыз етісі: was/were + V3 (was built).", tg: "Тарзи мафъули гузашта: was/were + V3 (was built).", prs: "مجهول گذشته ساده به‌صورت 'was/were + اسم مفعول' است: was built."
          }},
          { q: "Coffee ___ in Brazil.", opts: ["grows", "is grown", "are grown", "grew"], ans: 1, explain: {
            uz: "'Coffee' birlik ot, hozirgi majhul nisbat: is grown.", en: "'Coffee' is singular, so Present Passive is 'is grown'.",
            kk: "'Coffee' жекеше зат есім, осы шақ ырықсыз етіс: is grown.", tg: "'Coffee' танҳо аст, пас тарзи мафъул 'is grown' мешавад.", prs: "'Coffee' مفرد است، پس مجهول حال آن 'is grown' می‌شود."
          }},
          { q: "The letters ___ delivered yesterday.", opts: ["was", "were", "are", "is"], ans: 1, explain: {
            uz: "'The letters' ko'plik va 'yesterday' o'tgan zamon -> were.", en: "'The letters' is plural and 'yesterday' is past, so use 'were'.",
            kk: "'The letters' көпше және 'yesterday' өткен шақ -> were.", tg: "'The letters' ҷамъ ва 'yesterday' гузашта аст -> were.", prs: "'The letters' جمع و 'yesterday' گذشته است -> were."
          }},
          { q: "The window was ___ by the wind.", opts: ["break", "broke", "broken", "breaking"], ans: 2, explain: {
            uz: "Majhul nisbatda har doim V3 (broken) ishlatiladi.", en: "Passive voice always requires the past participle (V3): broken.",
            kk: "Ырықсыз етісте әрқашан V3 (broken) қолданылады.", tg: "Дар тарзи мафъул ҳамеша V3 (broken) истифода мешавад.", prs: "در ساختار مجهول همیشه از شکل سوم فعل (broken) استفاده می‌شود."
          }}
        ]
      },
      {
        id: "B1-4",
        num: 4,
        titleUz: "O'zlashtirma Gap (Reported Speech)",
        titleEn: "Reported Speech",
        expUz: "Birovning gapini aytib berganda zamon bir pog'ona orqaga suriladi: is -> was, can -> could, will -> would.",
        expEn: "When reporting someone's words after a past verb (said/told), shift tenses back: is -> was, can -> could, will -> would.",
        examples: [
          { en: "She said that she was tired.", uz: "U charchaganini aytdi." },
          { en: "He told me he would help.", uz: "U menga yordam berishini aytdi." },
          { en: "They asked where I lived.", uz: "Ular qayerda yashashimni so'rashdi." }
        ],
        quiz: [
          { q: "She said she ___ busy.", opts: ["is", "was", "will be", "be"], ans: 1, explain: {
            uz: "'Said' o'tgan zamonda bo'lgani uchun 'is' -> 'was' ga o'tadi.", en: "Because 'said' is past, 'is' shifts back to 'was'.",
            kk: "'Said' өткен шақта болғандықтан 'is' -> 'was'-қа ауысады.", tg: "Чун 'said' гузашта аст, 'is' ба 'was' мегузарад.", prs: "چون 'said' گذشته است، 'is' به 'was' تبدیل می‌شود."
          }},
          { q: "He told me he ___ speak French.", opts: ["can", "could", "will", "may"], ans: 1, explain: {
            uz: "O'zlashtirma gapda 'can' -> 'could' ga o'zgaradi.", en: "In Reported Speech, 'can' backshifts to 'could'.",
            kk: "Төлеу сөзде 'can' -> 'could' болып өзгереді.", tg: "Дар нутқи маъқул 'can' ба 'could' иваз мешавад.", prs: "در نقل‌قول غیرمستقیم 'can' به 'could' تغییر می‌کند."
          }},
          { q: "They said they ___ arrive soon.", opts: ["will", "would", "are", "can"], ans: 1, explain: {
            uz: "O'zlashtirma gapda 'will' -> 'would' ga o'tadi.", en: "In Reported Speech, 'will' backshifts to 'would'.",
            kk: "Төлеу сөзде 'will' -> 'would' болып ауысады.", tg: "Дар нутқи маъқул 'will' ба 'would' мегузарад.", prs: "در نقل‌قول غیرمستقیم 'will' به 'would' تبدیل می‌شود."
          }},
          { q: "She ___ me that she liked the course.", opts: ["said", "told", "spoke", "talked"], ans: 1, explain: {
            uz: "Kimgadir ('me') aytganda 'told' ishlatiladi ('said' dan keyin 'to me' keladi).", en: "Use 'told' before an object pronoun like 'me' ('said' requires 'to me').",
            kk: "Біреуге ('me') айтқанда 'told' қолданылады.", tg: "Пеш аз ҷонишини мафъулӣ ('me') 'told' истифода мешавад.", prs: "وقتی مفعول ('me') بلافاصله می‌آید از 'told' استفاده می‌شود."
          }}
        ]
      },
      {
        id: "B1-5",
        num: 5,
        titleUz: "Gerund va Infinitive (-ing / to V)",
        titleEn: "Gerunds & Infinitives",
        expUz: "'Enjoy, finish, mind' dan keyin V-ing (gerund), 'want, decide, hope' dan keyin esa 'to + V1' (infinitive) keladi.",
        expEn: "Verbs like 'enjoy, finish, mind' take -ing (gerund), while 'want, decide, hope' take 'to + base verb' (infinitive).",
        examples: [
          { en: "I enjoy learning new words.", uz: "Yangi so'zlar o'rganishdan zavqlanaman." },
          { en: "She decided to study abroad.", uz: "U chet elda o'qishga qaror qildi." },
          { en: "Would you mind opening the window?", uz: "Derazani ochishga qarshi emasmisiz?" }
        ],
        quiz: [
          { q: "I enjoy ___ to music.", opts: ["listen", "to listen", "listening", "listened"], ans: 2, explain: {
            uz: "'Enjoy' fe'lidan keyin har doim V-ing (listening) keladi.", en: "'Enjoy' is always followed by a gerund (-ing): listening.",
            kk: "'Enjoy' етістігінен кейін әрқашан -ing келеді: listening.", tg: "Пас аз 'enjoy' ҳамеша -ing меояд: listening.", prs: "بعد از 'enjoy' همیشه اسم مصدر (-ing) می‌آید: listening."
          }},
          { q: "We decided ___ a new project.", opts: ["start", "to start", "starting", "started"], ans: 1, explain: {
            uz: "'Decide' fe'lidan keyin 'to + V1' ishlatiladi: to start.", en: "'Decide' is followed by 'to + base verb': to start.",
            kk: "'Decide' етістігінен кейін 'to + етістік' келеді: to start.", tg: "Пас аз 'decide' 'to + феъл' меояд: to start.", prs: "بعد از 'decide' از 'to + فعل' استفاده می‌شود: to start."
          }},
          { q: "She finished ___ the report.", opts: ["write", "to write", "writing", "wrote"], ans: 2, explain: {
            uz: "'Finish' fe'lidan keyin gerund (V-ing) keladi: writing.", en: "'Finish' takes a gerund (-ing): writing.",
            kk: "'Finish' етістігінен кейін -ing келеді: writing.", tg: "Пас аз 'finish' герундий (-ing) меояд: writing.", prs: "بعد از 'finish' فعل با '-ing' می‌آید: writing."
          }},
          { q: "He wants ___ an engineer.", opts: ["become", "to become", "becoming", "became"], ans: 1, explain: {
            uz: "'Want' fe'lidan keyin 'to + V1' keladi: to become.", en: "'Want' is followed by 'to + base verb': to become.",
            kk: "'Want' етістігінен кейін 'to + етістік' келеді: to become.", tg: "Пас аз 'want' 'to + феъл' меояд: to become.", prs: "بعد از 'want' از 'to + فعل' استفاده می‌شود: to become."
          }}
        ]
      }
    ],
    B2: [
      {
        id: "B2-1",
        num: 1,
        titleUz: "Second Conditional (Xayoliy Shart)",
        titleEn: "Second Conditional",
        expUz: "Hozirgi yoki kelajakdagi xayoliy, kam ehtimolli vaziyatlar uchun: If + Past Simple, would + V1.",
        expEn: "For unreal or imaginary present/future situations, use: If + Past Simple, would + base verb.",
        examples: [
          { en: "If I had more time, I would learn Japanese.", uz: "Ko'proq vaqtim bo'lganida, yapon tilini o'rganardim." },
          { en: "If she were here, she would help us.", uz: "U shu yerda bo'lganida, bizga yordam berardi." },
          { en: "What would you do if you won a prize?", uz: "Sovrin yutib olsangiz nima qilardingiz?" }
        ],
        quiz: [
          { q: "If I ___ rich, I would travel the world.", opts: ["am", "was", "were", "will be"], ans: 2, explain: {
            uz: "Second Conditionalda 'I/he/she' bilan rasmiy shaklda 'were' ishlatiladi.", en: "In Second Conditional, formal grammar uses 'were' for all subjects.",
            kk: "Second Conditional-да барлық жақтармен 'were' қолданылады.", tg: "Дар Second Conditional бо ҳама шахсон 'were' истифода мешавад.", prs: "در شرطی نوع دوم برای همه فاعل‌ها از 'were' استفاده می‌شود."
          }},
          { q: "She ___ buy a car if she had enough money.", opts: ["will", "would", "can", "did"], ans: 1, explain: {
            uz: "Second Conditional natija qismida 'would + V1' ishlatiladi.", en: "Use 'would + base verb' in the result clause of Second Conditional.",
            kk: "Second Conditional нәтиже бөлімінде 'would' қолданылады.", tg: "Дар қисми натиҷаи Second Conditional 'would' меояд.", prs: "در بخش نتیجه شرطی نوع دوم از 'would' استفاده می‌شود."
          }},
          { q: "If they ___ closer, we would meet often.", opts: ["live", "lived", "will live", "have lived"], ans: 1, explain: {
            uz: "'If' qismida Past Simple (lived) ishlatiladi.", en: "Use Past Simple (lived) in the 'if' clause of Second Conditional.",
            kk: "'If' бөлімінде Past Simple (lived) қолданылады.", tg: "Дар қисми 'if' Past Simple (lived) истифода мешавад.", prs: "در بخش 'if' از گذشته ساده (lived) استفاده می‌شود."
          }},
          { q: "I wouldn't do that if I ___ you.", opts: ["am", "was", "were", "be"], ans: 2, explain: {
            uz: "Maslahat berish iborasi: 'If I were you'.", en: "The fixed advice expression is 'If I were you'.",
            kk: "Кеңес беру тіркесі: 'If I were you'.", tg: "Ибораи устувор: 'If I were you'.", prs: "عبارت ثابت برای نصیحت 'If I were you' است."
          }}
        ]
      },
      {
        id: "B2-2",
        num: 2,
        titleUz: "Future Perfect & Continuous",
        titleEn: "Future Perfect & Continuous",
        expUz: "'By + kelajak vaqt' bilan tugallangan ish uchun 'will have + V3', ayni o'sha paytda davom etayotgan ish uchun 'will be + V-ing' ishlatiladi.",
        expEn: "Use 'will have + V3' for actions completed before a future time ('by next year'), and 'will be + -ing' for actions in progress then.",
        examples: [
          { en: "By next year, she will have graduated.", uz: "Kelasi yilgacha u o'qishni bitirgan bo'ladi." },
          { en: "This time tomorrow, I will be flying to London.", uz: "Ertaga shu paytda Londonga uchayotgan bo'laman." },
          { en: "We will have finished the project by Friday.", uz: "Jumagacha loyihani tugatgan bo'lamiz." }
        ],
        quiz: [
          { q: "By 2030, they ___ a new bridge.", opts: ["will build", "will have built", "build", "are building"], ans: 1, explain: {
            uz: "'By 2030' kelajakdagi tugallanish nuqtasini bildiradi -> Future Perfect (will have built).", en: "'By 2030' signals completion before a future time -> Future Perfect: will have built.",
            kk: "'By 2030' болашақтағы аяқталуды білдіреді -> will have built.", tg: "'By 2030' анҷомро то вақти оянда нишон медиҳад -> will have built.", prs: "'By 2030' تکمیل کار تا آینده را نشان می‌دهد -> will have built."
          }},
          { q: "At 8 PM tonight, I ___ studying.", opts: ["will be", "will have", "am", "was"], ans: 0, explain: {
            uz: "Kelajakdagi aniq paytda davom etayotgan jarayon: will be + V-ing.", en: "For an action in progress at a future time, use 'will be + -ing'.",
            kk: "Болашақтағы нақты сәтте жалғасып жатқан іс: will be + V-ing.", tg: "Амали давомдор дар вақти оянда: will be + V-ing.", prs: "برای کار در حال انجام در زمان معین آینده از 'will be + -ing' استفاده می‌شود."
          }},
          { q: "She will have ___ the report by noon.", opts: ["write", "wrote", "written", "writing"], ans: 2, explain: {
            uz: "'Will have' dan keyin V3 (written) keladi.", en: "Future Perfect uses 'will have + past participle (V3)': written.",
            kk: "'Will have'-тен кейін V3 (written) келеді.", tg: "Пас аз 'will have' шакли V3 (written) меояд.", prs: "بعد از 'will have' شکل سوم فعل (written) می‌آید."
          }},
          { q: "Don't call at 9; we ___ dinner then.", opts: ["will be having", "will have had", "had", "have"], ans: 0, explain: {
            uz: "Soat 9 da ovqatlanayotgan bo'lamiz (jarayon) -> will be having.", en: "An action happening at 9 PM -> Future Continuous: will be having.",
            kk: "Сағат 9-да жалғасып жататын процесс -> will be having.", tg: "Дар соати 9 амал идома дорад -> will be having.", prs: "در ساعت ۹ عمل در حال انجام است -> will be having."
          }}
        ]
      },
      {
        id: "B2-3",
        num: 3,
        titleUz: "Inversiya (Not only / Never)",
        titleEn: "Inversion (Not only / Never)",
        expUz: "Gap 'Not only, Never, Rarely, Seldom' kabi so'zlar bilan boshlanganda yordamchi fe'l egadan oldinga chiqadi.",
        expEn: "When a sentence starts with negative/restrictive adverbs (Not only, Never, Rarely), invert the auxiliary verb and subject.",
        examples: [
          { en: "Not only does she speak English, but she also codes.", uz: "U nafaqat inglizcha gapiradi, balki kod ham yozadi." },
          { en: "Never have I seen such a clean design.", uz: "Hech qachon bunday toza dizayn ko'rmaganman." },
          { en: "Rarely do we get such an opportunity.", uz: "Kamdan-kam hollarda bunday imkoniyat bo'ladi." }
        ],
        quiz: [
          { q: "Never ___ I heard such a story.", opts: ["have", "had", "did", "was"], ans: 0, explain: {
            uz: "Hayotiy tajriba haqida 'Never have I + V3' inversiyasi ishlatiladi.", en: "Use Present Perfect inversion for life experience: Never have I heard.",
            kk: "Өмірлік тәжірибе үшін инверсия: Never have I heard.", tg: "Барои таҷрибаи зиндагӣ инверсия: Never have I heard.", prs: "برای تجربه زندگی از وارونگی حال کامل استفاده می‌شود: Never have I heard."
          }},
          { q: "Not only ___ he sing, but he also plays piano.", opts: ["do", "does", "is", "did"], ans: 1, explain: {
            uz: "'He' va Present Simple uchun inversiyada 'does' oldinga chiqadi.", en: "In Present Simple inversion with 'he', place 'does' before the subject.",
            kk: "'He' және Present Simple инверсиясында 'does' алдыға шығады.", tg: "Дар инверсия бо 'he' дар Present Simple 'does' пеш меояд.", prs: "در وارونگی حال ساده با 'he' فعل کمکی 'does' پیش از فاعل می‌آید."
          }},
          { q: "Rarely ___ they visit the museum.", opts: ["do", "does", "are", "have"], ans: 0, explain: {
            uz: "'They' va asosiy fe'l ('visit') bilan inversiyada 'do' ishlatiladi.", en: "With 'they' and base verb 'visit', use 'do' for inversion.",
            kk: "'They' және 'visit' етістігімен инверсияда 'do' қолданылады.", tg: "Бо 'they' ва феъли 'visit' дар инверсия 'do' меояд.", prs: "با 'they' و فعل 'visit' در وارونگی از 'do' استفاده می‌شود."
          }},
          { q: "Seldom ___ we seen such talent.", opts: ["do", "are", "have", "did"], ans: 2, explain: {
            uz: "'Seen' (V3) bo'lgani uchun yordamchi fe'l 'have' bo'ladi.", en: "Because the main verb is past participle 'seen', use 'have'.",
            kk: "'Seen' (V3) болғандықтан көмекші етістік 'have' болады.", tg: "Азбаски 'seen' (V3) аст, феъли ёрирасон 'have' мешавад.", prs: "چون فعل اصلی 'seen' (شکل سوم) است، فعل کمکی 'have' می‌آید."
          }}
        ]
      },
      {
        id: "B2-4",
        num: 4,
        titleUz: "Wish va If Only",
        titleEn: "Wish & If Only",
        expUz: "Hozirgi holatdan afsuslanish/istak uchun 'wish + Past Simple', o'tgan ishdan afsuslanish uchun 'wish + Past Perfect (had + V3)' ishlatiladi.",
        expEn: "Use 'wish + Past Simple' for wishes about the present, and 'wish + Past Perfect (had + V3)' for regrets about the past.",
        examples: [
          { en: "I wish I spoke five languages.", uz: "Qaniydi beshta tilda gapira olsam." },
          { en: "If only I had studied harder last year.", uz: "Qaniydi o'tgan yili qattiqroq o'qigan bo'lsam." },
          { en: "She wishes she had more free time.", uz: "U ko'proq bo'sh vaqti bo'lishini xohlaydi." }
        ],
        quiz: [
          { q: "I wish I ___ play the guitar.", opts: ["can", "could", "will", "may"], ans: 1, explain: {
            uz: "Hozirgi qobiliyat haqida istakda 'can' -> 'could' ga o'tadi.", en: "For a present wish about ability, 'can' shifts to 'could'.",
            kk: "Қазіргі қабілет туралы тілекте 'can' -> 'could' болады.", tg: "Барои орзуи қобилияти ҳозира 'can' ба 'could' мегузарад.", prs: "برای آرزوی توانایی در حال، 'can' به 'could' تبدیل می‌شود."
          }},
          { q: "If only we ___ earlier yesterday!", opts: ["leave", "left", "had left", "would leave"], ans: 2, explain: {
            uz: "O'tgan zamondagi ('yesterday') afsus uchun Past Perfect (had left) ishlatiladi.", en: "For a regret about the past ('yesterday'), use Past Perfect: had left.",
            kk: "Өткен шақтағы ('yesterday') өкініш үшін Past Perfect (had left) қолданылады.", tg: "Барои пушаймонӣ дар гузашта ('yesterday') Past Perfect (had left) меояд.", prs: "برای حسرت درباره گذشته ('yesterday') از ماضی بعید (had left) استفاده می‌شود."
          }},
          { q: "He wishes he ___ more time now.", opts: ["has", "had", "have", "will have"], ans: 1, explain: {
            uz: "Hozirgi istak uchun 'wish + Past Simple (had)' ishlatiladi.", en: "For a wish about the present ('now'), use Past Simple: had.",
            kk: "Қазіргі тілек үшін 'wish + Past Simple (had)' қолданылады.", tg: "Барои орзуи ҳозира 'wish + Past Simple (had)' истифода мешавад.", prs: "برای آرزوی حال ('now') از گذشته ساده (had) استفاده می‌شود."
          }},
          { q: "I wish it ___ raining right now.", opts: ["isn't", "wasn't", "weren't", "won't be"], ans: 2, explain: {
            uz: "'I wish' dan keyin 'it' bilan 'weren't' rasmiy va to'g'ri shakl.", en: "After 'I wish', 'weren't' is the standard form for unreal present situations.",
            kk: "'I wish'-тен кейін 'it' үшін 'weren't' стандартты түр болып табылады.", tg: "Пас аз 'I wish' шакли стандартӣ 'weren't' аст.", prs: "بعد از 'I wish' شکل معیار برای وضعیت غیرواقعی 'weren't' است."
          }}
        ]
      },
      {
        id: "B2-5",
        num: 5,
        titleUz: "Bog'lovchi So'zlar (Despite / Although)",
        titleEn: "Contrast Linkers (Despite / Although)",
        expUz: "'Although / Even though' dan keyin to'liq gap (ega + kesim), 'Despite / In spite of' dan keyin esa ot yoki V-ing keladi.",
        expEn: "'Although / Even though' are followed by a full clause (subject + verb), whereas 'Despite / In spite of' are followed by a noun or -ing.",
        examples: [
          { en: "Although it was cold, we went for a walk.", uz: "Sovuq bo'lishiga qaramay, sayrga chiqdik." },
          { en: "Despite being tired, he kept working.", uz: "Charchaganiga qaramay, u ishlashda davom etdi." },
          { en: "In spite of the rain, the match continued.", uz: "Yomg'irga qaramay, o'yin davom etdi." }
        ],
        quiz: [
          { q: "___ the heavy traffic, we arrived on time.", opts: ["Although", "Even though", "Despite", "However"], ans: 2, explain: {
            uz: "'The heavy traffic' — otli birikma, shuning uchun 'Despite' ishlatiladi.", en: "'The heavy traffic' is a noun phrase, so use 'Despite'.",
            kk: "'The heavy traffic' — зат есімді тіркес, сондықтан 'Despite' қолданылады.", tg: "'The heavy traffic' ибораи исмӣ аст, пас 'Despite' меояд.", prs: "'The heavy traffic' گروه اسمی است، پس از 'Despite' استفاده می‌شود."
          }},
          { q: "___ she was nervous, she spoke clearly.", opts: ["Despite", "In spite of", "Although", "Because of"], ans: 2, explain: {
            uz: "'She was nervous' — to'liq gap, shuning uchun 'Although' ishlatiladi.", en: "'She was nervous' is a full clause, so use 'Although'.",
            kk: "'She was nervous' — толық сөйлем, сондықтан 'Although' қолданылады.", tg: "'She was nervous' ҷумлаи пурра аст, пас 'Although' меояд.", prs: "'She was nervous' جمله کامل است، پس از 'Although' استفاده می‌شود."
          }},
          { q: "In spite ___ the noise, he fell asleep.", opts: ["to", "of", "for", "at"], ans: 1, explain: {
            uz: "To'g'ri ibora har doim 'In spite of' bo'ladi ('Despite of' emas!).", en: "The correct preposition phrase is 'In spite of' (never 'Despite of').",
            kk: "Дұрыс тіркес — 'In spite of'.", tg: "Ибораи дуруст — 'In spite of' аст.", prs: "عبارت درست همیشه 'In spite of' است."
          }},
          { q: "Despite ___ hard, they didn't win.", opts: ["try", "to try", "trying", "tried"], ans: 2, explain: {
            uz: "'Despite' dan keyin fe'l gerund (-ing) shaklida keladi: trying.", en: "After 'Despite', a verb must be in the -ing form: trying.",
            kk: "'Despite'-тен кейін етістік -ing түрінде келеді: trying.", tg: "Пас аз 'Despite' феъл дар шакли -ing меояд: trying.", prs: "بعد از 'Despite' فعل باید به شکل '-ing' بیاید: trying."
          }}
        ]
      }
    ]
  };

  // Existing Apps (Preserved!)
  const existingTools = [
    {
      id: "flashcards",
      emoji: "🗣️",
      url: "flashcards.html",
      gradient: "linear-gradient(135deg, #4c1d95, #2563eb)",
      tags: ["100 Words", "Audio", "Quiz"]
    },
    {
      id: "phrasebook",
      emoji: "📖",
      url: "phrasebook.html",
      gradient: "linear-gradient(135deg, #701a75, #4f46e5)",
      tags: ["Search", "EN / UZ", "Audio"]
    },
    {
      id: "timer",
      emoji: "⏱️",
      url: "timer.html",
      gradient: "linear-gradient(135deg, #064e3b, #0284c7)",
      tags: ["25 / 5 min", "Focus"]
    },
    {
      id: "promo",
      emoji: "🎟️",
      url: "promo.html",
      gradient: "linear-gradient(135deg, #312e81, #0891b2)",
      tags: ["Generator", "Calculator"]
    },
    {
      id: "quiz",
      emoji: "📝",
      url: "quiz.html",
      gradient: "linear-gradient(135deg, #0f172a, #6366f1)",
      tags: ["10 Savol", "Flashcards", "Test"]
    },
    {
      id: "template",
      emoji: "✨",
      url: "template.html",
      gradient: "linear-gradient(135deg, #1e1b4b, #9333ea)",
      tags: ["Animations", "Portfolio"]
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

  let lang = window.I18N.normalizeLang(storageGet(LANG_KEY, "uz"));
  let state = loadState();
  let activeCourseTab = "A1";

  // Elements
  const langSelect = document.getElementById("langSelect");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const heroLevelTitle = document.getElementById("heroLevelTitle");
  const heroLevelSub = document.getElementById("heroLevelSub");
  const heroA1Stat = document.getElementById("heroA1Stat");
  const heroA2Stat = document.getElementById("heroA2Stat");
  const heroB1Stat = document.getElementById("heroB1Stat");
  const heroB2Stat = document.getElementById("heroB2Stat");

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
  const testFeedback = document.getElementById("testFeedback");
  const testFeedbackText = document.getElementById("testFeedbackText");
  const testNextBtn = document.getElementById("testNextBtn");
  const resultLevelBadge = document.getElementById("resultLevelBadge");
  const resultScoreLine = document.getElementById("resultScoreLine");
  const resultAdvice = document.getElementById("resultAdvice");
  const goRecommendedBtn = document.getElementById("goRecommendedBtn");

  // Course Elements
  const tabA1Btn = document.getElementById("tabA1Btn");
  const tabA2Btn = document.getElementById("tabA2Btn");
  const tabB1Btn = document.getElementById("tabB1Btn");
  const tabB2Btn = document.getElementById("tabB2Btn");
  const courseLessonsGrid = document.getElementById("courseLessonsGrid");

  // Results Elements
  const resTestLevel = document.getElementById("resTestLevel");
  const resTestScore = document.getElementById("resTestScore");
  const resA1Progress = document.getElementById("resA1Progress");
  const resA2Progress = document.getElementById("resA2Progress");
  const resB1Progress = document.getElementById("resB1Progress");
  const resB2Progress = document.getElementById("resB2Progress");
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
  const lmQuizFeedback = document.getElementById("lmQuizFeedback");
  const lmQuizFeedbackText = document.getElementById("lmQuizFeedbackText");
  const lmQuizNextBtn = document.getElementById("lmQuizNextBtn");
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
  let activeTestWrongQ = null;

  function startTest() {
    testIdx = 0;
    testScore = 0;
    activeTestWrongQ = null;
    testIntro.style.display = "none";
    testResultEl.style.display = "none";
    testActive.style.display = "block";
    renderTestQuestion();
  }

  function advanceTest() {
    activeTestWrongQ = null;
    testIdx++;
    if (testIdx < levelTestQuestions.length) {
      renderTestQuestion();
    } else {
      finishTest();
    }
  }

  function renderTestQuestion() {
    const q = levelTestQuestions[testIdx];
    activeTestWrongQ = null;
    if (testFeedback) testFeedback.style.display = "none";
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
      btn.addEventListener("click", () => handleTestAnswer(btn, i, q));
      testOptions.appendChild(btn);
    });
  }

  function handleTestAnswer(btn, chosen, q) {
    const all = testOptions.querySelectorAll(".quiz-opt");
    all.forEach((b, idx) => {
      b.disabled = true;
      if (idx === q.ans) b.classList.add("correct");
    });
    if (chosen === q.ans) {
      testScore++;
      setTimeout(advanceTest, 550);
    } else {
      btn.classList.add("wrong");
      activeTestWrongQ = q;
      if (testFeedback && testFeedbackText && q.explain) {
        testFeedbackText.textContent = q.explain[lang] || q.explain.en;
        testFeedback.style.display = "flex";
      } else {
        setTimeout(advanceTest, 550);
      }
    }
  }

  if (testNextBtn) {
    testNextBtn.addEventListener("click", advanceTest);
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
    const lvl = state.testResult && state.testResult.level;
    switchCourseTab(coursesData[lvl] ? lvl : "A1");
  });

  // Courses Render & Lesson Modal
  const courseTabs = { A1: tabA1Btn, A2: tabA2Btn, B1: tabB1Btn, B2: tabB2Btn };

  function switchCourseTab(course) {
    activeCourseTab = course;
    Object.entries(courseTabs).forEach(([key, btn]) => {
      if (btn) btn.classList.toggle("active", key === course);
    });
    renderCourseLessons();
  }

  Object.entries(courseTabs).forEach(([key, btn]) => {
    if (btn) btn.addEventListener("click", () => switchCourseTab(key));
  });

  function renderCourseLessons() {
    const dict = i18n[lang];
    const list = coursesData[activeCourseTab];
    courseLessonsGrid.innerHTML = "";

    list.forEach((lesson) => {
      const done = state.completedLessons[lesson.id];
      const title = (dict.courseTitles && dict.courseTitles[lesson.id]) || (lang === "uz" ? lesson.titleUz : lesson.titleEn);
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
  let activeLessonWrongQ = null;

  function openLessonModal(courseCode, lesson) {
    const dict = i18n[lang];
    currentModalLesson = { courseCode, lesson };
    lmLevelTag.textContent = `${courseCode} • ${dict.lessonNumFormat.replace("{n}", lesson.num)}`;
    lmTitle.textContent = (dict.courseTitles && dict.courseTitles[lesson.id]) || (lang === "uz" ? lesson.titleUz : lesson.titleEn);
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

  function advanceLessonQuiz() {
    if (!currentModalLesson) return;
    const total = currentModalLesson.lesson.quiz.length;
    activeLessonWrongQ = null;
    lmQuizIdx++;
    if (lmQuizIdx < total) renderLessonQuizQ();
    else finishLessonQuiz(total);
  }

  function renderLessonQuizQ() {
    const q = currentModalLesson.lesson.quiz[lmQuizIdx];
    const total = currentModalLesson.lesson.quiz.length;
    activeLessonWrongQ = null;
    if (lmQuizFeedback) lmQuizFeedback.style.display = "none";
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
        if (idx === q.ans) {
          lmQuizScore++;
          setTimeout(advanceLessonQuiz, 550);
        } else {
          btn.classList.add("wrong");
          activeLessonWrongQ = q;
          if (lmQuizFeedback && lmQuizFeedbackText && q.explain) {
            lmQuizFeedbackText.textContent = q.explain[lang] || q.explain.en;
            lmQuizFeedback.style.display = "flex";
          } else {
            setTimeout(advanceLessonQuiz, 550);
          }
        }
      });
      lmQuizOptions.appendChild(btn);
    });
  }

  if (lmQuizNextBtn) {
    lmQuizNextBtn.addEventListener("click", advanceLessonQuiz);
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
    lmResultMsg.textContent = i18n[lang].lmResultSaved;

    renderCourseLessons();
    renderSummaryAndResults();
  }

  lmDoneBtn.addEventListener("click", closeLessonModal);

  // Summary & Results
  function renderSummaryAndResults() {
    const dict = i18n[lang];
    const a1Done = coursesData.A1.filter((l) => state.completedLessons[l.id]).length;
    const a2Done = coursesData.A2.filter((l) => state.completedLessons[l.id]).length;
    const b1Done = coursesData.B1.filter((l) => state.completedLessons[l.id]).length;
    const b2Done = coursesData.B2.filter((l) => state.completedLessons[l.id]).length;

    heroA1Stat.textContent = `${a1Done} / 5`;
    heroA2Stat.textContent = `${a2Done} / 5`;
    if (heroB1Stat) heroB1Stat.textContent = `${b1Done} / 5`;
    if (heroB2Stat) heroB2Stat.textContent = `${b2Done} / 5`;
    resA1Progress.textContent = `${a1Done} / 5`;
    resA2Progress.textContent = `${a2Done} / 5`;
    if (resB1Progress) resB1Progress.textContent = `${b1Done} / 5`;
    if (resB2Progress) resB2Progress.textContent = `${b2Done} / 5`;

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
      const title = (dict.courseTitles && dict.courseTitles[id]) || (lang === "uz" ? item.titleUz : item.titleEn);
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
      const t = dict.tools[tool.id];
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

  // Pronunciation Practice (Web Speech API: speechSynthesis + SpeechRecognition)
  const pronunciationPhrases = [
    "Hello, how are you?",
    "I am learning English every day.",
    "Thank you very much.",
    "Nice to meet you.",
    "Where is the nearest station?",
    "I would like a cup of coffee.",
    "She speaks English very well.",
    "Practice makes perfect."
  ];

  const pronCounter = document.getElementById("pronCounter");
  const pronTargetText = document.getElementById("pronTargetText");
  const pronPrevBtn = document.getElementById("pronPrevBtn");
  const pronNextBtn = document.getElementById("pronNextBtn");
  const pronListenBtn = document.getElementById("pronListenBtn");
  const pronSpeakBtn = document.getElementById("pronSpeakBtn");
  const pronUnsupportedMsg = document.getElementById("pronUnsupportedMsg");
  const pronResultBox = document.getElementById("pronResultBox");
  const pronScoreValue = document.getElementById("pronScoreValue");
  const pronTranscriptText = document.getElementById("pronTranscriptText");
  const pronWordsDiff = document.getElementById("pronWordsDiff");
  const pronWrongSummary = document.getElementById("pronWrongSummary");

  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
  let pronIdx = 0;
  let pronListening = false;
  let pronRecognition = null;
  let lastPronResult = null;

  function normalizeWords(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[.,!?;:'"()\-—]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  function evaluatePronunciation(targetStr, spokenStr) {
    const rawTargetTokens = (targetStr || "").trim().split(/\s+/).filter(Boolean);
    const targetNorm = rawTargetTokens.map((w) => normalizeWords(w)[0] || "");
    const spokenNorm = normalizeWords(spokenStr);

    const m = targetNorm.length;
    const n = spokenNorm.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] =
          targetNorm[i - 1] === spokenNorm[j - 1]
            ? dp[i - 1][j - 1] + 1
            : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }

    const matched = Array(m).fill(false);
    let i = m;
    let j = n;
    while (i > 0 && j > 0) {
      if (targetNorm[i - 1] === spokenNorm[j - 1]) {
        matched[i - 1] = true;
        i--;
        j--;
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        i--;
      } else {
        j--;
      }
    }

    const items = rawTargetTokens.map((word, idx) => ({ word, ok: matched[idx] }));
    const correctCount = items.filter((it) => it.ok).length;
    const score = m > 0 ? Math.round((correctCount / m) * 100) : 0;
    const wrongWords = items.filter((it) => !it.ok).map((it) => it.word);
    return { score, correctCount, total: m, spokenStr, items, wrongWords };
  }

  function renderPronPhrase() {
    if (!pronTargetText) return;
    pronCounter.textContent = `${pronIdx + 1} / ${pronunciationPhrases.length}`;
    pronTargetText.textContent = pronunciationPhrases[pronIdx];
    lastPronResult = null;
    if (pronResultBox) pronResultBox.style.display = "none";
  }

  function renderPronResult() {
    if (!pronResultBox || !lastPronResult) return;
    const dict = i18n[lang];
    const { score, correctCount, total, spokenStr, items, wrongWords } = lastPronResult;

    pronResultBox.style.display = "grid";
    pronScoreValue.textContent = `${score}% (${correctCount} / ${total})`;
    pronTranscriptText.textContent = spokenStr || "—";

    pronWordsDiff.innerHTML = "";
    items.forEach((it) => {
      const chip = document.createElement("span");
      chip.className = `pron-word-chip ${it.ok ? "ok" : "wrong"}`;
      chip.textContent = it.word;
      pronWordsDiff.appendChild(chip);
    });

    if (wrongWords.length === 0) {
      pronWrongSummary.textContent = dict["pron.allCorrect"];
    } else {
      pronWrongSummary.textContent = `${dict["pron.wrongLabel"]} ${wrongWords.join(", ")}`;
    }
  }

  function updatePronSpeakButton() {
    if (!pronSpeakBtn) return;
    const dict = i18n[lang];
    pronSpeakBtn.classList.toggle("listening", pronListening);
    pronSpeakBtn.textContent = pronListening ? dict["pron.listeningBtn"] : dict["pron.speakBtn"];
  }

  if (pronPrevBtn && pronNextBtn) {
    pronPrevBtn.addEventListener("click", () => {
      pronIdx = (pronIdx - 1 + pronunciationPhrases.length) % pronunciationPhrases.length;
      renderPronPhrase();
    });
    pronNextBtn.addEventListener("click", () => {
      pronIdx = (pronIdx + 1) % pronunciationPhrases.length;
      renderPronPhrase();
    });
  }

  if (pronListenBtn) {
    pronListenBtn.addEventListener("click", () => {
      const phrase = pronunciationPhrases[pronIdx];
      if (!("speechSynthesis" in window) || !window.MashhuraSpeech) {
        showToast(i18n[lang]["pron.noSynth"]);
        return;
      }
      window.MashhuraSpeech.speakEnglish(phrase, null, () => {
        showToast(i18n[lang]["pron.noSynth"]);
      });
    });
  }

  if (pronSpeakBtn) {
    if (!SpeechRecognitionAPI) {
      if (pronUnsupportedMsg) pronUnsupportedMsg.style.display = "block";
      pronSpeakBtn.disabled = true;
    } else {
      pronSpeakBtn.addEventListener("click", () => {
        if (pronListening && pronRecognition) {
          pronRecognition.stop();
          return;
        }

        pronRecognition = new SpeechRecognitionAPI();
        pronRecognition.lang = "en-US";
        pronRecognition.interimResults = false;
        pronRecognition.maxAlternatives = 1;

        pronListening = true;
        updatePronSpeakButton();

        pronRecognition.onresult = (event) => {
          const transcript =
            event.results && event.results[0] && event.results[0][0]
              ? event.results[0][0].transcript
              : "";
          lastPronResult = evaluatePronunciation(pronunciationPhrases[pronIdx], transcript);
          renderPronResult();
        };

        pronRecognition.onerror = () => {
          showToast(i18n[lang]["pron.micError"]);
        };

        pronRecognition.onend = () => {
          pronListening = false;
          updatePronSpeakButton();
        };

        try {
          pronRecognition.start();
        } catch (_) {
          pronListening = false;
          updatePronSpeakButton();
          showToast(i18n[lang]["pron.micError"]);
        }
      });
    }
  }

  renderPronPhrase();

  // Language Switcher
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

    tabA1Btn.textContent = dict.tabA1;
    tabA2Btn.textContent = dict.tabA2;
    if (tabB1Btn) tabB1Btn.textContent = dict.tabB1;
    if (tabB2Btn) tabB2Btn.textContent = dict.tabB2;

    renderCourseLessons();
    renderTools();
    renderSummaryAndResults();
    renderTestResultBox();
    updatePronSpeakButton();
    renderPronResult();
    if (activeTestWrongQ && testFeedbackText && activeTestWrongQ.explain) {
      testFeedbackText.textContent = activeTestWrongQ.explain[lang] || activeTestWrongQ.explain.en;
    }
    if (activeLessonWrongQ && lmQuizFeedbackText && activeLessonWrongQ.explain) {
      lmQuizFeedbackText.textContent = activeLessonWrongQ.explain[lang] || activeLessonWrongQ.explain.en;
    }
  }

  if (langSelect) {
    langSelect.addEventListener("change", () => applyLanguage(langSelect.value));
  }

  // Initialize
  applyLanguage(lang);
})();
