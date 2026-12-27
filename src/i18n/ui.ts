// Все тексты сайта на четырёх языках. Чтобы поменять текст или цену, правь здесь:
// вёрстка (src/components/Home.astro) берёт слова только отсюда.
// Поле wa — готовое сообщение, которое откроется у клиента в WhatsApp.

import type { Lang } from '../data/site';

type Dict = {
  meta: { title: string; description: string };
  nav: { home: string; services: string; work: string; pricing: string; faq: string; contact: string; label: string; langs: string; sections: string };
  hero: { title: [string, string]; lead: string; cta: string }; // title — две строки заголовка
  services: { title: string; text: string; price: string; wa: string }[];
  work: { title: string; text: string; demo: string; salon: string; autoservis: string; more: string; links: [string, string, string] };
  // recommended = true добавляет метку к пакету
  pricing: {
    title: string;
    text: string;
    tag: string;
    choose: string;
    items: { name: string; price: string; text: string; wa: string; recommended?: boolean }[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: { title: [string, string]; button: string; wa: string; speak: string; copy: string; copied: string; hold: string; city: string; top: string };
};

export const ui: Record<Lang, Dict> = {
  en: {
    meta: {
      title: 'Websites, online booking and bots for small business in Bratislava',
      description:
        'Websites from €260 for salons, services and small shops in Bratislava. Online booking, Discord and Telegram bots, AI automation. Free first-screen design. SK · UA · EN · RU.',
    },
    nav: { home: 'Home', services: 'Services', work: 'Work', pricing: 'Prices', faq: 'Questions', contact: 'Contact', label: 'Main navigation', langs: 'Language', sections: 'Sections' },
    hero: { title: ['Grow your', 'business online'], lead: 'Websites, online booking and bots for small business.', cta: 'Discuss a project' },
    services: [
      { title: 'Websites', text: 'Fast, up to four languages, great on a phone', price: 'from €260', wa: 'Hi Yevhenii, I need a website.' },
      { title: 'Online booking', text: 'Clients book on their own, you get a message', price: 'from €160', wa: 'Hi Yevhenii, I need online booking.' },
      { title: 'Discord & Telegram bots', text: 'Roles, reminders, stats and auto-replies', price: 'from €140', wa: 'Hi Yevhenii, I need a bot.' },
      { title: 'AI automation', text: 'Requests sorted, replies drafted for you', price: 'from €230', wa: 'Hi Yevhenii, I want to automate requests.' },
    ],
    work: { title: 'Work', text: 'Two demo sites you can click through. I also run my own Discord bot for Dota 2.', demo: 'Live demo', salon: 'Salon with online booking', autoservis: 'Car service with prices', more: 'More:', links: ['Coffee shop on WooCommerce', 'Catalog scraper to Excel', 'Shorts maker'] },
    pricing: {
      title: 'Fixed prices',
      text: 'You see the first screen of your site for free, before you pay.',
      tag: 'Recommended',
      choose: 'Choose',
      items: [
        { name: 'Start', price: '€260', text: 'One page, one language. About a week.', wa: "Hi Yevhenii, I'm interested in the Start package." },
        { name: 'Business', price: '€470', text: 'Up to 5 pages, 2 languages, Google Maps.', wa: "Hi Yevhenii, I'm interested in the Business package.", recommended: true },
        { name: 'Business + booking', price: '€630', text: 'Everything in Business, plus clients book online.', wa: "Hi Yevhenii, I'm interested in the Business + booking package." },
      ],
    },
    faq: {
      title: 'Good to know',
      items: [
        { q: 'How long does it take?', a: 'A one-page site takes about a week, a bigger one 1–2 weeks. Sending your texts and photos early speeds it up most.' },
        { q: 'What else do I pay for?', a: 'Only the domain, about €10–15 a year, registered in your name. Hosting for sites like this is usually free.' },
        { q: "What if I don't like the design?", a: 'You see the first screen for free before paying anything. After that there are rounds of changes, so no surprises at the end.' },
        { q: 'Can I change the texts later?', a: 'Yes. I show you how to update texts and prices. Or just message me: a small edit takes a few minutes.' },
      ],
    },
    contact: { title: ["Let's", 'talk'], button: 'Write on WhatsApp', wa: 'Hi Yevhenii, I would like to discuss a website.', speak: 'I reply in English, Ukrainian and Russian.', copy: 'Copy', copied: 'Copied', hold: 'Press and hold to copy', city: 'Bratislava', top: 'Back to top' },
  },
  sk: {
    meta: {
      title: 'Tvorba webov a online rezervácií pre malé firmy v Bratislave',
      description:
        'Web pre salón, servis či malú firmu v Bratislave od 260 €. Online rezervácie, Discord a Telegram boty, AI automatizácia. Návrh prvej obrazovky zadarmo. SK · UA · EN · RU.',
    },
    nav: { home: 'Domov', services: 'Služby', work: 'Práce', pricing: 'Cenník', faq: 'Otázky', contact: 'Kontakt', label: 'Hlavná navigácia', langs: 'Jazyk', sections: 'Sekcie' },
    hero: { title: ['Vaša firma', 'rastie online'], lead: 'Weby, online rezervácie a boty pre malé firmy.', cta: 'Prebrať projekt' },
    services: [
      { title: 'Weby', text: 'Rýchle, až v štyroch jazykoch, pekné aj na mobile', price: 'od 260 €', wa: 'Dobrý deň, mám záujem o web.' },
      { title: 'Online rezervácie', text: 'Klienti sa objednajú sami, vám príde správa', price: 'od 160 €', wa: 'Dobrý deň, mám záujem o online rezervácie.' },
      { title: 'Discord a Telegram boty', text: 'Roly, pripomienky, štatistiky a automatické odpovede', price: 'od 140 €', wa: 'Dobrý deň, mám záujem o bota.' },
      { title: 'AI automatizácia', text: 'Dopyty roztriedené, odpovede pripravené', price: 'od 230 €', wa: 'Dobrý deň, chcem automatizovať spracovanie dopytov.' },
    ],
    work: { title: 'Práce', text: 'Dva ukážkové weby, ktoré si môžete preklikať. Prevádzkujem aj vlastného Discord bota pre Dota 2.', demo: 'Otvoriť demo', salon: 'Salón s online rezerváciou', autoservis: 'Autoservis s cenami', more: 'Ďalšie:', links: ['E-shop s kávou na WooCommerce', 'Zber katalógu do Excelu', 'Shorts maker'] },
    pricing: {
      title: 'Pevné ceny',
      text: 'Prvú obrazovku webu uvidíte zadarmo ešte pred platbou.',
      tag: 'Odporúčam',
      choose: 'Vybrať',
      items: [
        { name: 'Štart', price: '260 €', text: 'Jedna stránka, jeden jazyk. Približne týždeň.', wa: 'Dobrý deň, mám záujem o balík Štart.' },
        { name: 'Biznis', price: '470 €', text: 'Až 5 stránok, 2 jazyky, Google Mapy.', wa: 'Dobrý deň, mám záujem o balík Biznis.', recommended: true },
        { name: 'Biznis + rezervácie', price: '630 €', text: 'Všetko z balíka Biznis a k tomu online rezervácie.', wa: 'Dobrý deň, mám záujem o balík Biznis + rezervácie.' },
      ],
    },
    faq: {
      title: 'Dobré vedieť',
      items: [
        { q: 'Ako dlho to trvá?', a: 'Jednostránkový web približne týždeň, väčší 1–2 týždne. Najviac to urýchli, keď mi včas pošlete texty a fotky.' },
        { q: 'Za čo ešte platím?', a: 'Iba za doménu, približne 10–15 € ročne, registrovanú na vaše meno. Hosting je pri takýchto weboch zvyčajne zadarmo.' },
        { q: 'Čo ak sa mi dizajn nebude páčiť?', a: 'Prvú obrazovku uvidíte zadarmo ešte pred platbou. Potom nasledujú kolá úprav, takže na konci vás nič neprekvapí.' },
        { q: 'Môžem neskôr meniť texty?', a: 'Áno. Ukážem vám, ako upraviť texty a ceny. Alebo mi jednoducho napíšte: drobná úprava zaberie pár minút.' },
      ],
    },
    contact: { title: ['Napíšte', 'mi'], button: 'Napísať na WhatsApp', wa: 'Dobrý deň, mám záujem o web. Môžeme to prebrať?', speak: 'Odpovedám po anglicky, ukrajinsky a rusky.', copy: 'Kopírovať', copied: 'Skopírované', hold: 'Podržte a skopírujte', city: 'Bratislava', top: 'Hore' },
  },
  uk: {
    meta: {
      title: 'Сайти, онлайн-запис і боти для малого бізнесу в Братиславі',
      description:
        'Сайт для салону, сервісу чи малого бізнесу в Братиславі від 260 €. Онлайн-запис, боти для Discord і Telegram, AI-автоматизація. Перший екран безкоштовно. SK · UA · EN · RU.',
    },
    nav: { home: 'Головна', services: 'Послуги', work: 'Роботи', pricing: 'Ціни', faq: 'Питання', contact: 'Контакти', label: 'Головна навігація', langs: 'Мова', sections: 'Розділи' },
    hero: { title: ['Ваш бізнес', 'росте онлайн'], lead: 'Сайти, онлайн-запис і боти для малого бізнесу.', cta: 'Обговорити проєкт' },
    services: [
      { title: 'Сайти', text: 'Швидкі, до чотирьох мов, зручні на телефоні', price: 'від 260 €', wa: 'Добрий день! Мені потрібен сайт.' },
      { title: 'Онлайн-запис', text: 'Клієнти записуються самі, вам приходить повідомлення', price: 'від 160 €', wa: 'Добрий день! Мені потрібен онлайн-запис.' },
      { title: 'Боти Discord і Telegram', text: 'Ролі, нагадування, статистика й автовідповіді', price: 'від 140 €', wa: 'Добрий день! Мені потрібен бот.' },
      { title: 'AI-автоматизація', text: 'Заявки розсортовані, відповіді підготовлені', price: 'від 230 €', wa: 'Добрий день! Хочу автоматизувати обробку заявок.' },
    ],
    work: { title: 'Роботи', text: 'Два демосайти, які можна поклікати. А ще в мене працює власний Discord-бот для Dota 2.', demo: 'Відкрити демо', salon: 'Салон з онлайн-записом', autoservis: 'Автосервіс із цінами', more: 'Ще:', links: ['Магазин кави на WooCommerce', 'Збір каталогу в Excel', 'Shorts maker'] },
    pricing: {
      title: 'Фіксовані ціни',
      text: 'Перший екран сайту ви побачите безкоштовно, ще до оплати.',
      tag: 'Раджу',
      choose: 'Обрати',
      items: [
        { name: 'Старт', price: '260 €', text: 'Одна сторінка, одна мова. Приблизно тиждень.', wa: 'Добрий день! Мене цікавить пакет «Старт».' },
        { name: 'Бізнес', price: '470 €', text: 'До 5 сторінок, 2 мови, Google Карти.', wa: 'Добрий день! Мене цікавить пакет «Бізнес».', recommended: true },
        { name: 'Бізнес + запис', price: '630 €', text: 'Усе з пакета «Бізнес», а ще онлайн-запис.', wa: 'Добрий день! Мене цікавить пакет «Бізнес + запис».' },
      ],
    },
    faq: {
      title: 'Варто знати',
      items: [
        { q: 'Скільки часу це займе?', a: 'Односторінковий сайт приблизно тиждень, більший 1–2 тижні. Найбільше прискорює, коли ви вчасно надсилаєте тексти й фото.' },
        { q: 'За що ще треба платити?', a: 'Лише за домен, приблизно 10–15 € на рік, зареєстрований на ваше ім’я. Хостинг для таких сайтів зазвичай безкоштовний.' },
        { q: 'А якщо дизайн не сподобається?', a: 'Перший екран ви побачите безкоштовно ще до оплати. Далі є раунди правок, тож наприкінці жодних сюрпризів.' },
        { q: 'Чи зможу я потім змінювати тексти?', a: 'Так. Покажу, як змінювати тексти й ціни. Або просто напишіть мені: дрібна правка займає кілька хвилин.' },
      ],
    },
    contact: { title: ['Пишіть', 'мені'], button: 'Написати у WhatsApp', wa: 'Добрий день! Хочу обговорити сайт.', speak: 'Відповідаю українською, англійською та російською.', copy: 'Копіювати', copied: 'Скопійовано', hold: 'Утримуйте, щоб скопіювати', city: 'Братислава', top: 'Нагору' },
  },
  ru: {
    meta: {
      title: 'Сайты, онлайн-запись и боты для малого бизнеса в Братиславе',
      description:
        'Сайт для салона, сервиса или малого бизнеса в Братиславе от 260 €. Онлайн-запись, боты для Discord и Telegram, AI-автоматизация. Первый экран бесплатно. SK · UA · EN · RU.',
    },
    nav: { home: 'Главная', services: 'Услуги', work: 'Работы', pricing: 'Цены', faq: 'Вопросы', contact: 'Контакты', label: 'Основная навигация', langs: 'Язык', sections: 'Разделы' },
    hero: { title: ['Ваш бизнес', 'растёт онлайн'], lead: 'Сайты, онлайн-запись и боты для малого бизнеса.', cta: 'Обсудить проект' },
    services: [
      { title: 'Сайты', text: 'Быстрые, до четырёх языков, удобные на телефоне', price: 'от 260 €', wa: 'Здравствуйте! Мне нужен сайт.' },
      { title: 'Онлайн-запись', text: 'Клиенты записываются сами, вам приходит сообщение', price: 'от 160 €', wa: 'Здравствуйте! Мне нужна онлайн-запись.' },
      { title: 'Боты Discord и Telegram', text: 'Роли, напоминания, статистика и автоответы', price: 'от 140 €', wa: 'Здравствуйте! Мне нужен бот.' },
      { title: 'AI-автоматизация', text: 'Заявки рассортированы, ответы подготовлены', price: 'от 230 €', wa: 'Здравствуйте! Хочу автоматизировать обработку заявок.' },
    ],
    work: { title: 'Работы', text: 'Два демосайта, которые можно покликать. А ещё у меня работает собственный Discord-бот для Dota 2.', demo: 'Открыть демо', salon: 'Салон с онлайн-записью', autoservis: 'Автосервис с ценами', more: 'Ещё:', links: ['Магазин кофе на WooCommerce', 'Сбор каталога в Excel', 'Shorts maker'] },
    pricing: {
      title: 'Точные цены',
      text: 'Первый экран сайта вы увидите бесплатно, ещё до оплаты.',
      tag: 'Советую',
      choose: 'Выбрать',
      items: [
        { name: 'Старт', price: '260 €', text: 'Одна страница, один язык. Примерно неделя.', wa: 'Здравствуйте! Меня интересует пакет «Старт».' },
        { name: 'Бизнес', price: '470 €', text: 'До 5 страниц, 2 языка, Google Карты.', wa: 'Здравствуйте! Меня интересует пакет «Бизнес».', recommended: true },
        { name: 'Бизнес + запись', price: '630 €', text: 'Всё из пакета «Бизнес» плюс онлайн-запись.', wa: 'Здравствуйте! Меня интересует пакет «Бизнес + запись».' },
      ],
    },
    faq: {
      title: 'Полезно знать',
      items: [
        { q: 'Сколько времени это займёт?', a: 'Одностраничный сайт примерно неделю, сайт побольше 1–2 недели. Сильнее всего ускоряет, когда вы вовремя присылаете тексты и фото.' },
        { q: 'За что ещё нужно платить?', a: 'Только за домен, около 10–15 € в год, оформленный на ваше имя. Хостинг для таких сайтов обычно бесплатный.' },
        { q: 'А если дизайн не понравится?', a: 'Первый экран вы увидите бесплатно ещё до оплаты. Дальше есть раунды правок, так что в конце никаких сюрпризов.' },
        { q: 'Смогу ли я потом менять тексты?', a: 'Да. Покажу, как менять тексты и цены. Или просто напишите мне: мелкая правка занимает пару минут.' },
      ],
    },
    contact: { title: ['Пишите', 'мне'], button: 'Написать в WhatsApp', wa: 'Здравствуйте! Хочу обсудить сайт.', speak: 'Отвечаю на украинском, английском и русском.', copy: 'Копировать', copied: 'Скопировано', hold: 'Удерживайте, чтобы скопировать', city: 'Братислава', top: 'Наверх' },
  },
};
