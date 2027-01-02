'use strict';
/* Хатм — приложение для хатм-групп */
const CFG = window.HATM || {};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = {
  get(k, d) { try { const v = localStorage.getItem('hx_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('hx_' + k, JSON.stringify(v)); } catch { } }
};
const DAY = 864e5, pad2 = n => String(n).padStart(2, '0');

/* ---------- тексты ---------- */
const I = {
ru: {
  app: 'Хатм', tagline: 'Наш общий хатм Корана', lang: 'Язык',
  how1: 'Каждая читает один джуз за период: 1–10, 11–20 и с 21-го до конца месяца.',
  how2: 'Прочитала — нажми одну кнопку. Писать в чат и вести таблицу больше не нужно.',
  how3: 'Каждые 10 дней каждая участница читает по одному джузу. Когда все прочитают — делаем хатм-дуа.',
  google: 'Войти через Google', email: 'Email', pass: 'Пароль (от 6 символов)', name: 'Имя и фамилия',
  login: 'Войти', register: 'Зарегистрироваться', toReg: 'Нет аккаунта? Регистрация', toLogin: 'Уже есть аккаунт? Войти',
  forgot: 'Забыли пароль?', resetSent: 'Письмо для сброса пароля отправлено', or: 'или',
  demoNote: 'Демо-режим: данные хранятся только на этом устройстве. Посмотри приложение глазами:',
  dMember: 'Участницы', dAdmin: 'Админа', dNew: 'Новенькой',
  q: 'Ты уже в группе или хочешь присоединиться?', inGroup: 'Я уже в группе', inGroupS: 'Найду своё имя в списке',
  join: 'Хочу присоединиться', joinS: 'Отправлю заявку админу', back: '‹ Назад',
  pickGroup: 'В какой хатм-группе ты читаешь?', pickGroupS: 'Если ты в нескольких группах — выбери одну, потом сможешь добавить другую.', pickName: 'Найди своё имя', itsMe: 'Это я', taken: 'уже вошла', notInList: 'Меня нет в списке',
  yourName: 'Твоё имя и фамилия', send: 'Отправить заявку', joinNote: 'Админ группы получит заявку и добавит тебя в список.',
  pendingT: 'Заявка отправлена', pending: 'Ждём, когда админ группы «{0}» подтвердит. Можно закрыть приложение — после подтверждения здесь откроется твоя группа.',
  cancelReq: 'Отменить заявку', declined: 'Заявку в «{0}» не приняли. Можно выбрать группу ещё раз или написать админу.', noGroups: 'Групп пока нет.',
  hatmN: 'Хатм №{0}', daysLeft: 'Осталось дней: {0}', lastDay: 'Сегодня последний день', yourJuz: 'Твой джуз в этом хатме',
  juz: '{0} джуз', juzW: 'джуз',
  read: 'Я прочитала', doneMsg: 'Машаллах! Джуз отмечен', undo: 'Отменить отметку', cant: 'Не могу читать в этот раз',
  cantT: 'Не могу читать', cantNote: 'Это видят только админы — они найдут, кто прочитает за тебя.',
  rHaid: 'Хайз', rIll: 'Болезнь', rOther: 'Другая причина', cantSet: 'Ты отметила: «{0}». Админы найдут замену.', removeExc: 'Убрать — я всё-таки прочитаю',
  notInGroup: 'Тебя нет в списке этой группы.',
  groupProg: 'Прочитано в группе', left: 'Осталось прочитать: {0}', allDone: 'Все 30 джузов прочитаны — хатм завершён!',
  next: 'Следующий джуз', from: 'с {0}', waGroup: 'Чат группы в WhatsApp', note: 'Объявление',
  tHome: 'Главная', tGroup: 'Группа', tStats: 'Итоги', tAdmin: 'Управление',
  all: 'Все', notYet: 'Не прочитали', you: 'ты', needSub: 'нужна замена', tapHint: 'Нажми на имя — откроются все её джузы: можно отметить прочитанные, в том числе наперёд.',
  current: 'текущий', nobodyLeft: 'Все прочитали!',
  myRes: 'Мои итоги за {0}', juzRead: 'джузов прочитано', hatmsWith: 'хатмов со мной', grpRes: 'Группа за {0}',
  hatmsDone: 'хатмов завершено', totalJuz: 'джузов прочитано', byHatm: 'По хатмам', noData: 'За этот год данных нет.',
  reqs: 'Заявки', approve: 'Принять', decline: 'Отклонить', saysIs: 'говорит, что она — №{0}', newbie: 'новенькая',
  pickSlot: 'На какое место поставить {0}?', free: 'свободно', replaces: 'вместо: {0}', approved: 'Принята',
  copyT: 'Список для WhatsApp', copyCur: 'Текущий хатм (с отметками)', copyNext: 'Следующий хатм', copy: 'Скопировать', sendWa: 'Отправить в WhatsApp', copied: 'Скопировано',
  listHead: '{0}\nХатм №{1} · {2} — {3}', listFoot: 'Прочитала — отметь в приложении 🤍',
  members: 'Участницы', inApp: 'в приложении', notInApp: 'ещё не вошла', admin: 'админ',
  save: 'Сохранить', cancel: 'Отмена', unlink: 'Отвязать аккаунт', clear: 'Освободить место', makeAdm: 'Сделать админом', unAdm: 'Убрать из админов',
  settings: 'Настройки группы', gName: 'Название группы', gWa: 'Ссылка на чат WhatsApp', gNote: 'Объявление (видят все участницы на главной)',
  gH: 'Номер текущего хатма', gHnote: 'Поменяй, только если номер сбился.', saved: 'Сохранено',
  allGroups: 'Все группы', newGroup: 'Новая группа', create: 'Создать', del: 'Удалить группу', delQ: 'Удалить группу «{0}» со всеми отметками? Это нельзя отменить.',
  open: 'Открыть', acc: 'Аккаунт', myGroups: 'Группа', logout: 'Выйти',
  contact: 'Пожелания, идеи или ошибки в приложении? Пожалуйста, свяжитесь по номеру или на email.',
  err: 'Что-то пошло не так. Попробуй ещё раз.', errLogin: 'Неверный email или пароль', errExists: 'Этот email уже зарегистрирован',
  errWeak: 'Пароль — минимум 6 символов', errEmail: 'Проверь email', errName: 'Напиши имя', errUrl: 'Ссылка должна начинаться с https://',
  loading: 'Загрузка…',
  asImg: 'Отправить как таблицу (картинка)', asImgS: 'Откроется меню телефона — выбери WhatsApp и группу.', imgSave: 'Нажми и удерживай картинку, чтобы сохранить или поделиться.', imgDl: 'Скачать картинку',
  regAll: 'Все', regYes: 'Вошли', regNo: 'Ещё не вошли', regHalf: 'вошла одна из двух', regOf: 'вошли {0} из {1}',
  regCopy: 'Напоминание тем, кто не вошёл', regMsg: 'Ассаламу алейкум! Ещё не вошли в приложение «Хатм» ({0}):', regFoot: 'Пожалуйста, войдите по ссылке, найдите своё имя и нажмите «Это я» 🤍', regNone: 'Все вошли — машаллах!',
  manyHint: 'Если у тебя в этой группе несколько джузов — нажми «Это я» только один раз: все места с твоим именем привяжутся сами.',
  gateT: 'Включи напоминания', gateS: 'Чтобы не пропустить свой джуз, приложение напомнит за 3 дня до конца хатма, в последний день и если джуз не отмечен. Нажми кнопку и выбери «Разрешить».',
  gateBtn: 'Включить уведомления', gateIosT: 'Сначала добавь «Хатм» на главный экран', gateIos: 'На iPhone уведомления работают только из приложения на главном экране:\n1. Нажми «Поделиться» внизу Safari\n2. Выбери «На экран „Домой“»\n3. Открой «Хатм» с новой иконки — там включишь уведомления.',
  gateDenied: 'Уведомления запрещены в настройках. Открой Настройки телефона → Уведомления → «Хатм» (или настройки сайта в браузере) и разреши их.', gateSkip: 'Продолжить без уведомлений',
  pushT: 'Включить напоминания', pushS: 'Телефон напомнит за 3 дня до конца хатма, в последний день и если джуз не отмечен.', pushOn: 'Напоминания включены 🔔', pushOff: 'Не получилось включить. Разреши уведомления для этого сайта в настройках телефона.',
  pushIos: 'На iPhone напоминания работают, только если сайт добавлен на главный экран: «Поделиться» → «На экран „Домой“», потом открой «Хатм» с иконки.', pushNo: 'Этот браузер не поддерживает уведомления.', later: 'Позже',
  rem3: 'Осталось {0} дн. до конца хатма — не забудь прочитать и отметить джуз {1} 🤍', remLast: 'Сегодня последний день хатма! Прочитай и отметь джуз {0}', remLate: 'Срок прошёл: джуз {0} хатма №{1} не отмечен. Отметь, если прочитала, или напиши в чат группы.',
  remT: 'Напоминание в чат', remS: 'Список тех, кто ещё не отметил свой джуз — скопируй и отправь в WhatsApp-группу.',
  remMsg: 'Ассаламу алейкум! До конца хатма №{0} осталось дней: {1} (до {2}). ✅ — уже прочитали, остальные, пожалуйста, прочитайте свой джуз:', remLastMsg: 'Ассаламу алейкум! Сегодня последний день хатма №{0}. ✅ — уже прочитали, остальные, пожалуйста, прочитайте свой джуз:', remSubShort: 'нужна замена',
  remSub: 'Нужна замена (не могут читать):', remFoot: 'Пожалуйста, прочитайте и отметьте в приложении 🤍', remNone: 'Все отметили — машаллах!',
  skipJoin: 'Пропустить — я только управляю группами',
  findMe: 'Найти себя в списке', pickMe: 'Где твоё имя в списке?', linked: 'Готово! Это место привязано к тебе',
  gFail: 'Не получилось войти через Google. Попробуй открыть сайт в Safari или Chrome, или войди по email и паролю.', gHint: 'В приложении с главного экрана вход через Google может не открываться — тогда войди по email и паролю (зарегистрируйся с той же почтой).',
  halfQ: 'Вы читаете этот джуз вдвоём. Какая половина твоя?', half1: '1-я половина', half2: '2-я половина', halfOf: '{0} половина', partner: '{0}: {1}', pRead: 'прочитала ✓', pNot: 'ещё не отметила',
  slotN: 'Место №{0}', twoSlots: 'Ты читаешь {0} джуза в этом хатме',
  bulk: 'Вставить список имён', bulkS: 'Каждое имя с новой строки, по порядку (№1, №2, …). Можно скопировать столбец имён из Google-таблицы.',
  endQ: 'Когда примерно закончатся?', endHint: 'Примерная дата — потом можно изменить.', next2: 'Далее',
  leftQ: 'После этого до конца периода ({1}) останется дней: {0}. Успеешь прочитать свой джуз?', leftNone: 'До конца периода ({0}) не успеешь — попроси кого-нибудь прочитать за тебя.',
  yesCan: 'Да, успею', noCan: 'Нет, не успею', willRead: 'Хорошо! Админы видят, что ты прочитаешь после {0}.',
  scriptT: 'Сообщение для чата группы', scriptS: 'Скопируй и отправь в WhatsApp-группу — кто-нибудь прочитает за тебя.',
  script: 'Ассаламу алейкум! В этом хатме мой джуз — {0}, но я не успеваю его прочитать до {1}, так как {2}. Пожалуйста, прочтите его за меня. Спасибо! 🤍',
  sHaid: 'у меня хайз', sIll: 'я болею', sOther: 'у меня не получается',
  sendGroup: 'Отправить в WhatsApp-группу', untilD: 'до {0}', canLater: 'успеет', showScript: 'Сообщение для чата',
  verT: 'Подтверди, что это твоя почта', verS: 'Чтобы управлять группами с почты {0}, войди через Google или подтверди почту по ссылке из письма.',
  verSend: 'Отправить письмо для подтверждения', verDone: 'Я подтвердила — обновить', verSent: 'Письмо отправлено — открой его и нажми на ссылку', verNo: 'Почта ещё не подтверждена',
  ahead: 'Читаю наперёд', aheadNote: 'Прочитала будущий джуз заранее — отметь его здесь, он засчитается в свой хатм.',
  mark: 'Отметить', marked: 'Прочитано', prevMiss: 'Джуз {0} прошлого хатма №{1} не отмечен', markLate: 'Отметить, что прочитала',
  joinMore: 'Я читаю ещё в одной группе', joinMoreS: 'Добавить ещё одну хатм-группу', myGroupsT: 'Мои группы',
  pendingShort: 'Заявка в «{0}» ждёт подтверждения админа', allIn: 'Ты уже во всех группах.',
  instT: 'Пользуйся как приложением', instIos: 'Нажми «Поделиться» внизу Safari, затем «На экран „Домой“». Иконка «Хатм» появится на телефоне.',
  instAnd: 'Добавь сайт на главный экран — он будет открываться как обычное приложение.', instBtn: 'Добавить на главный экран',
  instMenu: 'В меню браузера ⋮ выбери «Добавить на главный экран» или «Установить приложение».', ok: 'Понятно', instAcc: 'Установить на телефон'
},
ky: {
  app: 'Хатм', tagline: 'Биздин жалпы Куран хатмыбыз', lang: 'Тил',
  how1: 'Ар бирибиз бир мезгилде бир пара окуйбуз: 1–10, 11–20 жана 21-күндөн ай аягына чейин.',
  how2: 'Окуп бүттүң — бир баскычты бас. Чатка жазып, таблица жүргүзүүнүн кереги жок.',
  how3: 'Ар 10 күндө ар бир катышуучу 1ден жуз окуйт. Баары окуп бүткөндө хатым дуа кылабыз.',
  google: 'Google аркылуу кирүү', email: 'Email', pass: 'Сырсөз (6 белгиден кем эмес)', name: 'Аты-жөнү',
  login: 'Кирүү', register: 'Катталуу', toReg: 'Аккаунтуң жокпу? Катталуу', toLogin: 'Аккаунтуң барбы? Кирүү',
  forgot: 'Сырсөздү унуттуңбу?', resetSent: 'Сырсөздү калыбына келтирүү каты жөнөтүлдү', or: 'же',
  demoNote: 'Демо-режим: маалымат ушул түзмөктө гана сакталат. Тиркемени ким катары көрөсүң:',
  dMember: 'Катышуучу', dAdmin: 'Админ', dNew: 'Жаңы келген',
  q: 'Сен топтосуңбу же кошулгуң келеби?', inGroup: 'Мен топтомун', inGroupS: 'Тизмеден атымды табам',
  join: 'Кошулгум келет', joinS: 'Админге өтүнүч жөнөтөм', back: '‹ Артка',
  pickGroup: 'Кайсы хатм-топто окуйсуң?', pickGroupS: 'Бир нече топто болсоң — бирөөнү танда, кийин башкасын кошо аласың.', pickName: 'Атыңды тап', itsMe: 'Бул мен', taken: 'кирген', notInList: 'Мен тизмеде жокмун',
  yourName: 'Аты-жөнүң', send: 'Өтүнүч жөнөтүү', joinNote: 'Топтун админи өтүнүчүңдү алып, сени тизмеге кошот.',
  pendingT: 'Өтүнүч жөнөтүлдү', pending: '«{0}» тобунун админи ырастаганын күтөбүз. Тиркемени жаба берсең болот — ырасталгандан кийин бул жерде тобуң ачылат.',
  cancelReq: 'Өтүнүчтү жокко чыгаруу', declined: '«{0}» тобуна өтүнүч кабыл алынган жок. Кайра танда же админге жаз.', noGroups: 'Азырынча топ жок.',
  hatmN: '№{0} хатм', daysLeft: 'Калган күн: {0}', lastDay: 'Бүгүн акыркы күн', yourJuz: 'Бул хатмдагы параң',
  juz: '{0}-пара', juzW: 'пара',
  read: 'Окуп бүттүм', doneMsg: 'Машаллах! Пара белгиленди', undo: 'Белгини алып салуу', cant: 'Бул жолу окуй албайм',
  cantT: 'Окуй албайм', cantNote: 'Муну админдер гана көрөт — сенин ордуңа окуй турган кишини табышат.',
  rHaid: 'Хайыз', rIll: 'Ооруп жатам', rOther: 'Башка себеп', cantSet: 'Сен белгиледиң: «{0}». Админдер алмаштыруучу табышат.', removeExc: 'Алып салуу — баары бир окуйм',
  notInGroup: 'Сен бул топтун тизмесинде жоксуң.',
  groupProg: 'Топто окулду', left: 'Окула элек: {0}', allDone: '30 пара тең окулду — хатм бүттү!',
  next: 'Кийинки параң', from: '{0} баштап', waGroup: 'Топтун WhatsApp чаты', note: 'Кулактандыруу',
  tHome: 'Башкы', tGroup: 'Топ', tStats: 'Жыйынтык', tAdmin: 'Башкаруу',
  all: 'Баары', notYet: 'Окуй электер', you: 'сен', needSub: 'алмаштыруу керек', tapHint: 'Атты бассаң — анын бардык паралары ачылат: окулгандарын, алдын ала окугандарын да белгилесе болот.',
  current: 'учурдагы', nobodyLeft: 'Баары окуп бүттү!',
  myRes: '{0}-жылдагы жыйынтыгым', juzRead: 'пара окулду', hatmsWith: 'хатмга катыштым', grpRes: 'Топ: {0}-жыл',
  hatmsDone: 'хатм бүттү', totalJuz: 'пара окулду', byHatm: 'Хатмдар боюнча', noData: 'Бул жылга маалымат жок.',
  reqs: 'Өтүнүчтөр', approve: 'Кабыл алуу', decline: 'Четке кагуу', saysIs: '«мен №{0}» дейт', newbie: 'жаңы',
  pickSlot: '{0} кайсы орунга коюлат?', free: 'бош', replaces: 'ордуна: {0}', approved: 'Кабыл алынды',
  copyT: 'WhatsApp үчүн тизме', copyCur: 'Учурдагы хатм (белгилер менен)', copyNext: 'Кийинки хатм', copy: 'Көчүрүү', sendWa: 'WhatsAppка жөнөтүү', copied: 'Көчүрүлдү',
  listHead: '{0}\n№{1} хатм · {2} — {3}', listFoot: 'Окуп бүтсөң — тиркемеде белгиле 🤍',
  members: 'Катышуучулар', inApp: 'тиркемеде', notInApp: 'кире элек', admin: 'админ',
  save: 'Сактоо', cancel: 'Жокко чыгаруу', unlink: 'Аккаунтту ажыратуу', clear: 'Орунду бошотуу', makeAdm: 'Админ кылуу', unAdm: 'Админдиктен алуу',
  settings: 'Топтун жөндөөлөрү', gName: 'Топтун аты', gWa: 'WhatsApp чатынын шилтемеси', gNote: 'Кулактандыруу (баары башкы бетте көрөт)',
  gH: 'Учурдагы хатмдын номери', gHnote: 'Номер чаташып калса гана өзгөрт.', saved: 'Сакталды',
  allGroups: 'Бардык топтор', newGroup: 'Жаңы топ', create: 'Түзүү', del: 'Топту өчүрүү', delQ: '«{0}» тобун бардык белгилери менен өчүрөсүңбү? Кайтаруу мүмкүн эмес.',
  open: 'Ачуу', acc: 'Аккаунт', myGroups: 'Топ', logout: 'Чыгуу',
  contact: 'Тиркеме боюнча каалоо, идея же ката барбы? Номерге же email аркылуу байланышыңыз.',
  err: 'Бир нерсе туура эмес болду. Кайра аракет кыл.', errLogin: 'Email же сырсөз туура эмес', errExists: 'Бул email катталган',
  errWeak: 'Сырсөз — кеминде 6 белги', errEmail: 'Email\'ди текшер', errName: 'Атыңды жаз', errUrl: 'Шилтеме https:// менен башталышы керек',
  loading: 'Жүктөлүүдө…',
  asImg: 'Таблица (сүрөт) катары жөнөтүү', asImgS: 'Телефондун менюсу ачылат — WhatsApp\'ты жана топту танда.', imgSave: 'Сактоо же бөлүшүү үчүн сүрөттү басып кармап тур.', imgDl: 'Сүрөттү жүктөө',
  regAll: 'Баары', regYes: 'Кирди', regNo: 'Кире элек', regHalf: 'экөөнүн бирөө кирди', regOf: '{1} ичинен {0} кирди',
  regCopy: 'Кире электерге эскертүү', regMsg: 'Ассалому алейкум! «Хатм» тиркемесине азырынча кире электер ({0}):', regFoot: 'Сураныч, шилтеме аркылуу кирип, атыңызды таап, «Бул мен» дегенди басыңыз 🤍', regNone: 'Баары кирди — машаллах!',
  manyHint: 'Бул топто бир нече параң болсо — «Бул мен» дегенди бир эле жолу бас: атың жазылган бардык орундар өзү байланат.',
  gateT: 'Эскертмелерди күйгүзүү', gateS: 'Параңды өткөрүп жибербеш үчүн тиркеме хатм бүтөөрүнө 3 күн калганда, акыркы күнү жана пара белгиленбесе эскертет. Баскычты басып, «Уруксат берүү» дегенди танда.',
  gateBtn: 'Билдирмелерди күйгүзүү', gateIosT: 'Адегенде «Хатм»ды башкы экранга кош', gateIos: 'iPhone\'до билдирмелер башкы экрандагы тиркемеден гана иштейт:\n1. Safari\'дин ылдыйкы «Бөлүшүү» баскычын бас\n2. «Башкы экранга» дегенди танда\n3. «Хатм»ды жаңы иконкадан ач — ошол жерден билдирмелерди күйгүзөсүң.',
  gateDenied: 'Билдирмелерге тыюу салынган. Телефондун Жөндөөлөрү → Билдирмелер → «Хатм» (же браузердеги сайттын жөндөөлөрү) аркылуу уруксат бер.', gateSkip: 'Билдирмесиз улантуу',
  pushT: 'Эскертмелерди күйгүзүү', pushS: 'Телефон хатм бүтөөрүнө 3 күн калганда, акыркы күнү жана пара белгиленбесе эскертет.', pushOn: 'Эскертмелер күйгүзүлдү 🔔', pushOff: 'Күйгүзүлгөн жок. Телефондун жөндөөлөрүнөн бул сайтка билдирмелерге уруксат бер.',
  pushIos: 'iPhone\'до эскертмелер сайт башкы экранга кошулганда гана иштейт: «Бөлүшүү» → «Башкы экранга», анан «Хатм»ды иконкадан ач.', pushNo: 'Бул браузер билдирмелерди колдобойт.', later: 'Кийин',
  rem3: 'Хатмдын бүтүшүнө {0} күн калды — {1}-параны окуп, белгилөөнү унутпа 🤍', remLast: 'Бүгүн хатмдын акыркы күнү! {0}-параны окуп, белгилеп кой', remLate: 'Мөөнөт өттү: №{1} хатмдагы {0}-пара белгиленген эмес. Окусаң белгиле, же топтун чатына жаз.',
  remT: 'Чатка эскертүү', remS: 'Парасын азырынча белгилебегендердин тизмеси — көчүрүп, WhatsApp тобуна жөнөт.',
  remMsg: 'Ассалому алейкум! №{0} хатмдын бүтүшүнө {1} күн калды ({2} чейин). ✅ — окуп бүткөндөр, калгандар параңыздарды окуп коюңуздар:', remLastMsg: 'Ассалому алейкум! Бүгүн №{0} хатмдын акыркы күнү. ✅ — окуп бүткөндөр, калгандар параңыздарды окуп коюңуздар:', remSubShort: 'алмаштыруу керек',
  remSub: 'Алмаштыруу керек (окуй албайт):', remFoot: 'Сураныч, окуп, тиркемеден белгилеп коюңуздар 🤍', remNone: 'Баары белгилеп бүттү — машаллах!',
  skipJoin: 'Өткөрүп жиберүү — мен топторду гана башкарам',
  findMe: 'Тизмеден өзүмдү табуу', pickMe: 'Сенин атың тизменин кайсы жеринде?', linked: 'Даяр! Бул орун сага байланды',
  gFail: 'Google аркылуу кире алган жоксуң. Сайтты Safari же Chrome\'до ачып көр, же email жана сырсөз менен кир.', gHint: 'Башкы экрандагы тиркемеде Google аркылуу кирүү ачылбай калышы мүмкүн — анда email жана сырсөз менен кир (ошол эле почта менен катталып ал).',
  halfQ: 'Бул параны экөөңөр окуйсуңар. Кайсы жарымы сеники?', half1: '1-жарымы', half2: '2-жарымы', halfOf: '{0}', partner: '{0}: {1}', pRead: 'окуду ✓', pNot: 'азырынча белгилей элек',
  slotN: '№{0} орун', twoSlots: 'Бул хатмда сен {0} пара окуйсуң',
  bulk: 'Аттардын тизмесин коюу', bulkS: 'Ар бир ат жаңы саптан, тартиби менен (№1, №2, …). Google-таблицадан аттар тилкесин көчүрсөң болот.',
  endQ: 'Болжол менен качан бүтөт?', endHint: 'Болжолдуу күн — кийин өзгөртсө болот.', next2: 'Андан ары',
  leftQ: 'Андан кийин мезгилдин аягына ({1}) чейин {0} күн калат. Параңды окуп бүтө аласыңбы?', leftNone: 'Мезгилдин аягына ({0}) чейин үлгүрбөйсүң — ордуңа окуп берүүсүн сура.',
  yesCan: 'Ооба, үлгүрөм', noCan: 'Жок, үлгүрбөйм', willRead: 'Жакшы! Админдер сен {0} кийин окуй турганыңды көрүшөт.',
  scriptT: 'Топтун чатына билдирүү', scriptS: 'Көчүрүп, WhatsApp тобуна жөнөт — кимдир бирөө ордуңа окуп берет.',
  script: 'Ассалому алейкум! Бул хатмда менин парам — {0}-пара, бирок {2} аны {1} чейин окуп бүтө албайм. Сураныч, менин ордума окуп бериңиздерчи. Рахмат! 🤍',
  sHaid: 'хайызыма байланыштуу', sIll: 'ооруп калганыма байланыштуу', sOther: 'бир себеп менен',
  sendGroup: 'WhatsApp тобуна жиберүү', untilD: '{0} чейин', canLater: 'үлгүрөт', showScript: 'Чатка билдирүү',
  verT: 'Бул сенин почтаң экенин ыраста', verS: '{0} почтасы менен топторду башкаруу үчүн Google аркылуу кир же каттагы шилтеме аркылуу почтаңды ыраста.',
  verSend: 'Ырастоо катын жөнөтүү', verDone: 'Ырастадым — жаңылоо', verSent: 'Кат жөнөтүлдү — аны ачып, шилтемени бас', verNo: 'Почта азырынча ырасталган жок',
  ahead: 'Алдын ала окуйм', aheadNote: 'Келерки параны эрте окуп койсоң — бул жерден белгиле, ал өз хатмына эсептелет.',
  mark: 'Белгилөө', marked: 'Окулду', prevMiss: 'Мурунку №{1} хатмдагы {0}-пара белгиленген эмес', markLate: 'Окуганымды белгилөө',
  joinMore: 'Мен дагы бир топто окуйм', joinMoreS: 'Дагы бир хатм-топ кошуу', myGroupsT: 'Менин топторум',
  pendingShort: '«{0}» тобуна өтүнүч админдин ырастоосун күтүүдө', allIn: 'Сен бардык топтордосуң.',
  instT: 'Тиркеме катары колдон', instIos: 'Safari\'дин ылдый жагындагы «Бөлүшүү» баскычын, андан кийин «Башкы экранга» дегенди бас. «Хатм» иконкасы телефонуңда пайда болот.',
  instAnd: 'Сайтты башкы экранга кош — ал кадимки тиркемедей ачылат.', instBtn: 'Башкы экранга кошуу',
  instMenu: 'Браузердин ⋮ менюсунан «Башкы экранга кошуу» же «Тиркемени орнотуу» дегенди танда.', ok: 'Түшүндүм', instAcc: 'Телефонго орнотуу'
}};
let L = LS.get('lang', null);
const LANG_SET = !!L;
if (!['ru', 'ky'].includes(L)) L = (navigator.language || '').startsWith('ky') ? 'ky' : 'ru';
const t = (k, ...a) => { let s = I[L][k] ?? I.ru[k] ?? k; a.forEach((x, i) => { s = s.split('{' + i + '}').join(x); }); return s; };

/* ---------- даты и ротация ---------- */
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const iso = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const loc = () => ({ ru: 'ru-RU', ky: 'ky-KG' })[L];
const MON = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'], MONK = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const fmt = d => `${d.getDate()} ${(L === 'ky' ? MONK : MON)[d.getMonth()]}`;
const perIdx = d => (d.getFullYear() * 12 + d.getMonth()) * 3 + (d.getDate() <= 10 ? 0 : d.getDate() <= 20 ? 1 : 2);
const perStart = pi => { const m = Math.floor(pi / 3); return new Date(Math.floor(m / 12), m % 12, [1, 11, 21][pi % 3]); };
const perEnd = pi => { const m = Math.floor(pi / 3), y = Math.floor(m / 12), mo = m % 12, s = pi % 3; return s < 2 ? new Date(y, mo, s ? 20 : 10) : new Date(y, mo + 1, 0); };
const curH = g => g.baseH + perIdx(today()) - perIdx(parseD(g.baseDate));
const startOf = (g, h) => perStart(perIdx(parseD(g.baseDate)) + h - g.baseH);
const endOf = (g, h) => perEnd(perIdx(parseD(g.baseDate)) + h - g.baseH);
const daysLeft = g => Math.round((endOf(g, curH(g)) - today()) / DAY) + 1;
const juzOf = (p, h) => ((p + h - 2) % 30 + 30) % 30 + 1;
const safeUrl = u => typeof u === 'string' && /^https:\/\/\S+$/.test(u.trim()) ? u.trim() : '';

function normG(id, d) {
  d = d || {};
  const src = Array.isArray(d.members) ? d.members : [];
  const members = Array.from({ length: 30 }, (_, i) => ({ name: typeof src[i]?.name === 'string' ? src[i].name : '', uid: typeof src[i]?.uid === 'string' ? src[i].uid : null, uid2: typeof src[i]?.uid2 === 'string' ? src[i].uid2 : null }));
  return { id, name: String(d.name || '—'), wa: String(d.wa || ''), note: String(d.note || ''), members,
    memberUids: Array.isArray(d.memberUids) ? d.memberUids : [], admins: Array.isArray(d.admins) ? d.admins : [],
    baseH: Number.isFinite(+d.baseH) ? Math.round(+d.baseH) : 1, baseDate: /^\d{4}-\d{2}-\d{2}$/.test(d.baseDate) ? d.baseDate : iso(today()) };
}

/* ---------- данные: демо ---------- */
const DEMO_USERS = {
  'demo-admin': { uid: 'demo-admin', name: 'Айгерим (админ)', email: (CFG.devEmails || [])[0] || 'admin@example.com', verified: true },
  'demo-member': { uid: 'demo-member', name: 'Айгуль', email: 'munara@example.com', verified: true },
  'demo-new': { uid: 'demo-new', name: 'Зарина', email: 'zarina@example.com', verified: true }
};
function demoSeed() {
  const names = ['Айгуль', 'Нурия', 'Мадина', 'Асель', 'Жылдыз', 'Гульмира', 'Айпери', 'Бегимай', 'Чынара', 'Амина', 'Мээрим', 'Айжан', 'Нургуль', 'Самара', 'Элнура', 'Айдана', 'Динара', 'Каныкей', 'Салтанат', 'Жибек', 'Акмарал', 'Бактыгуль', 'Нуриза', 'Сезим', 'Алтынай', 'Айсулуу', 'Эльвира', 'Гулиза', 'Мариям', 'Айгерим'];
  const p0 = perIdx(today()), base = iso(perStart(p0 - 9)), g1 = { name: 'Хатм-группа 1', wa: '', note: 'Хатм-дуа устазы — в последний день периода, в 20:00 в нашем чате.', baseH: 7, baseDate: base,
    members: names.map((n, i) => ({ name: n, uid: i === 0 ? 'demo-member' : i === 29 ? 'demo-admin' : null })), memberUids: ['demo-member', 'demo-admin'], admins: ['demo-admin'] };
  const cur = 16, marks = {}, exc = {};
  for (let h = 7; h <= cur; h++) for (let p = 1; p <= 30; p++) {
    const r = (h * 31 + p * 17) % 23;
    if (h < cur ? !(h === 10 && p === 12) : r < 9 && p !== 1) marks[`h${h}_p${p}`] = { h, p, at: 1, u: p === 1 ? 'demo-member' : p === 30 ? 'demo-admin' : null };
  }
  exc[`h${cur}_p7`] = { h: cur, p: 7, u: 'x7', reason: 'haid', at: 1 };
  const g2 = { name: 'Хатм-группа 2', wa: '', note: '', baseH: 1, baseDate: iso(perStart(p0)), members: ['Айгуль', 'Нурия', 'Самара', 'Эльмира', 'Гульнара'].map(n => ({ name: n, uid: null })), memberUids: [], admins: [] };
  return { user: null, users: {}, groups: { g1, g2 }, marks: { g1: marks, g2: {} }, exc: { g1: exc, g2: {} }, reqs: { g1: { 'demo-x': { name: 'Айпери (пример заявки)', p: 0, email: 'aiperi@example.com', at: 1 } }, g2: {} } };
}
function demoBE() {
  let D = LS.get('demo', null) || demoSeed();
  const subs = {}, cl = o => JSON.parse(JSON.stringify(o ?? null));
  const on = (ch, f) => { (subs[ch] = subs[ch] || new Set()).add(f); setTimeout(f, 0); return () => subs[ch].delete(f); };
  const emit = (...chs) => { LS.set('demo', D); chs.forEach(ch => (subs[ch] || []).forEach(f => f())); };
  const as = id => { D.user = cl(DEMO_USERS[id]); emit('auth'); };
  return { mode: 'demo', demoAs: as,
    onAuth: cb => on('auth', () => cb(cl(D.user))),
    google: async () => as('demo-new'), login: async () => as('demo-new'),
    register: async n => { as('demo-new'); D.user.name = n; emit('auth'); },
    reset: async () => { }, logout: async () => { D.user = null; emit('auth'); },
    watchGroups: cb => on('groups', () => cb(Object.entries(D.groups).map(([id, g]) => ({ id, ...cl(g) })))),
    createGroup: async d => { const id = 'g' + Date.now(); D.groups[id] = cl(d); D.marks[id] = {}; D.exc[id] = {}; D.reqs[id] = {}; emit('groups'); return id; },
    updateGroup: async (id, d) => { Object.assign(D.groups[id], cl(d)); emit('groups'); },
    deleteGroup: async id => { delete D.groups[id]; emit('groups'); },
    watchMarks: (g, cb) => on('m:' + g, () => cb(new Map(Object.entries(cl(D.marks[g] || {}))))),
    setMark: async (g, h, p, v, u, half) => { const k = `h${h}_p${p}` + (half ? '_' + half : ''); D.marks[g] = D.marks[g] || {}; if (v) D.marks[g][k] = { h, p, half: half || 0, at: Date.now(), by: D.user?.uid, u: u || null }; else delete D.marks[g][k]; emit('m:' + g); },
    watchExcuses: (g, uid, cb) => on('x:' + g, () => cb(new Map(Object.entries(cl(D.exc[g] || {})).filter(([, x]) => !uid || x.u === uid)))),
    setExcuse: async (g, h, p, u, reason, extra) => { D.exc[g] = D.exc[g] || {}; if (reason) D.exc[g][`h${h}_p${p}`] = { h, p, u, reason, ...(extra || {}), at: Date.now() }; else delete D.exc[g][`h${h}_p${p}`]; emit('x:' + g); },
    watchRequests: (g, cb) => on('r:' + g, () => cb(Object.entries(D.reqs[g] || {}).map(([uid, r]) => ({ uid, ...cl(r) })))),
    getRequest: async (g, uid) => cl((D.reqs[g] || {})[uid] || null),
    sendRequest: async (g, uid, d) => { D.reqs[g] = D.reqs[g] || {}; D.reqs[g][uid] = cl(d); emit('r:' + g); },
    delRequest: async (g, uid) => { if (D.reqs[g]) delete D.reqs[g][uid]; emit('r:' + g); },
    getMe: async uid => cl(D.users[uid] || {}),
    saveMe: async (uid, d) => { D.users[uid] = { ...(D.users[uid] || {}), ...cl(d) }; LS.set('demo', D); }
  };
}

/* ---------- данные: Firebase ---------- */
async function firebaseBE(conf) {
  const B = 'https://www.gstatic.com/firebasejs/11.10.0/';
  const [{ initializeApp }, A, F] = await Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js')]);
  const app = initializeApp(conf), auth = A.getAuth(app), db = F.getFirestore(app);
  A.getRedirectResult(auth).catch(e => { console.error(e); S.err = (I[L].gFail || '') + ' (' + (e.code || '') + ')'; render(); });
  const U = u => u && { uid: u.uid, name: u.displayName || '', email: u.email || '', verified: u.emailVerified };
  const snapMap = s => new Map(s.docs.map(d => [d.id, d.data()]));
  return { mode: 'firebase',
    onAuth: cb => A.onAuthStateChanged(auth, u => cb(U(u))),
    async google() {
      const p = new A.GoogleAuthProvider();
      p.setCustomParameters({ prompt: 'select_account' });
      try { await A.signInWithPopup(auth, p); }
      catch (e) { if (['auth/popup-blocked', 'auth/operation-not-supported-in-this-environment'].includes(e.code)) await A.signInWithRedirect(auth, p); else throw e; }
    },
    login: (e, p) => A.signInWithEmailAndPassword(auth, e, p),
    async register(n, e, p) { const c = await A.createUserWithEmailAndPassword(auth, e, p); await A.updateProfile(c.user, { displayName: n }); await auth.currentUser.reload(); S.user = U(auth.currentUser); },
    reset: e => A.sendPasswordResetEmail(auth, e),
    verify: () => A.sendEmailVerification(auth.currentUser),
    async reload() { await auth.currentUser.reload(); await auth.currentUser.getIdToken(true); S.user = U(auth.currentUser); },
    logout: () => A.signOut(auth),
    watchGroups: (cb, err) => F.onSnapshot(F.collection(db, 'groups'), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))), err),
    createGroup: d => F.addDoc(F.collection(db, 'groups'), d).then(r => r.id),
    updateGroup: (id, d) => F.updateDoc(F.doc(db, 'groups', id), d),
    deleteGroup: id => F.deleteDoc(F.doc(db, 'groups', id)),
    watchMarks: (g, cb) => F.onSnapshot(F.collection(db, 'groups', g, 'marks'), s => cb(snapMap(s)), () => cb(new Map())),
    setMark: (g, h, p, v, u, half) => { const r = F.doc(db, 'groups', g, 'marks', `h${h}_p${p}` + (half ? '_' + half : '')); return v ? F.setDoc(r, { h, p, half: half || 0, at: Date.now(), by: auth.currentUser.uid, u: u || null }) : F.deleteDoc(r); },
    watchExcuses: (g, uid, cb) => { const c = F.collection(db, 'groups', g, 'excuses'); return F.onSnapshot(uid ? F.query(c, F.where('u', '==', uid)) : c, s => cb(snapMap(s)), () => cb(new Map())); },
    setExcuse: (g, h, p, u, reason, extra) => { const r = F.doc(db, 'groups', g, 'excuses', `h${h}_p${p}`); return reason ? F.setDoc(r, { h, p, u, reason, ...(extra || {}), at: Date.now() }) : F.deleteDoc(r); },
    watchRequests: (g, cb) => F.onSnapshot(F.collection(db, 'groups', g, 'requests'), s => cb(s.docs.map(d => ({ uid: d.id, ...d.data() }))), () => cb([])),
    getRequest: (g, uid) => F.getDoc(F.doc(db, 'groups', g, 'requests', uid)).then(s => s.exists() ? s.data() : null),
    sendRequest: (g, uid, d) => F.setDoc(F.doc(db, 'groups', g, 'requests', uid), d),
    delRequest: (g, uid) => F.deleteDoc(F.doc(db, 'groups', g, 'requests', uid)),
    getMe: uid => F.getDoc(F.doc(db, 'users', uid)).then(s => s.exists() ? s.data() : {}),
    saveMe: (uid, d) => F.setDoc(F.doc(db, 'users', uid), d, { merge: true }),
    async pushSupported() { try { const M = await import(B + 'firebase-messaging.js'); return await M.isSupported(); } catch { return false; } },
    async enablePush(uid, lang) {
      const M = await import(B + 'firebase-messaging.js');
      if (!(await M.isSupported())) return 'unsupported';
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') return 'denied';
      const reg = await navigator.serviceWorker.register('firebase-messaging-sw.js');
      const token = await M.getToken(M.getMessaging(app), { vapidKey: CFG.vapidKey, serviceWorkerRegistration: reg });
      if (!token) return 'denied';
      await F.setDoc(F.doc(db, 'users', uid), { tokens: F.arrayUnion(token), lang }, { merge: true });
      M.onMessage(M.getMessaging(app), p => toast((p.notification?.title || '') + ' — ' + (p.notification?.body || '')));
      return 'ok';
    },
    async listenPush() { try { const M = await import(B + 'firebase-messaging.js'); if (await M.isSupported()) M.onMessage(M.getMessaging(app), p => toast((p.notification?.title || '') + ' — ' + (p.notification?.body || ''))); } catch { } }
  };
}

