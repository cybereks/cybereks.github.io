/* ВСЕ ТЕКСТЫ САЙТА ЗДЕСЬ.
   [Квадратные скобки] = место, которое нужно заполнить: на сайте оно подсвечено.
   ru / en / uz = три языка. Если строка одинаковая везде, можно писать просто "текст".
   Лишний проект или строку можно удалить; пустой раздел не показывается. */
const CONTENT = {
  name: { ru: "Камрон Эргашев", en: "Kamron Ergashev", uz: "Kamron Ergashev" },

  // Фото для куба на первом экране: положи файл рядом с index.html и впиши имя, например "photo.webp".
  // Лучше всего горизонтальное фото 4:3. Пока пусто, в кубе узор из SHA-256 твоего имени.
  photo: "photo.webp",

  lead: {
    ru: "AI-разработчик и студент информационной безопасности",
    en: "AI developer and information security student",
    uz: "AI dasturchi va axborot xavfsizligi talabasi",
  },

  // Короткие фразы: появляются по одной при прокрутке синего экрана
  about: [
    {
      ru: "Пробую разные направления: защиту сетей, безопасность веб-приложений, криптографию.",
      en: "I am exploring network defence, web application security and cryptography.",
      uz: "Turli yoʻnalishlarni sinab koʻryapman: tarmoq himoyasi, veb-ilovalar xavfsizligi, kriptografiya.",
    },
    {
      ru: "Хочу понять, где смогу принести больше пользы, поэтому учусь на практике, через проекты.",
      en: "I want to find where I can be most useful, so I learn by building projects.",
      uz: "Qayerda koʻproq foyda keltira olishimni bilish uchun loyihalar orqali amalda oʻrganyapman.",
    },
  ],

  // ИИ-инструменты: логотипы лежат в папке logos
  ai: {
    text: {
      ru: "Умею работать с ИИ-инструментами и использую их в разработке.",
      en: "I know how to work with AI tools and use them in development.",
      uz: "Sunʼiy intellekt vositalari bilan ishlay olaman va ulardan dasturlashda foydalanaman.",
    },
    tools: [
      { name: "Codex", logo: "logos/codex.svg" },
      { name: "Claude", logo: "logos/claude.svg" },
      { name: "DeepSeek", logo: "logos/deepseek.svg" },
      { name: "Antigravity", logo: "logos/antigravity.svg" },
    ],
  },

  // Что я сейчас учу: percent от 0 до 100
  learning: [
    { name: "Python", percent: 30 },
    {
      name: {
        ru: "Cisco, системное администрирование",
        en: "Cisco, system administration",
        uz: "Cisco, tizim administratorligi",
      },
      percent: 20,
    },
    { name: { ru: "Английский язык", en: "English", uz: "Ingliz tili" }, percent: 10 },
  ],

  projects: [
    {
      title: {
        ru: "STAND TRADE, интернет-магазин",
        en: "STAND TRADE, an online store",
        uz: "STAND TRADE, onlayn doʻkon",
      },
      problem: {
        ru: "Сделать интернет-магазин компьютерной техники с каталогом, ролями сотрудников и оформлением заказов.",
        en: "Build an online computer store with a catalogue, staff roles and order checkout.",
        uz: "Katalog, xodim rollari va buyurtma rasmiylashtiruvi bilan kompyuter texnikasi onlayn doʻkonini qilish.",
      },
      work: {
        ru: "Сайт на React и Vite, сервер на Node.js, база данных MySQL. Каталог товаров и категорий, корзина и оформление заказа, роли владельца, администратора, продавца и покупателя с разными правами.",
        en: "A React and Vite site, a Node.js server and a MySQL database. A catalogue of products and categories, a cart and checkout, and the roles of owner, administrator, seller and buyer with different rights.",
        uz: "React va Vite saytidan, Node.js serveridan va MySQL maʼlumotlar bazasidan iborat. Mahsulot va turkumlar katalogi, savat va buyurtma rasmiylashtiruvi, hamda turli huquqli ega, administrator, sotuvchi va xaridor rollari.",
      },
      result: {
        ru: "Скоро откроется на stand.uz. Я продолжаю его развивать.",
        en: "Opening soon at stand.uz. I keep developing it.",
        uz: "Tez orada stand.uz domenida ochiladi. Uni rivojlantirishda davom etyapman.",
      },
      link: "", // когда магазин заработает, вписать "https://stand.uz/"
    },
    {
      title: {
        ru: "Бот поддержки STAND TRADE",
        en: "STAND TRADE support bot",
        uz: "STAND TRADE qoʻllab-quvvatlash boti",
      },
      problem: {
        ru: "Дать покупателям задавать вопросы прямо в Telegram, а сотрудникам — быстро на них отвечать.",
        en: "Let customers ask questions right in Telegram and let staff answer them quickly.",
        uz: "Xaridorlarga savollarni toʻgʻridan-toʻgʻri Telegramda berish, xodimlarga esa ularga tez javob berish imkonini berish.",
      },
      work: {
        ru: "Telegram-бот на Node.js и grammY. Покупатель выбирает тему вопроса, и создаётся обращение с номером. Оператор отвечает, может передать обращение другому и видит историю переписки. Интерфейс на русском, узбекском и английском.",
        en: "A Telegram bot on Node.js and grammY. The customer picks a topic and a numbered ticket is created. An operator replies, can hand the ticket to someone else and sees the message history. The interface is in Russian, Uzbek and English.",
        uz: "Node.js va grammY asosidagi Telegram bot. Xaridor savol mavzusini tanlaydi va raqamli murojaat yaratiladi. Operator javob beradi, murojaatni boshqasiga uzatishi va yozishmalar tarixini koʻrishi mumkin. Interfeys rus, oʻzbek va ingliz tillarida.",
      },
      result: {
        ru: "Внутренний рабочий инструмент STAND TRADE. Связан с магазином, данные покупателей и заказов берутся из него.",
        en: "An internal tool for STAND TRADE. It connects to the store and reads customer and order data from it.",
        uz: "STAND TRADE uchun ichki ish vositasi. Doʻkon bilan bogʻlangan, xaridor va buyurtma maʼlumotlari undan olinadi.",
      },
      link: "",
    },
    {
      title: {
        ru: "BYTE, виртуальный котик для компьютера",
        en: "BYTE, a virtual desktop cat",
        uz: "BYTE, kompyuterdagi virtual mushukcha",
      },
      problem: {
        ru: "Сделать маленького виртуального спутника, который живёт на рабочем столе и реагирует на человека.",
        en: "Create a small virtual companion that lives on the desktop and reacts to people.",
        uz: "Ish stolida yashaydigan va insonga javob qaytaradigan kichik virtual hamroh yaratish.",
      },
      work: {
        ru: "Пиксельный котик в чёрном худи гуляет по экрану, радуется, когда его гладят, и обижается, если нажимать слишком часто. Он отдыхает в коробке, ест рыбу и засыпает, а разбудить его можно одной кнопкой. Версия для Windows написана на Python.",
        en: "A pixel-art cat in a black hoodie walks around the screen, enjoys being petted and sulks if clicked too often. It rests in its box, eats fish and falls asleep, and one button wakes it up. The Windows version is written in Python.",
        uz: "Qora hudili pixel-art mushukcha ekranda sayr qiladi, silansa quvonadi, koʻp bosilsa arazlaydi. U qutisida dam oladi, baliq yeydi va uxlaydi, bir tugma bilan uni uygʻotish mumkin. Windows versiyasi Python tilida yozilgan.",
      },
      result: {
        ru: "Готовы первые тестовые версии для Windows и Chrome. Сейчас развиваю движения, эмоции и возможности котика и собираю отзывы.",
        en: "The first test versions for Windows and Chrome are ready. I am now developing the cat's movements, emotions and abilities, and collecting feedback.",
        uz: "Windows va Chrome uchun dastlabki sinov versiyalari tayyor. Hozir mushukchaning harakatlari, hissiyotlari va imkoniyatlarini rivojlantiryapman hamda fikr-mulohazalar yigʻyapman.",
      },
      image: "byte.png",
      link: "", // появится, когда код BYTE будет на GitHub
    },
    {
      title: {
        ru: "Catmail, приглашения и письма с котиками",
        en: "Catmail, invitations and letters with cats",
        uz: "Catmail, mushukchali taklifnoma va xatlar",
      },
      problem: {
        ru: "Помочь красиво пригласить на свидание, признаться в любви или поздравить близкого человека.",
        en: "Help people invite someone on a date, say \"I love you\" or congratulate someone close in a beautiful way.",
        uz: "Uchrashuvga chiroyli taklif qilish, sevgi izhor etish yoki yaqin insonni tabriklashga yordam berish.",
      },
      work: {
        ru: "Веб-сервис с каталогом шаблонов: приглашение с ответом, признание, письмо с таймером до встречи. Можно изменить текст, котиков, детали и анимацию, а потом отправить письмо одной ссылкой.",
        en: "A web service with a template catalogue: an invitation with a reply, a love letter, a countdown to the next meeting. You can change the text, cats, details and animation, then send the letter as a single link.",
        uz: "Shablonlar katalogiga ega veb-xizmat: javobli taklifnoma, sevgi izhori, uchrashuvgacha taymerli xat. Matn, mushukchalar, detallar va animatsiyani oʻzgartirib, xatni bitta havola orqali yuborish mumkin.",
      },
      result: {
        ru: "Сайт работает, его можно открыть и попробовать.",
        en: "The site is live and open to try.",
        uz: "Sayt ishlayapti, uni ochib sinab koʻrish mumkin.",
      },
      image: "catmail.webp",
      screenshot: true,
      link: "https://catmail-letters.heroicmalt32.chatgpt.site/",
    },
    {
      title: {
        ru: "Блик, домашняя фотобудка",
        en: "Blik, a photo booth at home",
        uz: "Blik, uydagi fotobudka",
      },
      problem: {
        ru: "Сделать фотобудку, для которой нужны только браузер и камера.",
        en: "Make a photo booth that needs only a browser and a camera.",
        uz: "Faqat brauzer va kamera kerak boʻladigan fotobudka yaratish.",
      },
      work: {
        ru: "Пока играет музыка, сайт по таймеру делает восемь снимков и собирает их в две фотополоски. Есть цветной и чёрно-белый режимы, полоски можно скачать в PNG. Снимки остаются в браузере пользователя.",
        en: "While music plays, the site takes eight timed shots and arranges them into two photo strips. There are colour and black-and-white modes, and the strips download as PNG. The photos stay in the user's browser.",
        uz: "Musiqa yangrayotganda sayt taymer boʻyicha sakkizta surat oladi va ularni ikkita foto-tasmaga joylaydi. Rangli va oq-qora rejimlar bor, tasmalarni PNG formatida yuklab olish mumkin. Suratlar foydalanuvchi brauzerida qoladi.",
      },
      result: {
        ru: "Сайт работает, его можно попробовать даже без камеры.",
        en: "The site is live, and you can try it even without a camera.",
        uz: "Sayt ishlayapti, uni kamerasiz ham sinab koʻrish mumkin.",
      },
      image: "blik.webp",
      screenshot: true,
      link: "https://blik-photobooth.silvertoffee4.chatgpt.site/",
    },
  ],

  // Проекты, сделанные в университете: такой же формат, как в projects
  uniProjects: [
    {
      title: {
        ru: "Контроль сети: симуляция IDS и IPS",
        en: "Network control: an IDS and IPS simulation",
        uz: "Tarmoq nazorati: IDS va IPS simulyatsiyasi",
      },
      problem: {
        ru: "Наглядно показать, чем отличаются системы обнаружения (IDS) и предотвращения (IPS) вторжений.",
        en: "Show clearly how intrusion detection (IDS) and intrusion prevention (IPS) systems differ.",
        uz: "Hujumlarni aniqlash (IDS) va ularning oldini olish (IPS) tizimlari farqini koʻrgazmali tushuntirish.",
      },
      work: {
        ru: "Учебная веб-симуляция: посетитель выбирает режим IDS или IPS и запускает условную атаку. График показывает число запросов в секунду и порог обнаружения, специалист получает предупреждение, а события попадают в журнал. В режиме IPS подозрительный поток условно блокируется.",
        en: "An educational web simulation: the visitor picks IDS or IPS mode and starts a simulated attack. A chart shows requests per second and the detection threshold, the specialist gets an alert, and events go to a log. In IPS mode the suspicious traffic is blocked in the simulation.",
        uz: "Oʻquv veb-simulyatsiya: foydalanuvchi IDS yoki IPS rejimini tanlab, shartli hujumni boshlaydi. Grafik soniyadagi soʻrovlar soni va aniqlash chegarasini koʻrsatadi, mutaxassisga ogohlantirish keladi, hodisalar jurnalga yoziladi. IPS rejimida shubhali oqim shartli ravishda toʻsiladi.",
      },
      result: {
        ru: "Симуляция работает в браузере, интерфейс на узбекском языке. Настоящих атак она не выполняет.",
        en: "The simulation runs in the browser, with an interface in Uzbek. It performs no real attacks.",
        uz: "Simulyatsiya brauzerda ishlaydi, interfeysi oʻzbek tilida. Haqiqiy hujumlar amalga oshirilmaydi.",
      },
      image: "ids-ips.webp",
      screenshot: true,
      link: "https://ids-ips-tarmoq-nazorati.heroicmalt32.chatgpt.site/",
    },
    {
      title: {
        ru: "Тренажёр по фишингу",
        en: "Phishing trainer",
        uz: "Fishing boʻyicha trenajyor",
      },
      problem: {
        ru: "Научиться отличать сообщения мошенников от настоящих.",
        en: "Learn to tell scam messages from real ones.",
        uz: "Firibgarlar xabarini haqiqiysidan ajratishni oʻrganish.",
      },
      work: {
        ru: "Восемь сообщений: SMS, мессенджер и почта. Пять из них мошеннические. После ответа видно, на что надо было обратить внимание и что делать. Делал вместе с ИИ-помощником.",
        en: "Eight messages: SMS, messenger and email. Five of them are scams. After each answer you see what to look for and what to do. Made together with an AI assistant.",
        uz: "Sakkizta xabar: SMS, messenjer va pochta. Beshtasi firibgarlardan. Javobdan keyin nimaga eʼtibor berish va nima qilish kerakligi koʻrinadi. Sunʼiy intellekt yordamchisi bilan birga qilganman.",
      },
      result: {
        ru: "Работает в браузере на трёх языках. Компании в примерах вымышлены.",
        en: "Runs in the browser in three languages. The companies in the examples are made up.",
        uz: "Brauzerda uch tilda ishlaydi. Misollardagi kompaniyalar oʻylab topilgan.",
      },
      image: "phishing.webp?v=3",
      screenshot: true,
      link: "https://cybereks.github.io/phishing/",
    },
    {
      title: {
        ru: "Сеть этажа в Cisco Packet Tracer",
        en: "Floor network in Cisco Packet Tracer",
        uz: "Cisco Packet Tracerʼda qavat tarmogʻi",
      },
      problem: {
        ru: "Спроектировать сеть для этажа учебного корпуса, где компьютеры получают адреса автоматически.",
        en: "Design a network for one floor of a university building where computers get their addresses automatically.",
        uz: "Oʻquv binosining bir qavati uchun kompyuterlar manzilni avtomatik oladigan tarmoqni loyihalash.",
      },
      work: {
        ru: "Модель сети: роутер Cisco 2901, пять коммутаторов 2960, сервер и 42 компьютера. Центральный коммутатор соединяет роутер, сервер и четыре группы кабинетов. DHCP настроен на роутере, часть адресов зарезервирована для оборудования, у сервера постоянный адрес.",
        en: "A network model with a Cisco 2901 router, five 2960 switches, a server and 42 computers. The central switch connects the router, the server and four groups of rooms. DHCP runs on the router, some addresses are reserved for equipment, and the server has a fixed address.",
        uz: "Tarmoq modeli: Cisco 2901 routeri, beshta 2960 kommutatori, server va 42 ta kompyuter. Markaziy kommutator router, server va toʻrt guruh xonalarni bogʻlaydi. DHCP routerda sozlangan, manzillarning bir qismi qurilmalar uchun ajratilgan, serverning manzili doimiy.",
      },
      result: {
        ru: "В модели все 42 компьютера получили адреса по DHCP. Здесь показана упрощённая схема: номера кабинетов и адреса скрыты из соображений безопасности. Файл можно запросить у автора.",
        en: "In the model all 42 computers received addresses over DHCP. The diagram here is simplified: room numbers and addresses are left out for security. The file is available from the author on request.",
        uz: "Modelda barcha 42 ta kompyuter DHCP orqali manzil oldi. Bu yerda soddalashtirilgan sxema koʻrsatilgan: xona raqamlari va manzillar xavfsizlik uchun yashirilgan. Faylni muallifdan soʻrash mumkin.",
      },
      image: "network.svg",
      screenshot: true,
      link: "",
      // Кнопка «Запросить файл»: открывает письмо владельцу. Самого файла на сайте нет
      request: "ergasevkamran@gmail.com",
    },
    {
      title: {
        ru: "Шифры: Цезарь, AES и RSA",
        en: "Ciphers: Caesar, AES and RSA",
        uz: "Shifrlar: Sezar, AES va RSA",
      },
      problem: {
        ru: "Разобраться, как устроены три шифра и как их взламывают.",
        en: "Understand how three ciphers work and how they are broken.",
        uz: "Uchta shifr qanday ishlashi va qanday buzilishini tushunish.",
      },
      work: {
        ru: "Шифр Цезаря с диском и подбором ключа, шифрование AES-256 с паролем и RSA на маленьких числах, где виден каждый шаг. Делал вместе с ИИ-помощником.",
        en: "The Caesar cipher with a disc and key guessing, AES-256 encryption with a password, and RSA with small numbers where every step is visible. Made together with an AI assistant.",
        uz: "Disk va kalitni topish bilan Sezar shifri, parolli AES-256 shifrlash va har bir qadami koʻrinadigan kichik sonli RSA. Sunʼiy intellekt yordamchisi bilan birga qilganman.",
      },
      result: {
        ru: "Работает в браузере. Результат AES проверен через OpenSSL.",
        en: "Runs in the browser. The AES output was checked with OpenSSL.",
        uz: "Brauzerda ishlaydi. AES natijasi OpenSSL orqali tekshirilgan.",
      },
      image: "ciphers.webp?v=3",
      screenshot: true,
      link: "https://cybereks.github.io/ciphers/",
    },
    {
      title: {
        ru: "Проверка пароля",
        en: "Password check",
        uz: "Parolni tekshirish",
      },
      problem: {
        ru: "Показать, почему пароль вроде Qwerty2024! слабый.",
        en: "Show why a password like Qwerty2024! is weak.",
        uz: "Qwerty2024! kabi parol nega kuchsizligini koʻrsatish.",
      },
      work: {
        ru: "Программа ищет в пароле слова, даты и ряды клавиш и считает примерное время подбора. Ещё можно запустить перебор трёх учебных хешей SHA-256. Делал вместе с ИИ-помощником.",
        en: "The program looks for words, dates and keyboard rows in a password and estimates how long guessing takes. You can also run a search on three practice SHA-256 hashes. Made together with an AI assistant.",
        uz: "Dastur paroldan soʻzlar, sanalar va klaviatura qatorlarini qidiradi va taxminiy topish vaqtini hisoblaydi. Uchta oʻquv SHA-256 xeshini ham tanlab koʻrish mumkin. Sunʼiy intellekt yordamchisi bilan birga qilganman.",
      },
      result: {
        ru: "Код из 4 цифр на моём компьютере подобрался за 0,1 секунды, фраза из шести слов за 6 секунд не подобралась.",
        en: "On my computer a 4-digit code was guessed in 0.1 seconds; a six-word phrase was not guessed in 6 seconds.",
        uz: "Kompyuterimda 4 xonali kod 0,1 sekundda topildi, oltita soʻzli ibora 6 sekundda topilmadi.",
      },
      image: "passwords.webp?v=3",
      screenshot: true,
      link: "https://cybereks.github.io/passwords/",
    },
  ],

  // Учёба, курсы, олимпиады, награды: новые сверху
  education: [
    {
      when: { ru: "с 2026", en: "Since 2026", uz: "2026-yildan" },
      what: {
        ru: "Ташкентский архитектурно-строительный университет (TAQU), британская программа, направление «Информационная безопасность»",
        en: "Tashkent University of Architecture and Civil Engineering (TAQU), British programme, Information Security",
        uz: "Toshkent arxitektura-qurilish universiteti (TAQU), Britaniya dasturi, Axborot xavfsizligi yoʻnalishi",
      },
    },
  ],

  // Для грантовой комиссии: чему хочешь научиться и что это даст другим
  goals: [
    {
      ru: "Хочу стать сильным специалистом в своей профессии, информационной безопасности.",
      en: "I want to become a strong professional in my field, information security.",
      uz: "Oʻz kasbim, axborot xavfsizligi boʻyicha yetuk mutaxassis boʻlmoqchiman.",
    },
  ],

  // Всё, что здесь написано, после публикации увидит любой человек.
  contacts: [
    { label: "GitHub", text: "github.com/cybereks", link: "https://github.com/cybereks" },
    { label: { ru: "Почта", en: "Email", uz: "Pochta" }, text: "ergasevkamran@gmail.com", link: "mailto:ergasevkamran@gmail.com" },
    // Чтобы убрать телефон с сайта, удали следующую строку
    { label: { ru: "Телефон", en: "Phone", uz: "Telefon" }, text: "+998 94 567 35 95", link: "tel:+998945673595" },
  ],
};

