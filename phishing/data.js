/* Сообщения тренажёра. Все компании, люди и адреса вымышлены (.example нельзя зарегистрировать).
   {{фрагмент|объяснение}}: до ответа виден только фрагмент, после ответа он подсвечен и объяснён.
   fake: true = обман, false = настоящее. */
const MESSAGES = [
  {
    id: "card", channel: "sms", fake: true,
    known: { ru: "Настоящий сайт банка: namunabank.example", en: "The bank's real site: namunabank.example", uz: "Bankning haqiqiy sayti: namunabank.example" },
    from: { ru: "NamunaBank", en: "NamunaBank", uz: "NamunaBank" },
    body: {
      ru: "Ваша карта заблокирована! {{Подтвердите данные в течение 30 минут|Спешка. Мошенник торопит, чтобы не было времени подумать.}}, иначе деньги будут списаны: {{namunabank.card-check.example|Чужой адрес. Важен конец адреса: сайт принадлежит card-check.example, а название банка просто приписано спереди.}}",
      en: "Your card is blocked! {{Confirm your details within 30 minutes|Urgency. Scammers rush you so you have no time to think.}} or your money will be withdrawn: {{namunabank.card-check.example|Someone else's address. The end is what matters: the site belongs to card-check.example, and the bank's name is just added in front.}}",
      uz: "Kartangiz bloklandi! {{Maʼlumotlaringizni 30 daqiqa ichida tasdiqlang|Shoshirish. Firibgar oʻylashga vaqt qoldirmaslik uchun shoshiradi.}}, aks holda pul yechib olinadi: {{namunabank.card-check.example|Begona manzil. Manzilning oxiri muhim: sayt card-check.example ga tegishli, bank nomi esa shunchaki oldiga qoʻshilgan.}}",
    },
    advice: { ru: "Не открывай ссылку. Открой приложение банка напрямую или позвони по номеру на карте.", en: "Do not open the link. Open the bank's app yourself or call the number on your card.", uz: "Havolani ochmang. Bank ilovasiga oʻzingiz kiring yoki kartadagi raqamga qoʻngʻiroq qiling." },
  },
  {
    id: "code", channel: "sms", fake: false,
    known: { ru: "Ты прямо сейчас входишь в приложение банка", en: "You are signing in to the bank's app right now", uz: "Siz hozir bank ilovasiga kiryapsiz" },
    from: { ru: "NamunaBank", en: "NamunaBank", uz: "NamunaBank" },
    body: {
      ru: "Код для входа: 4821. {{Никому его не сообщайте, даже сотрудникам банка.|Хороший знак. Настоящий банк предупреждает не делиться кодом и ничего не просит прислать.}}",
      en: "Your sign-in code: 4821. {{Do not share it with anyone, even bank staff.|A good sign. A real bank warns you not to share the code and asks for nothing back.}}",
      uz: "Kirish kodi: 4821. {{Uni hech kimga, hatto bank xodimlariga ham aytmang.|Yaxshi belgi. Haqiqiy bank kodni aytmaslikni ogohlantiradi va hech narsa yuborishni soʻramaydi.}}",
    },
    advice: { ru: "Код пришёл, потому что ты сейчас входишь. Если такой код придёт без причины, кто-то пробует войти за тебя: никому его не говори и смени пароль.", en: "The code came because you are signing in. If one arrives for no reason, someone is trying to get in as you: tell no one and change your password.", uz: "Kod siz oʻzingiz kirayotganingiz uchun keldi. Agar u sababsiz kelsa, kimdir sizning nomingizdan kirmoqchi: kodni hech kimga aytmang va parolni almashtiring." },
  },
  {
    id: "friend", channel: "chat", fake: true,
    known: { ru: "Пишет знакомый, с которым вы давно не общались", en: "The sender is someone you have not talked to for a while", uz: "Anchadan beri gaplashmagan tanishingiz yozyapti" },
    from: { ru: "Азиз", en: "Aziz", uz: "Aziz" },
    body: {
      ru: "Привет! Выручи, срочно нужны 500 000 сум до вечера. {{Переведи на карту моего коллеги|Чужая карта. Деньги просят отправить не самому Азизу, а незнакомому человеку.}}, завтра верну. {{Позвонить не могу, микрофон сломался|Уход от проверки. По голосу обман сразу раскрылся бы.}}",
      en: "Hi! Please help, I urgently need 500,000 soums by tonight. {{Send it to my colleague's card|Someone else's card. The money would go to a stranger, not to Aziz.}}, I'll pay you back tomorrow. {{I can't call, my microphone is broken|Avoiding a check. A voice call would expose the scam at once.}}",
      uz: "Salom! Yordam ber, kechgacha 500 000 soʻm juda zarur. {{Hamkasbimning kartasiga oʻtkaz|Begona karta. Pul Azizning oʻziga emas, notanish odamga ketadi.}}, ertaga qaytaraman. {{Qoʻngʻiroq qila olmayman, mikrofonim buzilgan|Tekshiruvdan qochish. Ovozidan aldov darhol bilinib qolardi.}}",
    },
    advice: { ru: "Аккаунт Азиза могли взломать. Позвони ему по обычному телефону или спроси то, что знает только он.", en: "Aziz's account may be hacked. Call his usual phone number or ask something only he would know.", uz: "Azizning akkaunti buzilgan boʻlishi mumkin. Unga oddiy telefon orqali qoʻngʻiroq qiling yoki faqat u biladigan narsani soʻrang." },
  },
  {
    id: "prize", channel: "chat", fake: true,
    known: { ru: "Заявок на розыгрыши у тебя не было", en: "You have not entered any prize draw", uz: "Siz hech qanday oʻyinda qatnashmagansiz" },
    from: { ru: "Призы и подарки", en: "Prizes and gifts", uz: "Sovgʻa va yutuqlar" },
    body: {
      ru: "Поздравляем! {{Ваш номер выиграл новый смартфон|Выигрыш из ниоткуда. Нельзя выиграть в розыгрыше без участия.}} 🎁 Осталось {{оплатить доставку 25 000 сум|Маленькая оплата. Сумма небольшая, чтобы её было не жалко, а цель мошенника — данные карты.}}. Пришлите {{номер карты и код из SMS|Код из SMS открывает доступ к деньгам. Его не просит ни один честный магазин.}}.",
      en: "Congratulations! {{Your number has won a new smartphone|A win from nowhere. You cannot win a draw you never entered.}} 🎁 You only need to {{pay 25,000 soums for delivery|A small payment. The sum is low so you do not mind paying, but the scammer is after your card details.}}. Send us {{your card number and the SMS code|An SMS code gives access to your money. No honest shop asks for it.}}.",
      uz: "Tabriklaymiz! {{Raqamingiz yangi smartfon yutdi|Kutilmagan yutuq. Qatnashmagan oʻyinda yutib boʻlmaydi.}} 🎁 Faqat {{yetkazib berish uchun 25 000 soʻm toʻlash|Kichik toʻlov. Summa achinmaslik uchun kam, firibgarga esa karta maʼlumotlari kerak.}} qoldi. {{Karta raqami va SMS-kodni|SMS-kod pulingizga yoʻl ochadi. Uni birorta halol doʻkon soʻramaydi.}} yuboring.",
    },
    advice: { ru: "Не отвечай, заблокируй отправителя и пожалуйся на него в мессенджере.", en: "Do not reply. Block the sender and report them in the messenger.", uz: "Javob bermang, yuboruvchini bloklang va messenjerda shikoyat qiling." },
  },
  {
    id: "class", channel: "mail", fake: false,
    known: { ru: "Почта деканата всегда заканчивается на @university.example", en: "The dean's office always writes from @university.example", uz: "Dekanat pochtasi doim @university.example bilan tugaydi" },
    from: { ru: "Деканат <{{dekanat@university.example|Адрес совпадает с настоящим адресом университета.}}>", en: "Dean's office <{{dekanat@university.example|The address matches the university's real one.}}>", uz: "Dekanat <{{dekanat@university.example|Manzil universitetning haqiqiy manziliga mos.}}>" },
    subject: { ru: "Перенос занятия", en: "Class moved", uz: "Dars koʻchirildi" },
    body: {
      ru: "Здравствуйте! Занятие по компьютерным сетям переносится со вторника на четверг, аудитория 214. {{Новое расписание уже в личном кабинете.|Ничего не просят: ни пароля, ни денег, ни перехода по ссылке.}}",
      en: "Hello! The computer networks class is moved from Tuesday to Thursday, room 214. {{The new timetable is already in your student account.|Nothing is asked of you: no password, no money, no link to follow.}}",
      uz: "Assalomu alaykum! Kompyuter tarmoqlari darsi seshanbadan payshanbaga koʻchirildi, 214-xona. {{Yangi jadval shaxsiy kabinetda.|Hech narsa soʻralmayapti: na parol, na pul, na havolaga oʻtish.}}",
    },
    advice: { ru: "Письму можно верить. А расписание всё равно легко проверить в личном кабинете.", en: "You can trust this one. It is still easy to check the timetable yourself in your account.", uz: "Bu xatga ishonsa boʻladi. Jadvalni shaxsiy kabinetda oʻzingiz tekshirishingiz ham oson." },
  },
  {
    id: "password", channel: "mail", fake: true,
    known: { ru: "Почта университета всегда заканчивается на @university.example", en: "The university always writes from @university.example", uz: "Universitet pochtasi doim @university.example bilan tugaydi" },
    from: { ru: "IT-отдел <{{support@univercity.example|Подмена буквы: univercity вместо university. Такую ошибку легко не заметить.}}>", en: "IT department <{{support@univercity.example|A swapped letter: univercity instead of university. It is easy to miss.}}>", uz: "IT boʻlimi <{{support@univercity.example|Harf almashtirilgan: university oʻrniga univercity. Buni payqamay qolish oson.}}>" },
    subject: { ru: "Срочно: пароль истекает", en: "Urgent: your password expires", uz: "Shoshilinch: parol muddati tugayapti" },
    body: {
      ru: "Уважаемый студент! {{Сегодня ваш аккаунт будет удалён.|Угроза. Страх мешает заметить странности.}} Чтобы сохранить доступ, {{ответьте на это письмо и укажите логин и пароль|Просят пароль. Настоящему IT-отделу он не нужен никогда.}}.",
      en: "Dear student! {{Your account will be deleted today.|A threat. Fear keeps you from noticing what is odd.}} To keep access, {{reply to this email with your login and password|They ask for your password. A real IT department never needs it.}}.",
      uz: "Hurmatli talaba! {{Bugun akkauntingiz oʻchiriladi.|Tahdid. Qoʻrquv gʻalati narsalarni payqashga xalaqit beradi.}} Kirish huquqini saqlash uchun {{ushbu xatga javoban login va parolingizni yozing|Parol soʻralyapti. Haqiqiy IT boʻlimiga u hech qachon kerak emas.}}.",
    },
    advice: { ru: "Не отвечай. Сообщи в настоящий IT-отдел, чтобы предупредили остальных студентов.", en: "Do not reply. Tell the real IT department so they can warn other students.", uz: "Javob bermang. Boshqa talabalarni ogohlantirishlari uchun haqiqiy IT boʻlimiga xabar bering." },
  },
  {
    id: "vote", channel: "chat", fake: true,
    known: { ru: "Пишет одногруппница с настоящего аккаунта", en: "The sender is a classmate, using her real account", uz: "Guruhdoshingiz oʻz akkauntidan yozyapti" },
    from: { ru: "Мадина", en: "Madina", uz: "Madina" },
    body: {
      ru: "Приветик! Моя племянница участвует в конкурсе рисунков, проголосуй, пожалуйста 🙏 {{golos-konkurs.example|Незнакомый сайт. Даже если ссылку прислала подруга, её аккаунт могли взломать.}} {{Там нужно войти по номеру телефона и ввести код из мессенджера|Кража аккаунта. С этим кодом мошенник войдёт в твой мессенджер и напишет уже твоим друзьям.}}",
      en: "Hi! My niece is in a drawing contest, please vote for her 🙏 {{golos-konkurs.example|An unknown site. Even if a friend sent the link, her account may be hacked.}} {{You need to sign in with your phone number and the code from your messenger|Account theft. With that code the scammer gets into your messenger and writes to your friends next.}}",
      uz: "Salom! Jiyanim rasm tanlovida qatnashyapti, iltimos, ovoz bering 🙏 {{golos-konkurs.example|Notanish sayt. Havolani dugonangiz yuborgan boʻlsa ham, uning akkaunti buzilgan boʻlishi mumkin.}} {{U yerda telefon raqami va messenjerdan kelgan kod bilan kirish kerak|Akkauntni oʻgʻirlash. Bu kod bilan firibgar messenjeringizga kiradi va endi sizning doʻstlaringizga yozadi.}}",
    },
    advice: { ru: "Никогда не вводи код от мессенджера на других сайтах. Включи двухэтапную проверку и предупреди Мадину другим способом.", en: "Never enter your messenger code on another site. Turn on two-step verification and warn Madina some other way.", uz: "Messenjer kodini hech qachon boshqa saytlarga kiritmang. Ikki bosqichli tekshiruvni yoqing va Madinani boshqa yoʻl bilan ogohlantiring." },
  },
  {
    id: "parcel", channel: "sms", fake: false,
    known: { ru: "У тебя есть вчерашний заказ 1043 в этом магазине", en: "Yesterday you placed order 1043 at this shop", uz: "Kecha siz shu doʻkonda 1043-buyurtmani bergansiz" },
    from: { ru: "KitobShop", en: "KitobShop", uz: "KitobShop" },
    body: {
      ru: "{{Заказ 1043|Номер совпадает с твоим заказом.}} ждёт вас в пункте выдачи. Срок хранения 5 дней. {{Оплата при получении.|Не просят платить заранее, вводить карту или открывать ссылку.}}",
      en: "{{Order 1043|The number matches your order.}} is waiting at the pick-up point. We will keep it for 5 days. {{Pay on collection.|No advance payment, no card details, no link to open.}}",
      uz: "{{1043-buyurtma|Raqam sizning buyurtmangizga mos.}} topshirish punktida kutmoqda. Saqlash muddati 5 kun. {{Toʻlov olish paytida.|Oldindan toʻlash, karta kiritish yoki havolani ochish soʻralmayapti.}}",
    },
    advice: { ru: "Всё сходится. Если сомневаешься, открой заказ в приложении магазина.", en: "Everything matches. If in doubt, open the order in the shop's app.", uz: "Hammasi mos. Shubhalansangiz, buyurtmani doʻkon ilovasida oching." },
  },
];