/* ---------- состояние ---------- */
const S = { langSet: LANG_SET, be: null, user: null, ready: false, groups: null, gid: LS.get('gid', null), marks: new Map(), exc: new Map(), reqs: [], key: undefined,
  tab: 'home', viewH: null, onlyLeft: false, year: new Date().getFullYear(), me: {}, auth: 'login', join: {}, err: '' };
const isDevMail = () => !!S.user && (CFG.devEmails || []).map(x => x.toLowerCase()).includes((S.user.email || '').toLowerCase());
const isDev = () => !!S.user && (S.be?.mode === 'demo' || S.user.verified) && (CFG.devEmails || []).map(x => x.toLowerCase()).includes((S.user.email || '').toLowerCase());
const isAdm = g => !!g && !!S.user && (isDev() || g.admins.includes(S.user.uid));
const myPos = g => { if (!g || !S.user) return null; const i = g.members.findIndex(m => m.uid === S.user.uid || m.uid2 === S.user.uid); return i < 0 ? null : i + 1; };
const mySlots = g => { if (!g || !S.user) return []; const r = []; g.members.forEach((m, i) => { if (m.uid === S.user.uid || m.uid2 === S.user.uid) r.push(i + 1); }); return r; };
const myHalf = (g, p) => { const m = g?.members[p - 1]; if (!m || !isSplit(m) || !S.user) return 0; return m.uid2 === S.user.uid ? 2 : m.uid === S.user.uid ? 1 : 0; };
const normN = n => String(n || '').toLowerCase().replace(/[.,]/g, ' ').replace(/\s+/g, ' ').trim();
const halfOf = el => +(el?.dataset?.half || el?.closest?.('[data-half]')?.dataset?.half || 0) || myHalf(curGroup(), pOf(el));
const pOf = el => +(el?.dataset?.p || el?.closest?.('[data-p]')?.dataset?.p || 0) || S.actP || myPos(curGroup());
const curGroup = () => (S.groups || []).find(g => g.id === S.gid) || null;
const isDone = (h, p) => S.marks.has(`h${h}_p${p}`) || (S.marks.has(`h${h}_p${p}_1`) && S.marks.has(`h${h}_p${p}_2`));
const isHalf = (h, p, k) => S.marks.has(`h${h}_p${p}`) || S.marks.has(`h${h}_p${p}_${k}`);
const isSplit = m => !!m && /,/.test(m.name || '');
const halfName = (m, k) => (String(m.name).split(',')[k - 1] || '').trim();
const excOf = (h, p) => S.exc.get(`h${h}_p${p}`);
const cntDone = (g, h) => g.members.reduce((n, m, i) => n + (m.name && isDone(h, i + 1) ? 1 : 0), 0);
const regState = m => !m.name ? 'free' : isSplit(m) ? (m.uid && m.uid2 ? 'yes' : m.uid || m.uid2 ? 'half' : 'no') : (m.uid ? 'yes' : 'no');
const regCount = g => { let y = 0, n = 0; g.members.forEach(m => { const r = regState(m); if (r === 'yes') y++; else if (r === 'no' || r === 'half') n++; }); return { y, n }; };
const cntNamed = g => g.members.filter(m => m.name).length;
const REASONS = { haid: 'rHaid', ill: 'rIll', other: 'rOther' };