/* Подписи интерфейса */
const UI = {
  ru: {
    page: "портфолио", ai: "Разработка с ИИ",
    byte: { label: "Погладить котика BYTE", hello: "Погладь меня!", pet: "Мур!", sulk: "Всё, я обиделся", eat: "Ням!", sleep: "Zzz", wake: "Я не спал!", code: "Пишу код" }, educationNav: "Учёба", skip: "Перейти к содержанию", contactMe: "Связаться со мной", close: "Закрыть", hash: "Узор SHA-256",
    about: "Обо мне", learning: "Что я учу", projects: "Проекты", uniProjects: "Проекты, сделанные в университете", education: "Учёба и достижения", goals: "Цели", contacts: "Контакты",
    footer: "Это портфолио сделано для себя. Такого шаблона больше нигде нет.",
    problem: "Задача", work: "Что сделано", result: "Результат", open: "Открыть проект", request: "Запросить файл",
    requestMail: "Здравствуйте, Камрон!\n\nПрошу прислать файл проекта.\n\nКто я:\nЗачем нужен файл:\n",
    sealLabel: "Текст, из которого построен узор",
    sealHint: "Такие узоры защищают дипломы и банкноты от подделки. Этот построен из хеша SHA-256: измените одну букву, и он станет другим.",
  },
  en: {
    page: "portfolio", ai: "Building with AI",
    byte: { label: "Pet BYTE the cat", hello: "Pet me!", pet: "Purr!", sulk: "Hmph, I'm upset", eat: "Yum!", sleep: "Zzz", wake: "I wasn't asleep!", code: "Coding" }, educationNav: "Education", skip: "Skip to content", contactMe: "Contact me", close: "Close", hash: "SHA-256 pattern",
    about: "About me", learning: "What I am learning", projects: "Projects", uniProjects: "University projects", education: "Education and achievements", goals: "Goals", contacts: "Contacts",
    footer: "I made this portfolio for myself. You will not find this template anywhere else.",
    problem: "Problem", work: "What I did", result: "Result", open: "Open project", request: "Request the file",
    requestMail: "Hello Kamron,\n\nPlease send me the project file.\n\nWho I am:\nWhy I need the file:\n",
    sealLabel: "Text that draws this pattern",
    sealHint: "Patterns like this protect diplomas and banknotes from forgery. This one is drawn from a SHA-256 hash: change one letter and it becomes a different pattern.",
  },
  uz: {
    page: "portfolio", ai: "AI bilan dasturlash",
    byte: { label: "BYTE mushukchani silash", hello: "Meni sila!", pet: "Mirr!", sulk: "Boʻldi, arazladim", eat: "Mazali!", sleep: "Zzz", wake: "Uxlamagandim!", code: "Kod yozyapman" }, educationNav: "Taʼlim", skip: "Asosiy qismga oʻtish", contactMe: "Men bilan bogʻlanish", close: "Yopish", hash: "SHA-256 naqshi",
    about: "Men haqimda", learning: "Nimalarni oʻrganyapman", projects: "Loyihalar", uniProjects: "Universitetda qilingan loyihalar", education: "Taʼlim va yutuqlar", goals: "Maqsadlar", contacts: "Aloqa",
    footer: "Bu portfolioni oʻzim uchun yaratganman. Bunday shablon boshqa hech qayerda yoʻq.",
    problem: "Muammo", work: "Nima qilindi", result: "Natija", open: "Loyihani ochish", request: "Faylni soʻrash",
    requestMail: "Assalomu alaykum, Kamron!\n\nLoyiha faylini yuborishingizni soʻrayman.\n\nMen kimman:\nFayl nima uchun kerak:\n",
    sealLabel: "Naqsh shu matndan chizilgan",
    sealHint: "Bunday naqshlar diplom va banknotlarni qalbakilashtirishdan himoya qiladi. Bu naqsh SHA-256 xeshidan chizilgan: bitta harfni oʻzgartiring, naqsh butunlay boshqacha boʻladi.",
  },
};