const TEXT = {
  ru: {
    title: "Распознай фишинг", intro: "Восемь сообщений. Часть из них настоящая, часть прислали мошенники. Прочитай и реши, где обман.",
    note: "Учебный тренажёр. Компании и адреса вымышлены, ссылки не работают, ответы никуда не отправляются.",
    back: "Портфолио", progress: (a, b) => `Сообщение ${a} из ${b}`, known: "Что известно", sms: "SMS", chat: "Мессенджер", mail: "Письмо",
    fake: "Это обман", real: "Настоящее", next: "Следующее сообщение", finish: "Показать результат",
    right: "Верно", wrong: "Ошибка", isFake: "это обман", isReal: "сообщение настоящее", todo: "Что делать",
    score: (a, b) => `${a} из ${b}`, great: "Тебя трудно обмануть. Покажи тренажёр тем, кому это нужнее: родителям и друзьям.", good: "Хорошо, но мошеннику хватает одной ошибки. Посмотри, какие признаки остались незамеченными.", weak: "Лучше ошибиться здесь, чем в жизни. Прочитай правила и попробуй ещё раз.",
    answers: "Твои ответы", rules: "Четыре правила", again: "Пройти ещё раз",
    list: ["Торопят или пугают? Остановись.", "Смотри на конец адреса сайта и на каждую букву в почте.", "Код из SMS и пароль не говори никому.", "Проверяй другим способом: позвони или открой приложение напрямую."],
    late: "Данные уже отправлены?", lateText: "Сразу позвони в банк и заблокируй карту, смени пароли, заверши чужие сеансы в мессенджере и обратись в органы внутренних дел.",
  },
  en: {
    title: "Spot the phish", intro: "Eight messages. Some are real, some were sent by scammers. Read each one and decide which is which.",
    note: "A training tool. The companies and addresses are made up, links do not work, and your answers are not sent anywhere.",
    back: "Portfolio", progress: (a, b) => `Message ${a} of ${b}`, known: "What you know", sms: "SMS", chat: "Messenger", mail: "Email",
    fake: "It's a scam", real: "It's real", next: "Next message", finish: "Show my result",
    right: "Correct", wrong: "Not quite", isFake: "it's a scam", isReal: "the message is real", todo: "What to do",
    score: (a, b) => `${a} of ${b}`, great: "You are hard to fool. Show this to people who need it more: your parents and friends.", good: "Good, but a scammer needs only one mistake. See what you missed.", weak: "Better to slip up here than in real life. Read the rules and try again.",
    answers: "Your answers", rules: "Four rules", again: "Try again",
    list: ["Being rushed or scared? Stop.", "Look at the end of a web address and at every letter of an email address.", "Never tell anyone an SMS code or a password.", "Check another way: call, or open the app yourself."],
    late: "Already sent your details?", lateText: "Call your bank at once and block the card, change your passwords, end unknown sessions in your messenger and contact the police.",
  },
  uz: {
    title: "Fishingni aniqlang", intro: "Sakkizta xabar. Bir qismi haqiqiy, bir qismini firibgarlar yuborgan. Oʻqing va qaysi biri aldov ekanini toping.",
    note: "Oʻquv trenajyori. Kompaniyalar va manzillar oʻylab topilgan, havolalar ishlamaydi, javoblar hech qayerga yuborilmaydi.",
    back: "Portfolio", progress: (a, b) => `${b} tadan ${a}-xabar`, known: "Nima maʼlum", sms: "SMS", chat: "Messenjer", mail: "Elektron xat",
    fake: "Bu aldov", real: "Haqiqiy", next: "Keyingi xabar", finish: "Natijani koʻrsatish",
    right: "Toʻgʻri", wrong: "Xato", isFake: "bu aldov", isReal: "xabar haqiqiy", todo: "Nima qilish kerak",
    score: (a, b) => `${b} tadan ${a}`, great: "Sizni aldash qiyin. Trenajyorni bu koʻproq kerak boʻlganlarga koʻrsating: ota-onangiz va doʻstlaringizga.", good: "Yaxshi, lekin firibgarga bitta xato ham yetadi. Nimani oʻtkazib yuborganingizni koʻring.", weak: "Hayotda emas, shu yerda xato qilgan yaxshi. Qoidalarni oʻqib, yana urinib koʻring.",
    answers: "Javoblaringiz", rules: "Toʻrtta qoida", again: "Yana bir bor oʻtish",
    list: ["Shoshirishyaptimi yoki qoʻrqitishyaptimi? Toʻxtang.", "Sayt manzilining oxiriga va pochtadagi har bir harfga qarang.", "SMS-kod va parolni hech kimga aytmang.", "Boshqa yoʻl bilan tekshiring: qoʻngʻiroq qiling yoki ilovaga oʻzingiz kiring."],
    late: "Maʼlumotlarni yuborib qoʻydingizmi?", lateText: "Darhol bankka qoʻngʻiroq qilib kartani bloklang, parollarni almashtiring, messenjerdagi begona seanslarni yakunlang va ichki ishlar organlariga murojaat qiling.",
  },
};