function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('show'), 2400); }
const fail = e => { console.error(e); toast(t('err')); };

function onGroups() {
  const ok = g => g && (myPos(g) || isAdm(g));
  if (!ok(curGroup())) S.gid = (S.groups.find(g => myPos(g)) || S.groups.find(g => isAdm(g)) || {}).id || null;
  LS.set('gid', S.gid); attach(); checkPending(); render();
}
function attach() {
  const g = curGroup(), key = g ? g.id + (isAdm(g) ? ':a' : ':m') : null;
  if (S.key === key) return;
  (S.un || []).forEach(f => f && f()); S.un = []; S.marks = new Map(); S.exc = new Map(); S.reqs = []; S.key = key; S.viewH = null;
  if (!g) return;
  S.un.push(S.be.watchMarks(g.id, m => { S.marks = m; render(); }));
  S.un.push(S.be.watchExcuses(g.id, isAdm(g) ? null : S.user.uid, x => { S.exc = x; render(); }));
  if (isAdm(g)) S.un.push(S.be.watchRequests(g.id, r => { S.reqs = r.sort((a, b) => (a.at || 0) - (b.at || 0)); render(); }));
}
async function checkPending() {
  const p = S.me.pending; if (!p || !S.user || !S.groups) return;
  const g = S.groups.find(x => x.id === p.gid);
  if (!g) { S.me.pending = null; S.be.saveMe(S.user.uid, { pending: null }); return render(); }
  if (myPos(g)) { S.me.pending = null; S.be.saveMe(S.user.uid, { pending: null }); S.gid = g.id; LS.set('gid', g.id); attach(); toast(t('approved')); return render(); }
  const r = await S.be.getRequest(g.id, S.user.uid).catch(() => undefined);
  if (r === null && S.me.pending) { S.declined = g.name; S.me.pending = null; S.be.saveMe(S.user.uid, { pending: null }); render(); }
}
async function init() {
  try { S.be = CFG.firebase ? await firebaseBE(CFG.firebase) : demoBE(); }
  catch (e) { console.error(e); S.be = demoBE(); }
  S.be.onAuth(u => {
    S.user = u; S.ready = true; S.groups = null; S.me = {}; S.declined = null; (S.un || []).forEach(f => f && f()); S.un = []; S.key = undefined;
    S.unG && S.unG(); S.unG = null; S.tab = 'home'; S.join = {};
    if (u) {
      if (S.be.pushSupported) S.be.pushSupported().then(ok => { if (!ok) { S.pushOk = false; render(); } else if (typeof Notification !== 'undefined' && Notification.permission === 'granted') S.be.enablePush(u.uid, L).then(r => { if (r === 'ok') { S.me.tokens = S.me.tokens?.length ? S.me.tokens : ['x']; render(); } }).catch(() => { }); });
      S.be.getMe(u.uid).then(m => { S.me = m || {}; checkPending(); render(); if (S.me.tokens?.length && S.be.listenPush) { S.be.listenPush(); if (S.me.lang !== L) S.be.saveMe(u.uid, { lang: L }).catch(() => { }); } }).catch(() => { });
      S.unG = S.be.watchGroups(gs => { S.groups = gs.map(x => normG(x.id, x)).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })); onGroups(); }, () => { S.groups = []; render(); });
    }
    render();
  });
}

