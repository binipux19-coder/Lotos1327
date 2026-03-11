export interface WeekData {
  week: number;
  babySize: string;
  babyWeight: string;
  babyLength: string;
  babyEmoji: string;
  babyDevelopment: string;
  momChanges: string;
  tip: string;
  trimester: 1 | 2 | 3;
}

export const pregnancyWeeks: WeekData[] = [
  {
    week: 4,
    babySize: "макове зернятко",
    babyWeight: "< 1 г",
    babyLength: "0.2 см",
    babyEmoji: "🌱",
    babyDevelopment: "Ембріон тільки-но імплантувався в матку. Формуються перші клітини, які стануть мозком, серцем та хребтом.",
    momChanges: "Можлива затримка менструації. Деякі жінки відчувають легку нудоту або втому.",
    tip: "Почніть приймати фолієву кислоту (400 мкг/день) — вона захищає нервову трубку малюка.",
    trimester: 1,
  },
  {
    week: 5,
    babySize: "насіння кунжуту",
    babyWeight: "< 1 г",
    babyLength: "0.4 см",
    babyEmoji: "🫘",
    babyDevelopment: "Серце починає битися! Формуються зачатки рук і ніг. Мозок активно розвивається.",
    momChanges: "Нудота вранці може посилитися. Груди стають чутливішими. Часте сечовипускання.",
    tip: "Їжте невеликими порціями кожні 2-3 години, щоб зменшити нудоту.",
    trimester: 1,
  },
  {
    week: 6,
    babySize: "горошина",
    babyWeight: "< 1 г",
    babyLength: "0.6 см",
    babyEmoji: "🫛",
    babyDevelopment: "Формуються очі, вуха та ніс. Серце б'ється зі швидкістю 100-160 ударів/хв.",
    momChanges: "Токсикоз може бути сильнішим. Можлива підвищена слинотеча.",
    tip: "Імбирний чай або льодяники з імбиром допомагають при нудоті.",
    trimester: 1,
  },
  {
    week: 7,
    babySize: "чорниця",
    babyWeight: "< 1 г",
    babyLength: "1 см",
    babyEmoji: "🫐",
    babyDevelopment: "Мозок розвивається дуже швидко. Формуються зачатки зубів і язика.",
    momChanges: "Матка збільшилася вдвічі. Можлива підвищена втома.",
    tip: "Відпочивайте якомога більше — ваш організм працює надзвичайно інтенсивно.",
    trimester: 1,
  },
  {
    week: 8,
    babySize: "малина",
    babyWeight: "1 г",
    babyLength: "1.6 см",
    babyEmoji: "🍓",
    babyDevelopment: "Всі основні органи сформовані. Малюк починає рухатися, хоча ви ще не відчуваєте цього.",
    momChanges: "Живіт ще не помітний, але матка розміром з апельсин.",
    tip: "Запишіться на перший візит до гінеколога, якщо ще не зробили цього.",
    trimester: 1,
  },
  {
    week: 9,
    babySize: "виноградина",
    babyWeight: "2 г",
    babyLength: "2.3 см",
    babyEmoji: "🍇",
    babyDevelopment: "Ембріон офіційно стає плодом. Формуються пальці рук і ніг.",
    momChanges: "Можливі перепади настрою через гормони. Груди продовжують збільшуватися.",
    tip: "Розкажіть партнеру про свої потреби — підтримка дуже важлива зараз.",
    trimester: 1,
  },
  {
    week: 10,
    babySize: "полуниця",
    babyWeight: "4 г",
    babyLength: "3.1 см",
    babyEmoji: "🍓",
    babyDevelopment: "Всі органи сформовані і починають функціонувати. Малюк може ковтати.",
    momChanges: "Токсикоз зазвичай починає зменшуватися. Живіт ще не помітний.",
    tip: "Час для першого УЗД! Можна побачити серцебиття малюка.",
    trimester: 1,
  },
  {
    week: 11,
    babySize: "інжир",
    babyWeight: "7 г",
    babyLength: "4.1 см",
    babyEmoji: "🫐",
    babyDevelopment: "Малюк активно рухається. Формуються нігті. Зовнішні статеві органи починають розвиватися.",
    momChanges: "Нудота поступово зменшується. Може з'явитися апетит.",
    tip: "Починайте носити зручний одяг — живіт скоро почне рости.",
    trimester: 1,
  },
  {
    week: 12,
    babySize: "лайм",
    babyWeight: "14 г",
    babyLength: "5.4 см",
    babyEmoji: "🍋",
    babyDevelopment: "Перший триместр завершується! Ризик викидня значно знижується. Малюк може смоктати великий палець.",
    momChanges: "Матка піднімається вище лобкової кістки. Живіт починає округлятися.",
    tip: "Час розповісти близьким про вагітність! Перший скринінг — важливий момент.",
    trimester: 1,
  },
  {
    week: 13,
    babySize: "персик",
    babyWeight: "23 г",
    babyLength: "7.4 см",
    babyEmoji: "🍑",
    babyDevelopment: "Починається другий триместр. Малюк може робити гримаси. Формуються відбитки пальців.",
    momChanges: "Більшість жінок відчувають приплив енергії. Нудота зникає.",
    tip: "Другий триместр — найкомфортніший час вагітності. Насолоджуйтесь!",
    trimester: 2,
  },
  {
    week: 14,
    babySize: "лимон",
    babyWeight: "43 г",
    babyLength: "8.7 см",
    babyEmoji: "🍋",
    babyDevelopment: "Малюк може хмуритися і посміхатися. Нирки виробляють сечу.",
    momChanges: "Живіт стає помітнішим. Може з'явитися лінія на животі.",
    tip: "Починайте робити вправи для вагітних — йога або плавання ідеально підходять.",
    trimester: 2,
  },
  {
    week: 15,
    babySize: "яблуко",
    babyWeight: "70 г",
    babyLength: "10.1 см",
    babyEmoji: "🍎",
    babyDevelopment: "Малюк чує звуки! Розмовляйте з ним. Формується пушкове волосся (лануго).",
    momChanges: "Можуть з'явитися болі в спині. Шкіра може змінити колір.",
    tip: "Починайте розмовляти з малюком — він вже чує ваш голос!",
    trimester: 2,
  },
  {
    week: 16,
    babySize: "авокадо",
    babyWeight: "100 г",
    babyLength: "11.6 см",
    babyEmoji: "🥑",
    babyDevelopment: "Очі можуть рухатися. Малюк реагує на світло. Серце перекачує 25 л крові на день.",
    momChanges: "Деякі жінки починають відчувати перші рухи (як метелики в животі).",
    tip: "Час для другого скринінгу та аналізу крові на хромосомні аномалії.",
    trimester: 2,
  },
  {
    week: 17,
    babySize: "груша",
    babyWeight: "140 г",
    babyLength: "13 см",
    babyEmoji: "🍐",
    babyDevelopment: "Малюк накопичує жир. Формується мієлін навколо нервів.",
    momChanges: "Живіт активно росте. Можуть з'явитися розтяжки.",
    tip: "Використовуйте масло від розтяжок — починайте зараз, поки живіт ще невеликий.",
    trimester: 2,
  },
  {
    week: 18,
    babySize: "солодкий перець",
    babyWeight: "190 г",
    babyLength: "14.2 см",
    babyEmoji: "🫑",
    babyDevelopment: "Малюк активно рухається, перевертається. Формуються нервові закінчення.",
    momChanges: "Більшість мам вже відчувають рухи малюка. Можливі болі в попереку.",
    tip: "Спіть на лівому боці — це покращує кровообіг до плаценти.",
    trimester: 2,
  },
  {
    week: 19,
    babySize: "манго",
    babyWeight: "240 г",
    babyLength: "15.3 см",
    babyEmoji: "🥭",
    babyDevelopment: "Формуються молочні зуби. Мозок розвиває зони для органів чуття.",
    momChanges: "Можуть з'явитися болі в животі від розтягування зв'язок.",
    tip: "Час для УЗД на 20 тижні — можна дізнатися стать малюка!",
    trimester: 2,
  },
  {
    week: 20,
    babySize: "банан",
    babyWeight: "300 г",
    babyLength: "16.4 см",
    babyEmoji: "🍌",
    babyDevelopment: "Половина шляху! Малюк вкритий захисним мастилом (вернікс). Активно ковтає навколоплідні води.",
    momChanges: "Пупок може виступати назовні. Живіт на рівні пупка.",
    tip: "Вітаємо з половиною шляху! Зробіть фото животика на пам'ять.",
    trimester: 2,
  },
  {
    week: 21,
    babySize: "морква",
    babyWeight: "360 г",
    babyLength: "26.7 см",
    babyEmoji: "🥕",
    babyDevelopment: "Малюк смакує навколоплідні води. Формується смаковий досвід.",
    momChanges: "Можуть з'явитися судоми в ногах. Збільште споживання кальцію.",
    tip: "Їжте більше молочних продуктів та горіхів для поповнення кальцію.",
    trimester: 2,
  },
  {
    week: 22,
    babySize: "кокос",
    babyWeight: "430 г",
    babyLength: "27.8 см",
    babyEmoji: "🥥",
    babyDevelopment: "Малюк виглядає як мініатюрний новонароджений. Брови та вії сформовані.",
    momChanges: "Можливі набряки ніг. Носіть зручне взуття.",
    tip: "Запишіться на курси підготовки до пологів — краще заздалегідь.",
    trimester: 2,
  },
  {
    week: 23,
    babySize: "грейпфрут",
    babyWeight: "500 г",
    babyLength: "28.9 см",
    babyEmoji: "🍊",
    babyDevelopment: "Малюк чує музику та голоси. Легені розвиваються, але ще не готові до дихання.",
    momChanges: "Можливий гестаційний діабет — час для аналізу на цукор.",
    tip: "Слухайте спокійну музику разом з малюком — він реагує на звуки.",
    trimester: 2,
  },
  {
    week: 24,
    babySize: "кукурудза",
    babyWeight: "600 г",
    babyLength: "30 см",
    babyEmoji: "🌽",
    babyDevelopment: "Малюк може відкривати очі. Формуються смакові рецептори.",
    momChanges: "Матка на рівні пупка. Можливий печія.",
    tip: "Їжте невеликими порціями та не лягайте одразу після їжі — це зменшить печію.",
    trimester: 2,
  },
  {
    week: 25,
    babySize: "цвітна капуста",
    babyWeight: "660 г",
    babyLength: "34.6 см",
    babyEmoji: "🥦",
    babyDevelopment: "Малюк реагує на дотик. Мозок активно розвивається.",
    momChanges: "Можливі болі в спині та тазу. Час для пояса для вагітних.",
    tip: "Пояс для вагітних допоможе зменшити навантаження на спину.",
    trimester: 2,
  },
  {
    week: 26,
    babySize: "салат-латук",
    babyWeight: "760 г",
    babyLength: "35.6 см",
    babyEmoji: "🥬",
    babyDevelopment: "Очі відкриваються. Малюк реагує на світло через живіт.",
    momChanges: "Можливі болі в ребрах від поштовхів малюка.",
    tip: "Починайте рахувати рухи малюка — 10 рухів за 2 години норма.",
    trimester: 2,
  },
  {
    week: 27,
    babySize: "брокколі",
    babyWeight: "875 г",
    babyLength: "36.6 см",
    babyEmoji: "🥦",
    babyDevelopment: "Малюк спить і прокидається за своїм розкладом. Мозок активно розвивається.",
    momChanges: "Третій триместр починається! Можлива задишка.",
    tip: "Вітаємо з початком третього триместру! Готуйтеся до фінального спурту.",
    trimester: 3,
  },
  {
    week: 28,
    babySize: "баклажан",
    babyWeight: "1 кг",
    babyLength: "37.6 см",
    babyEmoji: "🍆",
    babyDevelopment: "Малюк може бачити та чути. Легені майже готові до дихання.",
    momChanges: "Можливі набряки, варикоз. Носіть компресійні панчохи.",
    tip: "Час для третього УЗД та допплерометрії.",
    trimester: 3,
  },
  {
    week: 29,
    babySize: "кабачок",
    babyWeight: "1.15 кг",
    babyLength: "38.6 см",
    babyEmoji: "🥒",
    babyDevelopment: "Малюк накопичує жир. М'язи та легені продовжують розвиватися.",
    momChanges: "Можливі проблеми зі сном. Спробуйте подушку для вагітних.",
    tip: "Подушка для вагітних між ногами допоможе спати комфортніше.",
    trimester: 3,
  },
  {
    week: 30,
    babySize: "капуста",
    babyWeight: "1.3 кг",
    babyLength: "39.9 см",
    babyEmoji: "🥬",
    babyDevelopment: "Мозок формує звивини. Малюк може розрізняти смаки.",
    momChanges: "Живіт великий, важко нахилятися. Можливі тренувальні перейми.",
    tip: "Підготуйте сумку в пологовий будинок — ще є час, але краще заздалегідь.",
    trimester: 3,
  },
  {
    week: 31,
    babySize: "кокос",
    babyWeight: "1.5 кг",
    babyLength: "41.1 см",
    babyEmoji: "🥥",
    babyDevelopment: "Малюк активно рухається. Всі органи сформовані, тепер він росте.",
    momChanges: "Можлива задишка, печія. Матка тисне на діафрагму.",
    tip: "Спіть напівсидячи, якщо турбує задишка або печія.",
    trimester: 3,
  },
  {
    week: 32,
    babySize: "диня",
    babyWeight: "1.7 кг",
    babyLength: "42.4 см",
    babyEmoji: "🍈",
    babyDevelopment: "Малюк займає головне положення (зазвичай). Нігті виросли до кінчиків пальців.",
    momChanges: "Можливі тренувальні перейми Брекстона-Хікса.",
    tip: "Якщо малюк ще не перевернувся головою вниз — не хвилюйтеся, є час.",
    trimester: 3,
  },
  {
    week: 33,
    babySize: "ананас",
    babyWeight: "1.9 кг",
    babyLength: "43.7 см",
    babyEmoji: "🍍",
    babyDevelopment: "Кістки черепа ще м'які для проходження через родові шляхи.",
    momChanges: "Можливі болі в тазу. Малюк опускається нижче.",
    tip: "Вправи Кегеля допоможуть підготувати м'язи тазового дна до пологів.",
    trimester: 3,
  },
  {
    week: 34,
    babySize: "мускусна диня",
    babyWeight: "2.1 кг",
    babyLength: "45 см",
    babyEmoji: "🍈",
    babyDevelopment: "Легені майже повністю розвинені. Малюк готується до народження.",
    momChanges: "Можливе опускання живота. Стає легше дихати.",
    tip: "Час для передпологового масажу промежини — проконсультуйтеся з лікарем.",
    trimester: 3,
  },
  {
    week: 35,
    babySize: "кавун (маленький)",
    babyWeight: "2.4 кг",
    babyLength: "46.2 см",
    babyEmoji: "🍉",
    babyDevelopment: "Нирки повністю розвинені. Печінка може переробляти відходи.",
    momChanges: "Часте сечовипускання повертається. Малюк тисне на сечовий міхур.",
    tip: "Перевірте, чи все готово в сумці для пологового будинку.",
    trimester: 3,
  },
  {
    week: 36,
    babySize: "папайя",
    babyWeight: "2.6 кг",
    babyLength: "47.4 см",
    babyEmoji: "🥭",
    babyDevelopment: "Малюк майже готовий! Лануго (пушкове волосся) зникає.",
    momChanges: "Малюк опускається в таз. Стає легше дихати, але важче ходити.",
    tip: "Ходьба допомагає малюку зайняти правильне положення.",
    trimester: 3,
  },
  {
    week: 37,
    babySize: "швейцарський мангольд",
    babyWeight: "2.9 кг",
    babyLength: "48.6 см",
    babyEmoji: "🥬",
    babyDevelopment: "Вагітність вважається доношеною! Малюк готовий до народження.",
    momChanges: "Можливі передвісники пологів: відходження слизової пробки.",
    tip: "Знайте ознаки початку пологів: регулярні перейми, відходження вод.",
    trimester: 3,
  },
  {
    week: 38,
    babySize: "гарбуз",
    babyWeight: "3.1 кг",
    babyLength: "49.8 см",
    babyEmoji: "🎃",
    babyDevelopment: "Малюк продовжує набирати вагу. Мозок і легені продовжують дозрівати.",
    momChanges: "Можливі тренувальні перейми, що стають сильнішими.",
    tip: "Відпочивайте якомога більше — скоро знадобляться всі сили!",
    trimester: 3,
  },
  {
    week: 39,
    babySize: "кавун",
    babyWeight: "3.3 кг",
    babyLength: "50.7 см",
    babyEmoji: "🍉",
    babyDevelopment: "Малюк повністю готовий. Мозок продовжує розвиватися навіть після народження.",
    momChanges: "Будь-який момент! Слідкуйте за ознаками пологів.",
    tip: "Тримайте телефон зарядженим і сумку готовою. Ваш час настає!",
    trimester: 3,
  },
  {
    week: 40,
    babySize: "гарбуз",
    babyWeight: "3.4 кг",
    babyLength: "51.2 см",
    babyEmoji: "🎃",
    babyDevelopment: "Малюк повністю готовий зустрітися з вами! Всі системи працюють.",
    momChanges: "Очікувана дата пологів! Але 40% дітей народжуються після 40 тижнів.",
    tip: "Не хвилюйтеся, якщо пологи ще не почалися — це нормально до 42 тижнів.",
    trimester: 3,
  },
];