/* ---------- графика ---------- */
const ART = `<svg class="art" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g fill="#fff">${[[30, 18, 1.2], [70, 40, .8], [112, 12, 1], [160, 30, .7], [210, 10, 1.1], [250, 38, .8], [300, 20, 1], [344, 44, .7], [372, 14, 1.2], [140, 52, .6], [230, 58, .6], [52, 62, .6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" opacity=".8"/>`).join('')}</g>
<path d="M336 22a14 14 0 1 0 12 22 11 11 0 1 1-12-22z" fill="#f3dcae"/>
<path d="M0 92 46 66 78 82 120 54 170 86 214 60 262 84 300 64 352 88 400 70V120H0z" fill="#5e3556" opacity=".75"/>
<path d="M0 104 60 86 110 100 160 84 220 102 280 88 340 104 400 92V120H0z" fill="#7d4a6c" opacity=".85"/>
<g fill="#f8f3f4"><path d="M0 112q100-10 200 0t200 0V120H0z"/></g>
<g fill="#3a2038"><rect x="64" y="92" width="5" height="18" rx="1"/><path d="M66.5 84l3 8h-6z"/><path d="M76 110v-9a12 12 0 0 1 24 0v9z"/><path d="M88 84v5" stroke="#3a2038" stroke-width="1.5"/><circle cx="88" cy="83" r="1.6"/></g>
</svg>`;
const LOGO = `<i><svg viewBox="0 0 26 26"><path d="M13 1.5l3.2 3.9 5-.7-.7 5 3.9 3.3-3.9 3.2.7 5-5-.7L13 24.5l-3.2-3.9-5 .7.7-5L1.6 13l3.9-3.3-.7-5 5 .7z" fill="#d9a752"/><path d="M9 10.2c1.4-.4 2.8-.3 4 .5 1.2-.8 2.6-.9 4-.5v6.6c-1.4-.4-2.8-.3-4 .5-1.2-.8-2.6-.9-4-.5z" fill="none" stroke="#2a1a2c" stroke-width="1.3" stroke-linejoin="round"/></svg></i>`;
const CK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const WA = '<svg viewBox="0 0 24 24"><path fill="#25D366" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/><path fill="#fff" d="M17.2 14.4c-.3-.1-1.7-.8-1.9-.9s-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.3 3.3 0 0 0-1 2.5 5.8 5.8 0 0 0 1.2 3 13 13 0 0 0 5 4.4c1.9.8 2.6.9 3.5.7a3 3 0 0 0 2-1.4 2.4 2.4 0 0 0 .2-1.4c-.1-.1-.3-.2-.7-.4z"/></svg>';
const TI = {
  home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
  group: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M15.8 14.6c2.4-.3 4.3 1.2 4.8 4.4"/>',
  stats: '<path d="M5 20V11M12 20V5M19 20v-6"/>',
  admin: '<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/>'
};
const initials = n => (String(n || '?').trim().split(/\s+/).filter(w => /^\p{L}/u.test(w)).map(w => w[0]).join('').slice(0, 2) || '?').toUpperCase();
function sky(size, inner) {
  return `<header class="sky ${size}"><div class="top"><div class="brand">${LOGO}<span>${esc(curGroup()?.name || t('app'))}</span></div>${S.user ? `<button class="av" data-act="acc" aria-label="${esc(t('acc'))}">${esc(initials(S.user.name || S.user.email))}</button>` : ''}</div>${inner}${ART}</header>`;
}

/* ---------- экраны ---------- */
function render() {
  if (S.editing) return;
  const a = $('#app');
  if (!S.langSet) { a.innerHTML = vLang(); return; }
  if (!S.ready || (S.user && S.groups === null)) { a.innerHTML = `<div class="spin">${esc(t('loading'))}</div>`; return; }
  if (!S.user) { a.innerHTML = vWelcome(); return; }
  const g = curGroup();
  const inAny = (S.groups || []).some(x => myPos(x));
  if (!g || S.joinMore || (!inAny && !S.skipJoin && S.groups.length && !S.me.pending)) { a.innerHTML = vJoin(); return; }
  if (pushGate(g)) { a.innerHTML = vPushGate(); return; }
  if (S.tab === 'admin' && !isAdm(g)) S.tab = 'home';
  a.innerHTML = ({ home: vHome, group: vGroup, stats: vStats, admin: vAdmin })[S.tab](g) + tabs(g);
}
function vLang() {
  return `<section class="langscr">${ART}<div class="lbox"><div class="llogo">${LOGO}</div><h1>Тилди тандаңыз</h1><p>Выберите язык</p>
    <button class="btn" data-act="pickl" data-l="ky">Кыргызча</button><button class="btn ghost" data-act="pickl" data-l="ru">Русский</button></div></section>`;
}
function langRow() { return `<div class="langs">${[['ru', 'Русский'], ['ky', 'Кыргызча']].map(([k, l]) => `<button data-act="lang" data-l="${k}" class="${L === k ? 'on' : ''}">${l}</button>`).join('')}</div>`; }

function vWelcome() {
  const reg = S.auth === 'reg';
  return `<header class="sky big"><div class="top"><div class="brand">${LOGO}<span>${esc(t('app'))}</span></div></div><h1>${esc(t('tagline'))}</h1>${ART}</header>
  <div class="wrap cols">
    <div class="card"><ul class="how"><li><i>1</i><span>${esc(t('how1'))}</span></li><li><i>2</i><span>${esc(t('how2'))}</span></li><li><i>3</i><span>${esc(t('how3'))}</span></li></ul></div>
    ${S.be.mode === 'demo' ? `<div class="demo"><p>${esc(t('demoNote'))}</p><div class="row"><button data-act="demo" data-u="demo-member">${esc(t('dMember'))}</button><button data-act="demo" data-u="demo-admin">${esc(t('dAdmin'))}</button><button data-act="demo" data-u="demo-new">${esc(t('dNew'))}</button></div></div>` : ''}
    <div class="card">
      <button class="btn line" data-act="google"><svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8A12 12 0 0 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 0 0 6.3 14.7z"/><path fill="#4CAF50" d="M24 44a20 20 0 0 0 13.5-5.2l-6.2-5.3A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4 5.5l6.2 5.3C37 39.2 44 34 44 24c0-1.2-.1-2.4-.4-3.5z"/></svg>${esc(t('google'))}</button>
      ${matchMedia('(display-mode: standalone)').matches || navigator.standalone ? `<p class="muted small" style="margin:8px 2px 0">${esc(t('gHint'))}</p>` : ''}
      <div class="or">${esc(t('or'))}</div>
      <form class="form" id="authf">
        ${reg ? `<input class="inp" name="n" autocomplete="name" placeholder="${esc(t('name'))}" required maxlength="60">` : ''}
        <input class="inp" name="e" type="email" autocomplete="email" placeholder="${esc(t('email'))}" required>
        <input class="inp" name="p" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" placeholder="${esc(t('pass'))}" required minlength="6">
        <div class="err">${esc(S.err)}</div>
        <button class="btn" type="submit">${esc(t(reg ? 'register' : 'login'))}</button>
      </form>
      <div class="center"><button class="link" data-act="authmode">${esc(t(reg ? 'toLogin' : 'toReg'))}</button>${reg ? '' : `<br><button class="link" data-act="forgot">${esc(t('forgot'))}</button>`}</div>
    </div>
    <div style="margin:6px 0 14px">${langRow()}</div>
    ${foot()}
  </div>`;
}
function foot() { const c = CFG.contact || {}; return c.phone || c.email ? `<p class="foot">${esc(t('contact'))}<br>${c.phone ? `<a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a>` : ''}${c.phone && c.email ? ' · ' : ''}${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}</p>` : ''; }

function vJoin() {
  const J = S.join, more = !!S.joinMore;
  const gs = S.groups.filter(g => !myPos(g));
  const head = sky('small', `<h2>${esc(t(more ? 'joinMoreS' : 'app'))}</h2>`);
  if (S.me.pending && !more) {
    const g = S.groups.find(x => x.id === S.me.pending.gid);
    return head + `<div class="wrap"><div class="card center"><div style="font-size:40px">⏳</div><h3 style="color:var(--ink);font-size:19px">${esc(t('pendingT'))}</h3><p class="muted">${esc(t('pending', g?.name || ''))}</p><button class="btn ghost" data-act="cancelreq">${esc(t('cancelReq'))}</button></div>${foot()}</div>`;
  }
  const anyAdm = S.groups.some(x => isAdm(x));
  let body = more ? `<button class="back" data-act="jcancel">${esc(t('back'))}</button>` : '';
  if (S.declined) body += `<div class="card excbox">${esc(t('declined', S.declined))}</div>`;
  if (isDevMail() && !isDev()) body += `<div class="card"><h3 style="color:var(--ink);font-size:17px">${esc(t('verT'))}</h3><p class="muted small">${esc(t('verS', S.user.email))}</p><button class="btn" data-act="google">${esc(t('google'))}</button><button class="btn ghost" data-act="sendver">${esc(t('verSend'))}</button><button class="btn line" data-act="reloaduser">${esc(t('verDone'))}</button></div>`;
  if (!S.groups.length) body += `<div class="card empty">${esc(t('noGroups'))}</div>` + (isDev() ? `<button class="btn" data-act="newg">＋ ${esc(t('newGroup'))}</button>` : '');
  else if (!gs.length) body += `<div class="card empty">${esc(t('allIn'))}</div>`;
  else if (!J.gid) {
    body += `<h3 style="margin:0 4px 4px;font-size:19px">${esc(t('pickGroup'))}</h3><p class="muted small" style="margin:0 4px 12px">${esc(t('pickGroupS'))}</p>` +
      gs.map(g => `<button class="choice" data-act="jg" data-g="${esc(g.id)}"><span class="ic">${esc(g.name.replace(/\D/g, '').slice(0, 2) || initials(g.name))}</span><span><b>${esc(g.name)}</b><small>${cntNamed(g)}/30</small></span></button>`).join('');
  } else {
    const g = S.groups.find(x => x.id === J.gid);
    const backBtn = gs.length > 1 || more ? `<button class="back" data-act="jback">${esc(t('back'))}</button>` : '';
    if (!J.newForm) {
      body += backBtn + `<h3 style="margin:0 4px 4px;font-size:19px">${esc(g.name)}</h3><p class="muted small" style="margin:0 4px 4px">${esc(t('pickName'))}</p><p class="muted small" style="margin:0 4px 12px">${esc(t('manyHint'))}</p><div class="list">` +
        g.members.map((m, i) => m.name ? `<div class="li"><span class="n">${i + 1}</span><span class="nm"><b>${esc(m.name)}</b></span>${(isSplit(m) ? m.uid && m.uid2 : m.uid) ? `<small class="muted">${esc(t('taken'))}</small>` : `<button class="btn ghost" style="width:auto;padding:8px 14px;font-size:14px" data-act="claim" data-p="${i + 1}">${esc(t('itsMe'))}</button>`}</div>` : '').join('') +
        `</div><button class="btn line" data-act="jnew">${esc(t('notInList'))}</button>`;
    } else {
      body += `<button class="back" data-act="jback">${esc(t('back'))}</button><div class="card"><h3 style="color:var(--ink);font-size:18px">${esc(g.name)}</h3><form class="form" id="joinf"><input class="inp" name="n" maxlength="60" required placeholder="${esc(t('yourName'))}" value="${esc(S.user.name || '')}"><button class="btn" type="submit">${esc(t('send'))}</button></form><p class="muted small">${esc(t('joinNote'))}</p></div>`;
    }
  }
  if (anyAdm && !more && !J.gid) body += `<div class="center"><button class="link" data-act="skipjoin">${esc(t('skipJoin'))}</button></div>`;
  return head + `<div class="wrap narrow">${body}${foot()}</div>`;
}

function pushGate(g) {
  if (S.be.mode !== 'firebase' || !CFG.vapidKey || S.pushSkip || !mySlots(g).length) return false;
  if (S.me.tokens?.length) return false;
  if (S.pushOk === false) return false; // браузер не поддерживает
  return true;
}
function vPushGate() {
  const iosBrowser = isIos() && !standalone();
  const denied = typeof Notification !== 'undefined' && Notification.permission === 'denied';
  const body = iosBrowser ? `<h3 style="color:var(--ink);font-size:20px;margin:0 0 10px">${esc(t('gateIosT'))}</h3><p style="white-space:pre-line">${esc(t('gateIos'))}</p>`
    : denied ? `<h3 style="color:var(--ink);font-size:20px;margin:0 0 10px">🔔 ${esc(t('gateT'))}</h3><p>${esc(t('gateDenied'))}</p><button class="btn" data-act="gatego">${esc(t('gateBtn'))}</button>`
    : `<h3 style="color:var(--ink);font-size:20px;margin:0 0 10px">🔔 ${esc(t('gateT'))}</h3><p>${esc(t('gateS'))}</p><button class="btn" data-act="gatego">${esc(t('gateBtn'))}</button>`;
  return `<section class="langscr">${ART}<div class="lbox" style="text-align:left;max-width:380px"><div class="llogo">${LOGO}</div>${body}<div class="center"><button class="link" data-act="gateskip">${esc(t('gateSkip'))}</button></div></div></section>`;
}
function vHome(g) {
  const h = curH(g), dl = daysLeft(g), done = cntDone(g, h), tot = cntNamed(g) || 30;
  const top = `<h1>${esc(t('hatmN', h))}</h1><div class="sub">${esc(fmt(startOf(g, h)))} — ${esc(fmt(endOf(g, h)))}</div><span class="pill${dl <= 2 ? ' gold' : ''}">${esc(dl === 1 ? t('lastDay') : t('daysLeft', dl))}</span>`;
  const slots = mySlots(g);
  const mineOne = p => {
    const hf = myHalf(g, p), m = g.members[p - 1], o = hf === 1 ? 2 : 1;
    const j = juzOf(p, h), d = hf ? isHalf(h, p, hf) : isDone(h, p), x = !d && excOf(h, p);
    const partner = hf ? `<div class="muted small" style="margin:-6px 0 12px">${esc(t('partner', halfName(m, o) || t(o === 1 ? 'half1' : 'half2'), isHalf(h, p, o) ? t('pRead') : t('pNot')))}</div>` : '';
    return `<div class="card mine" data-p="${p}" data-half="${hf}"><div class="lbl">${slots.length > 1 ? esc(t('slotN', p)) + ' · ' : ''}${esc(t('yourJuz'))}${hf ? ' · ' + esc(t(hf === 1 ? 'half1' : 'half2')) : ''}</div>
      <div class="disc${d ? ' done' : x ? ' exc' : ''}"><div><b>${j}</b><small>${hf ? esc(t(hf === 1 ? 'half1' : 'half2')) : esc(t('juzW'))}</small></div>${d ? `<span class="ck">${CK}</span>` : ''}</div>${partner}
      ${d ? `<button class="link" data-act="unread" data-p="${p}">${esc(t('undo'))}</button>`
        : x ? `<div class="excbox">${esc(t(REASONS[x.reason] || 'rOther'))}${x.end ? ' · ' + esc(t('untilD', fmt(parseD(x.end)))) : ''}${x.ok ? ' · ' + esc(t('canLater')) : ''}<br>${esc(x.ok ? t('willRead', fmt(parseD(x.end))) : t('cantSet', t(REASONS[x.reason] || 'rOther')))}${x.ok ? '' : `<br><button class="link" style="padding:6px 0" data-act="script" data-p="${p}">${esc(t('showScript'))}</button>`}</div><button class="btn" style="margin-top:12px" data-act="read" data-p="${p}">${esc(t('read'))}</button><button class="link" data-act="unexc" data-p="${p}">${esc(t('removeExc'))}</button>`
        : `<button class="btn" data-act="read" data-p="${p}">${CK.replace('<svg', '<svg width="20" height="20" style="stroke:#fff;stroke-width:2.6;fill:none"')}${esc(t('read'))}</button><button class="link" data-act="cant" data-p="${p}">${esc(t('cant'))}</button>`}
    </div>`;
  };
  const p = slots[0];
  const mine = slots.length ? slots.map(mineOne).join('') : `<div class="card mine"><p class="muted" style="margin:0 0 12px">${esc(t('notInGroup'))}</p>${isAdm(g) ? `<button class="btn" data-act="selfpick">${esc(t('findMe'))}</button>` : `<button class="btn ghost" data-act="joinmore">${esc(t('findMe'))}</button>`}</div>`;
  const prog = `<div class="card prog"><h3>${esc(t('groupProg'))}</h3><div class="row"><span class="num">${done}<small> / ${tot}</small></span><span class="muted small">${done >= tot ? '' : esc(t('left', tot - done))}</span></div><div class="bar"><i style="width:${Math.round(done / tot * 100)}%"></i></div>${done >= tot ? `<div class="small" style="color:var(--acc);font-weight:600">${esc(t('allDone'))}</div>` : ''}</div>`;
  const note = g.note.trim() ? `<div class="card note"><h3>${esc(t('note'))}</h3><p>${esc(g.note)}</p></div>` : '';
  const mineG = (S.groups || []).filter(x => myPos(x));
  const chips = mineG.length > 1 ? `<div class="gchips">${mineG.map(x => `<button data-act="pickg" data-g="${esc(x.id)}" class="${x.id === g.id ? 'on' : ''}">${esc(x.name)}</button>`).join('')}</div>` : '';
  const pg = S.me.pending && S.groups.find(x => x.id === S.me.pending.gid);
  const pend = pg ? `<div class="card excbox" style="margin-top:0">${esc(t('pendingShort', pg.name))} <button class="link" style="padding:4px" data-act="cancelreq">${esc(t('cancelReq'))}</button></div>` : '';
  const todo = slots.filter(q => !(myHalf(g, q) ? isHalf(h, q, myHalf(g, q)) : isDone(h, q)) && !excOf(h, q));
  const remind = todo.length && dl <= 3 ? `<div class="card remind${dl <= 1 ? ' urgent' : ''}">${esc(dl <= 1 ? t('remLast', todo.map(q => juzOf(q, h)).join(', ')) : t('rem3', dl, todo.map(q => juzOf(q, h)).join(', ')))}</div>` : '';
  const showPush = slots.length && S.be.mode === 'firebase' && CFG.vapidKey && !(typeof Notification !== 'undefined' && Notification.permission === 'granted' && S.me.tokens?.length);
  const pushCard = showPush ? `<div class="card"><h3>🔔 ${esc(t('pushT'))}</h3><p class="muted small" style="margin:-4px 0 10px">${esc(t('pushS'))}</p><button class="btn" data-act="push">${esc(t('pushT'))}</button></div>` : '';
  const anyPrev = [...S.marks.values()].some(m => m.h === h - 1);
  const miss = slots.filter(q => anyPrev && !(myHalf(g, q) ? isHalf(h - 1, q, myHalf(g, q)) : isDone(h - 1, q)) && !excOf(h - 1, q)).map(q => `<div class="card next late"><span class="chip">${juzOf(q, h - 1)}</span><div style="flex:1"><b class="small">${esc(t('remLate', juzOf(q, h - 1), h - 1))}</b></div><button class="btn ghost" style="width:auto;padding:9px 12px;font-size:14px" data-act="markh" data-h="${h - 1}" data-p="${q}">${esc(t('mark'))}</button></div>`).join('');
  const ahead = p ? `<div class="card"><h3>${esc(t('ahead'))}</h3><p class="muted small" style="margin:-4px 0 10px">${esc(t('aheadNote'))}</p>${[1, 2, 3, 4].flatMap(k => slots.map(p => [k, p])).map(([k, p]) => { const hh = h + k, hf = myHalf(g, p), d = hf ? isHalf(hh, p, hf) : isDone(hh, p); return `<div class="arow"><span class="chip">${juzOf(p, hh)}</span><div style="flex:1"><b>${esc(t('juz', juzOf(p, hh)))}</b><div class="muted small">${esc(t('hatmN', hh))} · ${esc(t('from', fmt(startOf(g, hh))))}</div></div><button class="abtn${d ? ' on' : ''}" data-act="markh" data-h="${hh}" data-p="${p}">${d ? CK + esc(t('marked')) : esc(t('mark'))}</button></div>`; }).join('')}</div>` : '';
  const next = p ? `<div class="card next"><span class="chip">${juzOf(p, h + 1)}</span><div><b>${esc(t('next'))}</b><div class="muted small">${esc(t('from', fmt(startOf(g, h + 1))))}</div></div></div>` : '';
  const wa = safeUrl(g.wa) ? `<a class="btn wa" href="${esc(safeUrl(g.wa))}" target="_blank" rel="noopener">${WA}<span>${esc(t('waGroup'))}</span>›</a>` : '';
  return sky('big', chips + top) + `<div class="wrap cols">${pend}${remind}${miss}${mine}${prog}${note}${pushCard}${ahead}${wa}</div>`;
}

function vGroup(g) {
  const ch = curH(g), h = S.viewH ?? ch, adm = isAdm(g), mine = mySlots(g), done = cntDone(g, h);
  const rows = g.members.map((m, i) => {
    const p = i + 1; if (!m.name) return '';
    const d = isDone(h, p), x = !d && excOf(h, p);
    if (S.onlyLeft && d) return '';
    const hd = !d && isSplit(m) && (isHalf(h, p, 1) || isHalf(h, p, 2));
    const st = d ? `<span class="st ok">${CK}</span>` : hd ? '<span class="st x" style="background:var(--gold2);border-color:var(--gold)">½</span>' : x ? `<span class="st x" title="${esc(t(REASONS[x.reason] || 'rOther'))}">–</span>` : '<span class="st"></span>';
    const sub = x && adm ? `<small>${esc(t(REASONS[x.reason] || 'rOther'))}${x.end ? ' · ' + esc(t('untilD', fmt(parseD(x.end)))) : ''} · ${esc(x.ok ? t('canLater') : t('needSub'))}</small>` : x ? `<small>${esc(t(REASONS[x.reason] || 'rOther'))}</small>` : '';
    const inner = `<span class="n">${p}</span><span class="nm"><b>${esc(m.name)}</b>${sub}</span>${mine.includes(p) ? `<span class="tag a">${esc(t('you'))}</span>` : ''}<span class="j">${juzOf(p, h)}</span>${st}`;
    return adm ? `<button class="li${mine.includes(p) ? ' me' : ''}" data-act="tog" data-p="${p}" data-h="${h}">${inner}</button>` : `<div class="li${mine.includes(p) ? ' me' : ''}">${inner}</div>`;
  }).join('');
  const top = `<h2>${esc(t('tGroup'))}</h2><div class="sub">${done} / ${cntNamed(g) || 30}</div>`;
  return sky('small', top) + `<div class="wrap narrow">
    <div class="hnav"><button data-act="hprev" aria-label="‹">‹</button><div><b>${esc(t('hatmN', h))}</b><small class="muted">${esc(fmt(startOf(g, h)))} — ${esc(fmt(endOf(g, h)))}${h === ch ? ' · ' + esc(t('current')) : ''}</small></div><button data-act="hnext" aria-label="›" ${h >= ch + 4 ? 'disabled' : ''}>›</button></div>
    <div class="seg"><button data-act="flt" data-v="0" class="${S.onlyLeft ? '' : 'on'}">${esc(t('all'))}</button><button data-act="flt" data-v="1" class="${S.onlyLeft ? 'on' : ''}">${esc(t('notYet'))} · ${(cntNamed(g) || 30) - done}</button></div>
    <div class="list">${rows || `<div class="empty">${esc(t('nobodyLeft'))}</div>`}</div>
    ${adm ? `<p class="muted small center">${esc(t('tapHint'))}</p>` : ''}
  </div>`;
}

function vStats(g) {
  const y = S.year, ch = curH(g), p = myPos(g), uid = S.user.uid;
  const hs = [...S.marks.values()].map(m => m.h).filter(Number.isFinite);
  const minH = Math.min(g.baseH, ...hs);
  const list = []; for (let h = Math.min(ch, Math.max(...hs, ch)); h >= minH; h--) if (startOf(g, h).getFullYear() === y) list.push(h);
  const mineMarks = [...S.marks.values()].filter(m => list.includes(m.h) && (m.u ? m.u === uid : p && m.p === p));
  const tot = cntNamed(g) || 30;
  const full = list.filter(h => cntDone(g, h) >= tot).length, sum = list.reduce((n, h) => n + cntDone(g, h), 0);
  const hasPrev = minH < ch && startOf(g, minH).getFullYear() < y;
  const top = `<h2>${esc(t('tStats'))}</h2><div class="sub">${y}</div>`;
  return sky('small', top) + `<div class="wrap narrow">
    <div class="hnav"><button data-act="yprev" ${hasPrev ? '' : 'disabled'}>‹</button><div><b>${y}</b></div><button data-act="ynext" ${y >= new Date().getFullYear() ? 'disabled' : ''}>›</button></div>
    ${list.length ? `${p ? `<h3 class="muted small" style="margin:4px 4px 8px">${esc(t('myRes', y))}</h3><div class="grid2"><div class="stat"><b>${mineMarks.length}</b><span>${esc(t('juzRead'))}</span></div><div class="stat"><b>${new Set(mineMarks.map(m => m.h)).size}</b><span>${esc(t('hatmsWith'))}</span></div></div>` : ''}
    <h3 class="muted small" style="margin:4px 4px 8px">${esc(t('grpRes', y))}</h3>
    <div class="grid2"><div class="stat"><b>${full}</b><span>${esc(t('hatmsDone'))}</span></div><div class="stat"><b>${sum}</b><span>${esc(t('totalJuz'))}</span></div></div>
    <h3 class="muted small" style="margin:4px 4px 8px">${esc(t('byHatm'))}</h3>
    <div class="list">${list.map(h => { const c = cntDone(g, h); return `<div class="hrow${c >= tot ? ' full' : ''}"><span class="t">№${h}<small>${esc(fmt(startOf(g, h)))}</small></span><span class="bar"><i style="width:${Math.round(c / tot * 100)}%"></i></span><span class="c">${c}/${tot}</span></div>`; }).join('')}</div>`
      : `<div class="card empty">${esc(t('noData'))}</div>`}
  </div>`;
}

function vAdmin(g) {
  const h = curH(g);
  const reqs = S.reqs.length ? `<div class="list">${S.reqs.map(r => `<div class="li" style="flex-wrap:wrap"><span class="nm"><b>${esc(r.name)}</b><small>${r.p ? esc(t('saysIs', (r.ps && r.ps.length ? r.ps : [r.p]).join(', ')) + ' · ' + (g.members[r.p - 1]?.name || '') + (r.half ? ' · ' + t(r.half === 1 ? 'half1' : 'half2') : '')) : esc(t('newbie'))}${r.email ? ' · ' + esc(r.email) : ''}</small></span><span style="display:flex;gap:6px"><button class="btn" style="width:auto;padding:8px 14px;font-size:14px" data-act="appr" data-u="${esc(r.uid)}">${esc(t('approve'))}</button><button class="btn ghost" style="width:auto;padding:8px 12px;font-size:14px" data-act="decl" data-u="${esc(r.uid)}">✕</button></span></div>`).join('')}</div>` : '';
  const dev = isDev() ? `<h3 class="muted small" style="margin:16px 4px 8px">${esc(t('allGroups'))}</h3><div class="list">${S.groups.map(x => `<button class="li" data-act="pickg" data-g="${esc(x.id)}"><span class="nm"><b>${esc(x.name)}</b><small>${esc(t('regOf', regCount(x).y, cntNamed(x)))}</small></span>${x.id === g.id ? `<span class="tag a">✓</span>` : ''}</button>`).join('')}<button class="li" data-act="newg"><span class="nm"><b style="color:var(--acc)">＋ ${esc(t('newGroup'))}</b></span></button></div>` : '';
  return sky('small', `<h2>${esc(t('tAdmin'))}</h2><button class="pill" data-act="settings" style="color:#fff">${esc(t('hatmN', h))} ✎</button>`) + `<div class="wrap cols">
    ${reqs ? `<h3 class="muted small" style="margin:4px 4px 8px">${esc(t('reqs'))} · ${S.reqs.length}</h3>${reqs}` : ''}
    <div class="card${daysLeft(g) <= 3 ? ' remind' : ''}"><h3>${esc(t('remT'))}</h3><p class="muted small" style="margin:-4px 0 10px">${esc(t('remS'))}</p><button class="btn" data-act="remlist">${esc(t('remT'))}</button></div>
    <div class="card"><h3>${esc(t('copyT'))}</h3>
      <button class="btn" data-act="list" data-w="cur">${esc(t('copyCur'))}</button>
      <button class="btn ghost" data-act="list" data-w="next">${esc(t('copyNext'))}</button></div>
    <h3 class="muted small" style="margin:16px 4px 8px">${esc(t('members'))}</h3>
    ${(() => { const rc = regCount(g), f = S.regF || 'all'; return `<div class="seg"><button data-act="regf" data-v="all" class="${f === 'all' ? 'on' : ''}">${esc(t('regAll'))}</button><button data-act="regf" data-v="yes" class="${f === 'yes' ? 'on' : ''}">${esc(t('regYes'))} · ${rc.y}</button><button data-act="regf" data-v="no" class="${f === 'no' ? 'on' : ''}">${esc(t('regNo'))} · ${rc.n}</button></div>${f === 'no' && rc.n ? `<button class="btn ghost" style="margin-bottom:10px" data-act="reglist">${esc(t('regCopy'))}</button>` : ''}`; })()}
    <div class="list">${g.members.map((m, i) => { const r = regState(m), f = S.regF || 'all'; if (f === 'yes' && r !== 'yes') return ''; if (f === 'no' && !(r === 'no' || r === 'half')) return ''; return `<button class="li" data-act="mem" data-p="${i + 1}"><span class="n">${i + 1}</span><span class="nm"><b>${esc(m.name || '—')}${m.uid && g.admins.includes(m.uid) ? ` <span class="tag a">${esc(t('admin'))}</span>` : ''}</b><small>${!m.name ? esc(t('free')) : r === 'half' ? esc(t('regHalf')) : esc(r === 'yes' ? t('inApp') : t('notInApp'))}</small></span>${r === 'yes' ? '<span class="st ok" style="width:22px;height:22px">' + CK + '</span>' : ''}<span class="muted">›</span></button>`; }).join('')}</div>
    <button class="btn ghost" data-act="bulk">${esc(t('bulk'))}</button>
    <div class="card"><h3>${esc(t('lang'))}</h3>${langRow()}</div>
    <button class="btn line" style="margin-top:8px" data-act="settings">${esc(t('settings'))}</button>
    ${dev}
  </div>`;
}
function tabs(g) {
  const ts = [['home', 'tHome'], ['group', 'tGroup'], ['stats', 'tStats']].concat(isAdm(g) ? [['admin', 'tAdmin']] : []);
  return `<nav class="tabs">${ts.map(([k, l]) => `<button data-act="tab" data-t="${k}" class="${S.tab === k ? 'on' : ''}"><svg viewBox="0 0 24 24">${TI[k]}</svg>${esc(t(l))}${k === 'admin' && S.reqs.length ? `<span class="dot">${S.reqs.length}</span>` : ''}</button>`).join('')}</nav>`;
}

/* ---------- окна ---------- */
function sheet(html) { const s = $('#sheet'); s.innerHTML = `<div class="sh" role="dialog"><div class="grip"></div>${html}</div>`; s.hidden = false; }
const sclose = () => { const s = $('#sheet'); s.hidden = true; s.innerHTML = ''; S.editing = false; render(); };
function listText(g, h, marks) {
  const head = t('listHead', g.name, h, fmt(startOf(g, h)), fmt(endOf(g, h)));
  return head + '\n\n' + g.members.map((m, i) => m.name ? `${i + 1}. ${m.name} — ${t('juz', juzOf(i + 1, h))}${marks && isDone(h, i + 1) ? ' ✅' : ''}` : '').filter(Boolean).join('\n') + '\n\n' + t('listFoot');
}
async function copyText(s) {
  try { await navigator.clipboard.writeText(s); }
  catch { const ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
  toast(t('copied'));
}

/* ---------- действия ---------- */
const A = {
  pickl(el) { L = el.dataset.l; LS.set('lang', L); S.langSet = true; document.documentElement.lang = L; render(); instLater(); },
  inst() { if (S.bip) { S.bip.prompt(); S.bip.userChoice.finally(() => { S.bip = null; }); sclose(); } },
  instok() { LS.set('instSeen', 1); sclose(); },
  instshow() { sclose(); setTimeout(instSheet, 50); },
  lang(el) { L = el.dataset.l; LS.set('lang', L); document.documentElement.lang = L === 'ky' ? 'ky' : L; document.title = t('app'); if (!$('#sheet').hidden) A.acc(); render(); },
  demo(el) { S.be.demoAs(el.dataset.u); },
  async google() { try { S.err = ''; await S.be.google(); } catch (e) { console.error(e); if (!['auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(e.code)) { S.err = t('gFail') + ' (' + (e.code || e.message || '') + ')'; render(); } } },
  authmode() { S.auth = S.auth === 'reg' ? 'login' : 'reg'; S.err = ''; render(); },
  async forgot() {
    const e = $('#authf [name=e]')?.value.trim();
    if (!e) { S.err = t('errEmail'); return render(); }
    try { await S.be.reset(e); toast(t('resetSent')); } catch (x) { S.err = t('errEmail'); render(); }
  },
  acc() {
    const g = curGroup(), mine = (S.groups || []).filter(x => myPos(x));
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(S.user.name || t('acc'))}</h3><p class="muted small" style="margin:0 0 16px">${esc(S.user.email || '')}${S.be.mode === 'demo' ? ' · demo' : ''}</p>
      ${mine.length > 1 ? `<label class="f">${esc(t('myGroups'))}</label><div class="list" style="margin-top:10px">${mine.map(x => `<button class="li" data-act="pickg" data-g="${esc(x.id)}"><span class="nm"><b>${esc(x.name)}</b></span>${x.id === g?.id ? '<span class="tag a">✓</span>' : ''}</button>`).join('')}</div>` : ''}
      ${S.be.mode === 'firebase' && CFG.vapidKey ? `<button class="btn ghost" style="margin-bottom:8px" data-act="push">🔔 ${esc(t('pushT'))}</button>` : ''}
      <button class="btn ghost" style="margin-bottom:14px" data-act="joinmore">＋ ${esc(t('joinMore'))}</button>
      <label class="f">${esc(t('lang'))}</label><div style="margin:10px 0 16px">${langRow()}</div>
      ${standalone() ? '' : `<button class="btn ghost" data-act="instshow">${esc(t('instAcc'))}</button>`}<button class="btn line" data-act="logout">${esc(t('logout'))}</button>${foot()}`);
  },
  close: sclose,
  async logout() { sclose(); await S.be.logout(); },
  tab(el) { S.tab = el.dataset.t; S.viewH = null; render(); window.scrollTo(0, 0); },
  // присоединение
  async sendver() { try { await S.be.verify(); toast(t('verSent')); } catch (e) { fail(e); } },
  async reloaduser() { try { await S.be.reload(); if (!S.user.verified) toast(t('verNo')); onGroups(); } catch (e) { fail(e); } },
  jg(el) { S.join = { gid: el.dataset.g }; S.declined = null; render(); window.scrollTo(0, 0); },
  jnew() { S.join.newForm = true; render(); },
  jback() { const J = S.join; if (J.newForm) J.newForm = false; else S.join = {}; render(); },
  async push() {
    const iosBrowser = isIos() && !standalone();
    if (iosBrowser) { sheet(`<button class="x" data-act="close">✕</button><h3>🔔 ${esc(t('pushT'))}</h3><p>${esc(t('pushIos'))}</p><button class="btn" data-act="close">${esc(t('ok'))}</button>`); return; }
    try {
      const r = await S.be.enablePush(S.user.uid, L);
      if (r === 'ok') { S.me.tokens = ['x']; LS.set('pushHide', 1); sclose(); toast(t('pushOn')); render(); }
      else toast(t(r === 'unsupported' ? 'pushNo' : 'pushOff'));
    } catch (e) { console.error(e); toast(t('pushOff')); }
  },
  async gatego() {
    try {
      const r = await S.be.enablePush(S.user.uid, L);
      if (r === 'ok') { S.me.tokens = ['x']; toast(t('pushOn')); render(); }
      else if (r === 'unsupported') { S.pushOk = false; toast(t('pushNo')); render(); }
      else { render(); toast(t('pushOff')); }
    } catch (e) { console.error(e); toast(t('pushOff')); }
  },
  gateskip() { S.pushSkip = true; render(); },
  pushhide() { LS.set('pushHide', 1); render(); },
  skipjoin() { S.skipJoin = true; render(); },
  jcancel() { S.joinMore = false; S.join = {}; render(); },
  joinmore() { sclose(); S.joinMore = true; S.join = {}; render(); window.scrollTo(0, 0); },
  async markh(el) { const g = curGroup(), p = pOf(el), h = +el.dataset.h, hf = myHalf(g, p); try { await S.be.setMark(g.id, h, p, !(hf ? S.marks.has(`h${h}_p${p}_${hf}`) : isDone(h, p)), S.user.uid, hf); } catch (e) { fail(e); } },
  async claim(el) {
    const g = S.groups.find(x => x.id === S.join.gid), p = +el.dataset.p, m0 = g.members[p - 1], nm = normN(m0.name);
    let half = +el.dataset.half || 0;
    if (isSplit(m0) && !half) {
      const opts = [1, 2].filter(k => !(k === 1 ? m0.uid : m0.uid2));
      sheet(`<button class="x" data-act="close">✕</button><h3>${esc(m0.name)}</h3><p class="muted small">${esc(t('halfQ'))}</p><div class="form">${opts.map(k => `<button class="btn ghost" data-act="claim" data-p="${p}" data-half="${k}">${esc(t(k === 1 ? 'half1' : 'half2'))} — ${esc(halfName(m0, k))}</button>`).join('')}</div>`);
      return;
    }
    if (!$('#sheet').hidden) sclose();
    const free = m => half ? !(half === 1 ? m.uid : m.uid2) : !m.uid;
    const ps = g.members.map((m, i) => free(m) && normN(m.name) === nm ? i + 1 : 0).filter(Boolean);
    if (isAdm(g)) {
      const uid = S.user.uid, members = g.members.map((x, i) => !ps.includes(i + 1) ? x : half === 2 ? { ...x, uid2: uid } : { ...x, uid });
      try { await S.be.updateGroup(g.id, { members, memberUids: [...new Set([...g.memberUids, uid])] }); S.gid = g.id; LS.set('gid', g.id); S.joinMore = false; S.join = {}; attach(); toast(t('linked')); render(); } catch (e) { fail(e); }
      return;
    }
    await sendReq(g, half ? halfName(m0, half) : m0.name, p, ps, half);
  },
  async cancelreq() { const p = S.me.pending; try { await S.be.delRequest(p.gid, S.user.uid); } catch { } S.me.pending = null; await S.be.saveMe(S.user.uid, { pending: null }).catch(() => { }); S.join = {}; render(); },
  // отметки
  async read(el) { const g = curGroup(), p = pOf(el), h = curH(g); try { await S.be.setMark(g.id, h, p, true, S.user.uid, myHalf(g, p)); if (excOf(h, p)) await S.be.setExcuse(g.id, h, p, S.user.uid, null); toast(t('doneMsg')); } catch (e) { fail(e); } },
  async unread(el) { const g = curGroup(), p = pOf(el); try { await S.be.setMark(g.id, curH(g), p, false, null, myHalf(g, p)); if (myHalf(g, p)) await S.be.setMark(g.id, curH(g), p, false); } catch (e) { fail(e); } },
  cant(el) { S.actP = pOf(el); sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('cantT'))}</h3><p class="muted small">${esc(t('cantNote'))}</p><div class="form" style="margin-top:12px">${Object.entries(REASONS).map(([k, l]) => `<button class="btn ghost" data-act="setexc" data-r="${k}">${esc(t(l))}</button>`).join('')}</div>`); },
  setexc(el) {
    const r = el.dataset.r, g = curGroup(), h = curH(g);
    S.exf = { r };
    if (r === 'haid' || r === 'ill') {
      const min = iso(today()), max = iso(new Date(today().getTime() + 30 * DAY));
      sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t(REASONS[r]))}</h3><p class="muted small">${esc(t('endQ'))}</p><div class="form"><input class="inp" type="date" id="exend" min="${min}" max="${max}" value="${iso(new Date(today().getTime() + 5 * DAY))}"><small class="muted">${esc(t('endHint'))}</small><button class="btn" data-act="exnext">${esc(t('next2'))}</button></div>`);
    } else exSave(false);
  },
  exnext() {
    const v = $('#exend')?.value; if (!v) return;
    const g = curGroup(), h = curH(g), end = parseD(v), pe = endOf(g, h);
    S.exf.end = v;
    const left = Math.round((pe - end) / DAY);
    if (left <= 0) { sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('scriptT'))}</h3><p class="muted small">${esc(t('leftNone', fmt(pe)))}</p><button class="btn" data-act="exno">${esc(t('next2'))}</button>`); return; }
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t(REASONS[S.exf.r]))} · ${esc(t('untilD', fmt(end)))}</h3><p>${esc(t('leftQ', left, fmt(pe)))}</p><div class="form"><button class="btn" data-act="exyes">${esc(t('yesCan'))}</button><button class="btn ghost" data-act="exno">${esc(t('noCan'))}</button></div>`);
  },
  exyes() { exSave(true); },
  exno() { exSave(false); },
  script(el) { S.actP = pOf(el); const g = curGroup(), x = excOf(curH(g), S.actP); showScript(x?.reason || 'other'); },
  cpscript() { copyText(S.scriptTxt || ''); },
  async unexc(el) { const g = curGroup(); try { await S.be.setExcuse(g.id, curH(g), pOf(el), S.user.uid, null); } catch (e) { fail(e); } },
  tog(el) { S.memP = +el.dataset.p; memSheet(); },
  async memtog(el) {
    const g = curGroup(), p = S.memP, h = +el.dataset.h, hf = +el.dataset.half || 0, m = g.members[p - 1];
    const on = hf ? S.marks.has(`h${h}_p${p}_${hf}`) || S.marks.has(`h${h}_p${p}`) : isDone(h, p);
    try {
      if (hf) {
        if (on && S.marks.has(`h${h}_p${p}`)) { await S.be.setMark(g.id, h, p, false); await S.be.setMark(g.id, h, p, true, (hf === 1 ? m.uid2 : m.uid) || null, hf === 1 ? 2 : 1); }
        else await S.be.setMark(g.id, h, p, !on, (hf === 1 ? m.uid : m.uid2) || null, hf);
      } else {
        await S.be.setMark(g.id, h, p, !on, m.uid || null);
        if (on) { await S.be.setMark(g.id, h, p, false, null, 1); await S.be.setMark(g.id, h, p, false, null, 2); }
      }
    } catch (e) { fail(e); }
    setTimeout(memSheet, 120);
  },
  hprev() { const g = curGroup(); S.viewH = (S.viewH ?? curH(g)) - 1; render(); },
  hnext() { const g = curGroup(); S.viewH = Math.min(curH(g) + 4, (S.viewH ?? curH(g)) + 1); render(); },
  flt(el) { S.onlyLeft = el.dataset.v === '1'; render(); },
  yprev() { S.year--; render(); }, ynext() { S.year++; render(); },
  // админ
  list(el) {
    const g = curGroup(), cur = el.dataset.w === 'cur', h = curH(g) + (cur ? 0 : 1), txt = listText(g, h, cur);
    S.listTxt = txt; S.listImg = { h, cur };
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t(cur ? 'copyCur' : 'copyNext'))}</h3><button class="btn gold" style="margin:10px 0 0" data-act="listimg">🖼 ${esc(t('asImg'))}</button><p class="muted small" style="margin:6px 2px 0">${esc(t('asImgS'))}</p><textarea class="inp" readonly style="min-height:260px;font-size:14px;margin:10px 0">${esc(txt)}</textarea><button class="btn" data-act="cplist">${esc(t('copy'))}</button><a class="btn wa" style="margin-top:8px" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}<span>${esc(t('sendWa'))}</span>›</a>`);
  },
  regf(el) { S.regF = el.dataset.v; render(); },
  reglist() {
    const g = curGroup(), rows = [];
    g.members.forEach((m, i) => { const r = regState(m); if (r === 'no') rows.push(`${i + 1}. ${m.name}`); else if (r === 'half') [1, 2].forEach(k => { if (!(k === 1 ? m.uid : m.uid2)) rows.push(`${i + 1}. ${halfName(m, k)}`); }); });
    const txt = rows.length ? [t('regMsg', g.name), ...rows, '', t('regFoot'), location.origin + location.pathname].join('\n') : t('regNone');
    S.listTxt = txt;
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('regCopy'))}</h3><textarea class="inp" readonly style="min-height:280px;font-size:14px;margin:10px 0">${esc(txt)}</textarea><button class="btn" data-act="cplist">${esc(t('copy'))}</button><a class="btn wa" style="margin-top:8px" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}<span>${esc(t('sendGroup'))}</span>›</a>`);
  },
  remlist() {
    const g = curGroup(), h = curH(g), dl = daysLeft(g);
    const rows = []; let left = 0;
    g.members.forEach((m, i) => {
      const p = i + 1; if (!m.name) return;
      const j = t('juz', juzOf(p, h)), d = isDone(h, p), x = !d && excOf(h, p);
      if (isSplit(m) && !d) {
        [1, 2].forEach(k => { const ok = isHalf(h, p, k); if (!ok) left++; rows.push(`${p}. ${halfName(m, k)} — ${j} (${t(k === 1 ? 'half1' : 'half2')})${ok ? ' ✅' : ''}`); });
        return;
      }
      if (!d) left++;
      rows.push(`${p}. ${m.name} — ${j}${d ? ' ✅' : x && !x.ok ? ' — ' + t('remSubShort') : ''}`);
    });
    const head = dl <= 1 ? t('remLastMsg', h) : t('remMsg', h, dl, fmt(endOf(g, h)));
    const txt = !left ? t('remNone') : [head, '', ...rows, '', t('remFoot'), location.origin + location.pathname].join('\n');
    S.listTxt = txt;
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('remT'))}</h3><textarea class="inp" readonly style="min-height:280px;font-size:14px;margin:10px 0">${esc(txt)}</textarea><button class="btn" data-act="cplist">${esc(t('copy'))}</button><a class="btn wa" style="margin-top:8px" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}<span>${esc(t('sendGroup'))}</span>›</a>`);
  },
  async listimg() {
    const g = curGroup(), { h, cur } = S.listImg || { h: curH(g), cur: true };
    try {
      const blob = await tableImage(g, h, cur);
      const file = new File([blob], `hatm-${h}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
      const url = URL.createObjectURL(blob);
      sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('asImg'))}</h3><img src="${url}" alt="" style="width:100%;border-radius:14px;margin:10px 0;box-shadow:var(--sh)"><p class="muted small">${esc(t('imgSave'))}</p><a class="btn" href="${url}" download="hatm-${h}.png">${esc(t('imgDl'))}</a>`);
    } catch (e) { if (e && e.name === 'AbortError') return; fail(e); }
  },
  cplist() { copyText(S.listTxt || ''); },
  async appr(el) {
    const g = curGroup(), r = S.reqs.find(x => x.uid === el.dataset.u); if (!r) return;
    const ps = (Array.isArray(r.ps) && r.ps.length ? r.ps : r.p ? [r.p] : []).filter(q => g.members[q - 1] && !(r.half === 2 ? g.members[q - 1].uid2 : g.members[q - 1].uid));
    if (ps.length) return place(g, r, ps);
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('pickSlot', r.name))}</h3><div class="list" style="margin-top:12px">${g.members.map((m, i) => m.uid ? '' : `<button class="li" data-act="place" data-u="${esc(r.uid)}" data-p="${i + 1}"><span class="n">${i + 1}</span><span class="nm"><b>${m.name ? esc(t('replaces', m.name)) : esc(t('free'))}</b><small>${esc(t('juz', juzOf(i + 1, curH(g))))}</small></span>›</button>`).join('')}</div>`);
  },
  async place(el) { const g = curGroup(), r = S.reqs.find(x => x.uid === el.dataset.u); sclose(); if (r) await place(g, r, +el.dataset.p); },
  async decl(el) { try { await S.be.delRequest(curGroup().id, el.dataset.u); } catch (e) { fail(e); } },
  selfpick() {
    const g = curGroup();
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('pickMe'))}</h3><div class="list" style="margin-top:12px">${g.members.map((m, i) => m.name && (isSplit(m) ? !(m.uid && m.uid2) : !m.uid) ? `<button class="li" data-act="selflink" data-p="${i + 1}"><span class="n">${i + 1}</span><span class="nm"><b>${esc(m.name)}</b><small>${esc(t('juz', juzOf(i + 1, curH(g))))}</small></span>›</button>` : '').join('')}</div>`);
  },
  async selflink(el) {
    const g = curGroup(), p = +el.dataset.p, m0 = g.members[p - 1], uid = S.user.uid;
    let half = +el.dataset.half || 0;
    if (isSplit(m0) && !half) {
      const opts = [1, 2].filter(k => !(k === 1 ? m0.uid : m0.uid2));
      sheet(`<button class="x" data-act="close">✕</button><h3>${esc(m0.name)}</h3><p class="muted small">${esc(t('halfQ'))}</p><div class="form">${opts.map(k => `<button class="btn ghost" data-act="selflink" data-p="${p}" data-half="${k}">${esc(t(k === 1 ? 'half1' : 'half2'))} — ${esc(halfName(m0, k))}</button>`).join('')}</div>`);
      return;
    }
    const nm = normN(m0.name);
    const free = m => half ? !(half === 1 ? m.uid : m.uid2) : !m.uid;
    const ps = g.members.map((m, i) => free(m) && normN(m.name) === nm ? i + 1 : 0).filter(Boolean);
    const members = g.members.map((x, i) => !ps.includes(i + 1) ? x : half === 2 ? { ...x, uid2: uid } : { ...x, uid });
    sclose();
    try { await S.be.updateGroup(g.id, { members, memberUids: [...new Set([...g.memberUids, uid])] }); toast(t('linked')); } catch (e) { fail(e); }
  },
  mem(el) {
    const g = curGroup(), p = +el.dataset.p, m = g.members[p - 1], isA = m.uid && g.admins.includes(m.uid);
    S.editP = p;
    sheet(`<button class="x" data-act="close">✕</button><h3>№${p} · ${esc(t('juz', juzOf(p, curH(g))))}</h3><p class="muted small">${m.name ? esc(m.uid ? t('inApp') : t('notInApp')) : esc(t('free'))}</p>
      <form class="form" id="memf"><input class="inp" name="n" maxlength="60" value="${esc(m.name)}" placeholder="${esc(t('name'))}"><button class="btn" type="submit">${esc(t('save'))}</button></form>
      ${m.uid || m.uid2 ? `<button class="btn ghost" style="margin-top:8px" data-act="adm">${esc(t(isA ? 'unAdm' : 'makeAdm'))}</button><button class="btn line" data-act="unlink">${esc(t('unlink'))}</button>` : ''}
      ${m.name ? `<button class="btn line" style="margin-top:8px;color:#b23a48" data-act="clr">${esc(t('clear'))}</button>` : ''}`);
  },
  async adm() { const g = curGroup(), m = g.members[S.editP - 1]; const admins = g.admins.includes(m.uid) ? g.admins.filter(u => u !== m.uid) : [...g.admins, m.uid]; sclose(); await S.be.updateGroup(g.id, { admins }).catch(fail); },
  async unlink() { const g = curGroup(), m = g.members[S.editP - 1], uid = m.uid; const u2 = m.uid2; const members = g.members.map((x, i) => i === S.editP - 1 ? { name: x.name, uid: null, uid2: null } : x); sclose(); await S.be.updateGroup(g.id, { members, memberUids: g.memberUids.filter(u => u !== uid && u !== u2), admins: g.admins.filter(u => u !== uid) }).catch(fail); },
  async clr() { const g = curGroup(), uid = g.members[S.editP - 1].uid; const members = g.members.map((x, i) => i === S.editP - 1 ? { name: '', uid: null, uid2: null } : x); sclose(); await S.be.updateGroup(g.id, { members, memberUids: g.memberUids.filter(u => u !== uid), admins: g.admins.filter(u => u !== uid) }).catch(fail); },
  bulk() {
    const g = curGroup(); S.editing = true;
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('bulk'))}</h3><p class="muted small">${esc(t('bulkS'))}</p><form class="form" id="bulkf"><textarea class="inp" name="t" style="min-height:300px;font-size:15px">${esc(g.members.map(m => m.name).join('\n').replace(/\n+$/, ''))}</textarea><button class="btn" type="submit">${esc(t('save'))}</button></form>`);
  },
  settings() {
    const g = curGroup(); S.editing = true;
    sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('settings'))}</h3><form class="form" id="setf" style="margin-top:10px">
      <label class="f">${esc(t('gName'))}</label><input class="inp" name="name" maxlength="60" required value="${esc(g.name)}">
      <label class="f">${esc(t('gWa'))}</label><input class="inp" name="wa" inputmode="url" placeholder="https://chat.whatsapp.com/…" value="${esc(g.wa)}">
      <label class="f">${esc(t('gNote'))}</label><textarea class="inp" name="note" maxlength="600">${esc(g.note)}</textarea>
      <label class="f">${esc(t('gH'))}</label><input class="inp" name="h" type="number" min="1" max="9999" value="${curH(g)}"><small class="muted">${esc(t('gHnote'))}</small>
      <div class="err" id="seterr"></div><button class="btn" type="submit">${esc(t('save'))}</button></form>
      ${isDev() ? `<button class="btn line" style="margin-top:8px;color:#b23a48" data-act="delg">${esc(t('del'))}</button>` : ''}`);
  },
  pickg(el) { S.gid = el.dataset.g; LS.set('gid', S.gid); attach(); if (!$('#sheet').hidden) sclose(); S.tab = isAdm(curGroup()) && S.tab === 'admin' ? 'admin' : 'home'; render(); },
  newg() { S.editing = true; sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('newGroup'))}</h3><form class="form" id="newgf" style="margin-top:10px"><input class="inp" name="name" maxlength="60" required placeholder="${esc(t('gName'))}"><label class="f">${esc(t('gH'))}</label><input class="inp" name="h" type="number" min="1" max="9999" value="1"><button class="btn" type="submit">${esc(t('create'))}</button></form>`); },
  async delg(el) { const g = curGroup(); if (!el.dataset.ok) { el.dataset.ok = 1; el.textContent = t('delQ', g.name); return; } sclose(); await S.be.deleteGroup(g.id).catch(fail); }
};
async function tableImage(g, h, marks) {
  try { await document.fonts.load('600 28px Rubik'); await document.fonts.load('400 28px Rubik'); } catch { }
  const rows = g.members.map((m, i) => ({ p: i + 1, m })).filter(r => r.m.name);
  const S2 = 2, W = 760, RH = 52, HEAD = 170, TH = 50, PAD = 28, H = HEAD + TH + rows.length * RH + 90;
  const c = document.createElement('canvas'); c.width = W * S2; c.height = H * S2;
  const x = c.getContext('2d'); x.scale(S2, S2);
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const N1 = css('--n1') || '#2a1a2c', N2 = css('--n2') || '#4b2a4a', ACC = css('--acc') || '#a5577a', SOFT = css('--soft') || '#f6eaf0', GOLD = css('--gold') || '#d9a752', INK = css('--ink') || '#2c1f29', MUT = css('--mut') || '#86757f', BG = css('--bg') || '#f8f3f4';
  x.fillStyle = BG; x.fillRect(0, 0, W, H);
  const gr = x.createLinearGradient(0, 0, 0, HEAD); gr.addColorStop(0, N1); gr.addColorStop(1, N2); x.fillStyle = gr; x.fillRect(0, 0, W, HEAD);
  x.fillStyle = '#f3dcae'; x.beginPath(); x.arc(W - 70, 56, 22, 0, Math.PI * 2); x.fill(); x.fillStyle = N1; x.beginPath(); x.arc(W - 60, 48, 20, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#fff'; x.font = '600 24px Rubik, sans-serif'; x.fillText(g.name, PAD, 48);
  x.font = '700 40px Rubik, sans-serif'; x.fillText(t('hatmN', h), PAD, 100);
  x.font = '400 22px Rubik, sans-serif'; x.globalAlpha = .85; x.fillText(`${fmt(startOf(g, h))} — ${fmt(endOf(g, h))}`, PAD, 136); x.globalAlpha = 1;
  if (marks) { const done = cntDone(g, h), tot = cntNamed(g) || 30, tx = `${done} / ${tot}`; x.font = '700 30px Rubik, sans-serif'; const tw = x.measureText(tx).width; x.fillStyle = GOLD; x.fillText(tx, W - PAD - tw, 136); }
  let y = HEAD + 16;
  x.fillStyle = MUT; x.font = '600 18px Rubik, sans-serif';
  x.fillText('№', PAD, y + 22); x.fillText(t('name'), PAD + 56, y + 22); x.fillText(t('juzW'), W - PAD - (marks ? 190 : 80), y + 22); if (marks) x.fillText('✓', W - PAD - 40, y + 22);
  y += TH - 10;
  rows.forEach((r, k) => {
    const d = marks && isDone(h, r.p), ex = marks && !d && excOf(h, r.p), half = marks && !d && isSplit(r.m) && (isHalf(h, r.p, 1) || isHalf(h, r.p, 2));
    x.fillStyle = k % 2 ? BG : '#ffffff'; x.fillRect(PAD - 12, y, W - 2 * PAD + 24, RH);
    x.fillStyle = MUT; x.font = '400 20px Rubik, sans-serif'; x.fillText(String(r.p), PAD, y + 33);
    x.fillStyle = INK; x.font = '500 21px Rubik, sans-serif';
    let nm = r.m.name; const maxW = W - PAD * 2 - 56 - (marks ? 220 : 110);
    while (x.measureText(nm).width > maxW && nm.length > 3) nm = nm.slice(0, -2);
    if (nm !== r.m.name) nm = nm.trim() + '…';
    x.fillText(nm, PAD + 56, y + 33);
    const jx = W - PAD - (marks ? 190 : 80);
    x.fillStyle = SOFT; x.beginPath(); x.roundRect(jx - 6, y + 11, 54, 30, 15); x.fill();
    x.fillStyle = ACC; x.font = '600 19px Rubik, sans-serif'; const js = String(juzOf(r.p, h)); x.fillText(js, jx + 21 - x.measureText(js).width / 2, y + 33);
    if (marks) {
      const cx = W - PAD - 30, cy = y + RH / 2;
      if (d) { x.fillStyle = GOLD; x.beginPath(); x.arc(cx, cy, 15, 0, Math.PI * 2); x.fill(); x.strokeStyle = N1; x.lineWidth = 3; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - 7, cy); x.lineTo(cx - 2, cy + 5); x.lineTo(cx + 7, cy - 5); x.stroke(); }
      else if (half) { x.fillStyle = '#f3dcae'; x.beginPath(); x.arc(cx, cy, 15, 0, Math.PI * 2); x.fill(); x.fillStyle = N1; x.font = '700 15px Rubik, sans-serif'; x.fillText('½', cx - 6, cy + 5); }
      else if (ex) { x.fillStyle = MUT; x.font = '600 20px Rubik, sans-serif'; x.fillText('–', cx - 5, cy + 7); }
      else { x.strokeStyle = '#ddd0d6'; x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, 14, 0, Math.PI * 2); x.stroke(); }
    }
    y += RH;
  });
  x.fillStyle = MUT; x.font = '400 18px Rubik, sans-serif'; x.fillText(location.host, PAD, y + 44);
  return await new Promise(res => c.toBlob(res, 'image/png'));
}
function memSheet() {
  const g = curGroup(), p = S.memP, m = g?.members[p - 1]; if (!m) return;
  const ch = curH(g), split = isSplit(m);
  const rows = [];
  for (let h = ch - 2; h <= ch + 8; h++) {
    if (h < 1) continue;
    const d = isDone(h, p), x = !d && excOf(h, p);
    const btn = (hf, lbl) => { const on = hf ? isHalf(h, p, hf) : d; return `<button class="abtn${on ? ' on' : ''}" data-act="memtog" data-h="${h}" data-half="${hf}">${on ? CK : ''}${esc(lbl)}</button>`; };
    rows.push(`<div class="arow${h === ch ? ' cur' : ''}"><span class="chip">${juzOf(p, h)}</span><div style="flex:1"><b>${esc(t('hatmN', h))}${h === ch ? ` <span class="tag a">${esc(t('current'))}</span>` : ''}</b><div class="muted small">${esc(fmt(startOf(g, h)))} — ${esc(fmt(endOf(g, h)))}${x ? ' · ' + esc(t(REASONS[x.reason] || 'rOther')) : ''}</div></div>${split ? `<div style="display:flex;flex-direction:column;gap:4px">${btn(1, '1')}${btn(2, '2')}</div>` : btn(0, d ? t('marked') : t('mark'))}</div>`);
  }
  const keep = $('#sheet .sh')?.scrollTop || 0;
  sheet(`<button class="x" data-act="close">✕</button><h3>№${p} · ${esc(m.name)}</h3><p class="muted small" style="margin:0 0 8px">${esc(regState(m) === 'yes' ? t('inApp') : t('notInApp'))}</p><div class="card" style="padding:6px 14px">${rows.join('')}</div>`);
  const sh = $('#sheet .sh'); if (sh) sh.scrollTop = keep;
}
async function exSave(ok) {
  const g = curGroup(), h = curH(g), p = S.actP || myPos(g), r = S.exf?.r || 'other', extra = {};
  if (S.exf?.end) extra.end = S.exf.end;
  extra.ok = !!ok;
  try { await S.be.setExcuse(g.id, h, p, S.user.uid, r, extra); } catch (e) { return fail(e); }
  if (ok) { sclose(); toast(t('willRead', fmt(parseD(S.exf.end)))); } else showScript(r);
}
function showScript(r) {
  const g = curGroup(), h = curH(g), p = S.actP || myPos(g);
  const why = t({ haid: 'sHaid', ill: 'sIll' }[r] || 'sOther');
  const txt = t('script', juzOf(p, h), fmt(endOf(g, h)), why);
  S.scriptTxt = txt; S.editing = false;
  const wa = safeUrl(g.wa);
  sheet(`<button class="x" data-act="close">✕</button><h3>${esc(t('scriptT'))}</h3><p class="muted small">${esc(t('scriptS'))}</p><textarea class="inp" readonly style="min-height:130px;margin:6px 0 10px">${esc(txt)}</textarea><button class="btn" data-act="cpscript">${esc(t('copy'))}</button><a class="btn wa" style="margin-top:8px" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}<span>${esc(t('sendGroup'))}</span>›</a>${wa ? `<a class="btn line" style="margin-top:8px" href="${esc(wa)}" target="_blank" rel="noopener">${esc(t('waGroup'))}</a>` : ''}`);
}
async function sendReq(g, name, p, ps, half) {
  try {
    await S.be.sendRequest(g.id, S.user.uid, { name: String(name).slice(0, 60), p: p || 0, ps: ps && ps.length ? ps : (p ? [p] : []), half: half || 0, email: S.user.email || '', at: Date.now() });
    S.me.pending = { gid: g.id }; await S.be.saveMe(S.user.uid, { pending: S.me.pending }); S.joinMore = false; S.join = {}; render();
  } catch (e) { fail(e); }
}
async function place(g, r, p) {
  const ps = Array.isArray(p) ? p : [p];
  const members = g.members.map((x, i) => {
    if (!ps.includes(i + 1)) return x;
    if (r.half === 2) return { ...x, uid2: r.uid };
    if (r.half === 1) return { ...x, uid: r.uid };
    return { name: r.p && x.name && (r.ps || [r.p]).includes(i + 1) ? x.name : r.name, uid: r.uid, uid2: x.uid2 || null };
  });
  try { await S.be.updateGroup(g.id, { members, memberUids: [...new Set([...g.memberUids, r.uid])] }); await S.be.delRequest(g.id, r.uid); toast(t('approved')); } catch (e) { fail(e); }
}

document.addEventListener('click', e => {
  if (e.target.id === 'sheet') return sclose();
  const el = e.target.closest('[data-act]'); if (!el) return;
  const f = A[el.dataset.act]; if (f) { e.preventDefault(); f(el); }
});
document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, v = n => (f.elements[n]?.value || '').trim();
  if (f.id === 'authf') {
    const reg = S.auth === 'reg';
    if (reg && !v('n')) { S.err = t('errName'); return render(); }
    if (v('p').length < 6) { S.err = t('errWeak'); return render(); }
    try { S.err = ''; reg ? await S.be.register(v('n'), v('e'), v('p')) : await S.be.login(v('e'), v('p')); }
    catch (x) { const c = x.code || ''; S.err = c.includes('email-already') ? t('errExists') : c.includes('weak') ? t('errWeak') : c.includes('invalid-email') ? t('errEmail') : reg ? t('err') : t('errLogin'); render(); }
  } else if (f.id === 'joinf') {
    if (!v('n')) return;
    await sendReq(S.groups.find(x => x.id === S.join.gid), v('n'), 0);
  } else if (f.id === 'memf') {
    const g = curGroup(), members = g.members.map((x, i) => i === S.editP - 1 ? { ...x, name: v('n').slice(0, 60) } : x);
    sclose(); await S.be.updateGroup(g.id, { members }).catch(fail); toast(t('saved'));
  } else if (f.id === 'bulkf') {
    const g = curGroup(), lines = (f.elements.t.value || '').split(/\r?\n/).map(x => x.replace(/^\s*\d+[.)]?\s+/, '').trim().slice(0, 60)).slice(0, 30);
    const members = g.members.map((m, i) => ({ name: lines[i] || '', uid: lines[i] ? m.uid : null, uid2: lines[i] ? m.uid2 : null }));
    const left = new Set(members.flatMap(m => [m.uid, m.uid2]).filter(Boolean));
    sclose(); await S.be.updateGroup(g.id, { members, memberUids: g.memberUids.filter(u => left.has(u)) }).catch(fail); toast(t('saved'));
  } else if (f.id === 'setf') {
    const g = curGroup(), wa = v('wa');
    if (wa && !safeUrl(wa)) { $('#seterr').textContent = t('errUrl'); return; }
    const d = { name: v('name') || g.name, wa, note: v('note').slice(0, 600) };
    const nh = Math.round(+v('h'));
    if (Number.isFinite(nh) && nh >= 1 && nh !== curH(g)) { d.baseH = nh; d.baseDate = iso(today()); }
    sclose(); await S.be.updateGroup(g.id, d).catch(fail); toast(t('saved'));
  } else if (f.id === 'newgf') {
    const name = v('name'); if (!name) return;
    sclose();
    try { const nh = Math.max(1, Math.round(+v('h')) || 1); const id = await S.be.createGroup({ name, wa: '', note: '', baseH: nh, baseDate: iso(today()), members: Array.from({ length: 30 }, () => ({ name: '', uid: null })), memberUids: [], admins: [S.user.uid], createdAt: Date.now() }); S.gid = id; LS.set('gid', id); } catch (x) { fail(x); }
  }
});
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.bip = e; });
function instSheet() {
  const how = isIos() ? `<p>${esc(t('instIos'))}</p>` : S.bip ? `<p>${esc(t('instAnd'))}</p><button class="btn" data-act="inst">${esc(t('instBtn'))}</button>` : `<p>${esc(t('instAnd'))}</p><p class="muted small">${esc(t('instMenu'))}</p>`;
  sheet(`<button class="x" data-act="instok">✕</button><div style="display:flex;gap:14px;align-items:center;margin-bottom:6px"><img src="icon-192.png" alt="" width="56" height="56" style="border-radius:14px"><h3 style="margin:0">${esc(t('instT'))}</h3></div>${how}<button class="btn ${isIos() || !S.bip ? '' : 'ghost'}" style="margin-top:8px" data-act="instok">${esc(t('ok'))}</button>`);
}
function instLater() { if (standalone() || LS.get('instSeen', 0)) return; setTimeout(() => { if ($('#sheet').hidden && !standalone()) instSheet(); }, 5000); }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheet').hidden) sclose(); });
// без масштабирования: щипок и двойной тап не увеличивают страницу
['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
{ let last = 0; document.addEventListener('touchend', e => { const n = Date.now(); if (n - last < 300 && !e.target.closest('input,textarea,select')) e.preventDefault(); last = n; }, { passive: false }); }
document.documentElement.lang = L; document.title = t('app');
render(); init(); if (S.langSet) instLater();