export function getWeekData(week: number): WeekData | null {
  if (week < 4) return pregnancyWeeks[0];
  if (week > 40) return pregnancyWeeks[pregnancyWeeks.length - 1];
  return pregnancyWeeks.find(w => w.week === week) || pregnancyWeeks[0];
}

export function calculateCurrentWeek(lmpDate: string): number {
  const lmp = new Date(lmpDate);
  const today = new Date();
  const diffMs = today.getTime() - lmp.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return Math.floor(diffDays / 7);
}

export function calculateDueDate(lmpDate: string): Date {
  const lmp = new Date(lmpDate);
  const dueDate = new Date(lmp);
  dueDate.setDate(dueDate.getDate() + 280); // 40 weeks
  return dueDate;
}

export function calculateLmpFromDueDate(dueDate: string): string {
  const due = new Date(dueDate);
  const lmp = new Date(due);
  lmp.setDate(lmp.getDate() - 280);
  return lmp.toISOString().split('T')[0];
}

export function getDaysUntilDue(lmpDate: string): number {
  const dueDate = calculateDueDate(lmpDate);
  const today = new Date();
  const diffMs = dueDate.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

export function getProgressPercent(week: number): number {
  return Math.min(100, Math.round((week / 40) * 100));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const medicalReminders = [
  { week: 8, type: 'visit', title: 'Перший візит до гінеколога', description: 'Постановка на облік, аналізи крові та сечі' },
  { week: 10, type: 'uzd', title: 'УЗД першого триместру', description: 'Перший скринінг, вимірювання ТВП' },
  { week: 11, type: 'analysis', title: 'Перший скринінг', description: 'Аналіз крові на хромосомні аномалії (PAPP-A, ХГЛ)' },
  { week: 12, type: 'visit', title: 'Візит до гінеколога', description: 'Результати скринінгу, загальний огляд' },
  { week: 16, type: 'visit', title: 'Плановий візит', description: 'Вимірювання тиску, ваги, аналіз сечі' },
  { week: 18, type: 'analysis', title: 'Другий скринінг', description: 'Аналіз крові (АФП, ХГЛ, естріол)' },
  { week: 20, type: 'uzd', title: 'УЗД другого триместру', description: 'Детальне обстеження органів малюка, стать' },
  { week: 24, type: 'analysis', title: 'Тест на гестаційний діабет', description: 'Глюкозотолерантний тест (ГТТ)' },
  { week: 28, type: 'visit', title: 'Плановий візит', description: 'Аналіз крові, допплерометрія' },
  { week: 30, type: 'uzd', title: 'УЗД третього триместру', description: 'Оцінка розвитку, положення малюка' },
  { week: 32, type: 'analysis', title: 'КТГ (кардіотокографія)', description: 'Оцінка серцебиття та рухів малюка' },
  { week: 36, type: 'visit', title: 'Частіші візити', description: 'Щотижневі огляди до пологів' },
  { week: 38, type: 'uzd', title: 'Фінальне УЗД', description: 'Оцінка готовності до пологів, положення малюка' },
];

export const vitamins = [
  { name: 'Фолієва кислота', dose: '400 мкг/день', period: '1-12 тиждень', emoji: '💊', color: 'green' },
  { name: 'Йод', dose: '200 мкг/день', period: 'Весь час', emoji: '🔵', color: 'blue' },
  { name: 'Залізо', dose: 'За призначенням лікаря', period: 'З 12 тижня', emoji: '🔴', color: 'red' },
  { name: 'Кальцій', dose: '1000 мг/день', period: 'З 20 тижня', emoji: '🦴', color: 'yellow' },
  { name: 'Вітамін D', dose: '600-800 МО/день', period: 'Весь час', emoji: '☀️', color: 'orange' },
  { name: 'Омега-3', dose: '200 мг ДГК/день', period: 'Весь час', emoji: '🐟', color: 'cyan' },
];

// ─── Mood & Symptoms Types ──────────────────────────────────────────────────────

export type MoodLevel = 'great' | 'good' | 'okay' | 'bad' | 'terrible';

export interface Symptom {
  id: string;
  name: string;
  emoji: string;
  category: 'physical' | 'emotional' | 'digestion' | 'skin' | 'sleep';
}

export interface DailyMoodEntry {
  id: string;
  date: string;
  mood: MoodLevel;
  moodEmoji: string;
  energyLevel: number; // 1-5
  symptoms: string[];
  notes: string;
  weight?: number;
  bloodPressure?: string;
  temperature?: number;
}

export const symptomsList: Symptom[] = [
  // Фізичні
  { id: 'nausea', name: 'Нудота', emoji: '🤢', category: 'digestion' },
  { id: 'fatigue', name: 'Втома', emoji: '😴', category: 'physical' },
  { id: 'headache', name: 'Головний біль', emoji: '🤕', category: 'physical' },
  { id: 'backpain', name: 'Біль у спині', emoji: '💪', category: 'physical' },
  { id: 'cramps', name: 'Судоми', emoji: '🦵', category: 'physical' },
  { id: 'swelling', name: 'Набряки', emoji: '🦶', category: 'physical' },
  { id: 'breast_tenderness', name: 'Чутливість грудей', emoji: '🩺', category: 'physical' },
  { id: 'dizziness', name: 'Запаморочення', emoji: '😵', category: 'physical' },
  // Емоційні
  { id: 'anxiety', name: 'Тривожність', emoji: '😰', category: 'emotional' },
  { id: 'mood_swings', name: 'Перепади настрою', emoji: '🎢', category: 'emotional' },
  { id: 'crying', name: 'Плаксивість', emoji: '😢', category: 'emotional' },
  { id: 'happy', name: 'Радість', emoji: '😊', category: 'emotional' },
  // Травлення
  { id: 'heartburn', name: 'Печія', emoji: '🔥', category: 'digestion' },
  { id: 'constipation', name: 'Запор', emoji: '🪨', category: 'digestion' },
  { id: 'bloating', name: 'Здуття', emoji: '🎈', category: 'digestion' },
  { id: 'appetite', name: 'Апетит', emoji: '🍽️', category: 'digestion' },
  // Шкіра
  { id: 'stretch_marks', name: 'Розтяжки', emoji: '📈', category: 'skin' },
  { id: 'glow', name: 'Сяйво шкіри', emoji: '✨', category: 'skin' },
  { id: 'acne', name: 'Висип', emoji: '🔴', category: 'skin' },
  // Сон
  { id: 'insomnia', name: 'Безсоння', emoji: '🌙', category: 'sleep' },
  { id: 'vivid_dreams', name: 'Яскраві сни', emoji: '🌈', category: 'sleep' },
  { id: 'good_sleep', name: 'Хороший сон', emoji: '😴', category: 'sleep' },
];

export const moodOptions: { level: MoodLevel; emoji: string; label: string; color: string }[] = [
  { level: 'great', emoji: '😄', label: 'Чудово', color: 'bg-green-100 text-green-700' },
  { level: 'good', emoji: '🙂', label: 'Добре', color: 'bg-blue-100 text-blue-700' },
  { level: 'okay', emoji: '😐', label: 'Нормально', color: 'bg-yellow-100 text-yellow-700' },
  { level: 'bad', emoji: '😔', label: 'Погано', color: 'bg-orange-100 text-orange-700' },
  { level: 'terrible', emoji: '😢', label: 'Жахливо', color: 'bg-red-100 text-red-700' },
];

// ─── MOZ Recommendations (Ukrainian Ministry of Health) ─────────────────────────

export interface MOZRecommendation {
  id: string;
  category: 'screening' | 'vaccination' | 'examination' | 'counseling';
  title: string;
  description: string;
  timing: string;
  importance: 'required' | 'recommended';
  emoji: string;
}

export const mozRecommendations: MOZRecommendation[] = [
  // Скринінги
  {
    id: 'screening_1',
    category: 'screening',
    title: 'Перший скринінг (10-14 тижнів)',
    description: 'УЗД + подвійний тест (PAPP-A, β-ХГЛ) для оцінки ризику хромосомних аномалій',
    timing: '10-14 тиждень',
    importance: 'required',
    emoji: '🔬',
  },
  {
    id: 'screening_2',
    category: 'screening',
    title: 'Другий скринінг (18-22 тижні)',
    description: 'Детальне УЗД органів плода, оцінка розвитку та плаценти',
    timing: '18-22 тижні',
    importance: 'required',
    emoji: '👶',
  },
  {
    id: 'screening_3',
    category: 'screening',
    title: 'Третій скринінг (30-34 тижні)',
    description: 'УЗД + Допплер для оцінки кровотоку, положення плода',
    timing: '30-34 тижні',
    importance: 'required',
    emoji: '📊',
  },
  {
    id: 'gtt',
    category: 'screening',
    title: 'Глюкозотолерантний тест',
    description: 'Тест на гестаційний діабет (24-28 тижнів)',
    timing: '24-28 тижнів',
    importance: 'required',
    emoji: '🍬',
  },
  // Вакцинація
  {
    id: 'vaccine_pertussis',
    category: 'vaccination',
    title: 'Вакцинація від коклюшу',
    description: 'Рекомендована на 27-36 тижнях для захисту новонародженого',
    timing: '27-36 тижнів',
    importance: 'recommended',
    emoji: '💉',
  },
  {
    id: 'vaccine_flu',
    category: 'vaccination',
    title: 'Вакцинація від грипу',
    description: 'Рекомендована в будь-який триместр під час сезону грипу',
    timing: 'Будь-який триместр',
    importance: 'recommended',
    emoji: '🤧',
  },
  // Обстеження
  {
    id: 'blood_tests',
    category: 'examination',
    title: 'Загальні аналізи крові',
    description: 'Загальний аналіз крові, біохімія, група крові, резус-фактор',
    timing: 'При постановці на облік + регулярно',
    importance: 'required',
    emoji: '🩸',
  },
  {
    id: 'urine_tests',
    category: 'examination',
    title: 'Аналіз сечі',
    description: 'Бактеріологічний посів, загальний аналіз сечі',
    timing: 'При постановці на облік + щовisi тижнів',
    importance: 'required',
    emoji: '🧪',
  },
  {
    id: 'hiv_syphilis',
    category: 'examination',
    title: 'Тест на ВІЛ та сифіліс',
    description: 'Обов\'язковий тест при постановці на облік',
    timing: 'При постановці на облік',
    importance: 'required',
    emoji: '🛡️',
  },
  {
    id: 'ktg',
    category: 'examination',
    title: 'КТГ (кардіотокографія)',
    description: 'Моніторинг серцебиття плода та скорочень матки',
    timing: 'З 32 тижня щотижнево',
    importance: 'required',
    emoji: '💓',
  },
  // Консультації
  {
    id: 'genetic_counsel',
    category: 'counseling',
    title: 'Консультація генетика',
    description: 'При показаннях або віці 35+',
    timing: 'До 12 тижня',
    importance: 'recommended',
    emoji: '🧬',
  },
  {
    id: 'dentist',
    category: 'counseling',
    title: 'Консультація стоматолога',
    description: 'Лікування зубів безпечне під час вагітності',
    timing: 'Будь-який триместр',
    importance: 'recommended',
    emoji: '🦷',
  },
];
