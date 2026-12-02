// Все тексты сайта на четырёх языках. Чтобы поменять текст, правь его здесь:
// вёрстка (src/components/Home.astro) берёт слова только отсюда.

import type { Lang } from '../data/site';

type Project = {
  title: string;
  tag: string;
  text: string;
  stack: string[];
  live: boolean; // true = готово и работает, false = в работе
};

type Dict = {
  meta: { title: string; description: string };
  nav: { services: string; work: string; process: string; contact: string };
  hero: {
    status: string;
    title: string;
    titleEm: string;
    lead: string;
    cta: string;
    cta2: string;
    facts: [string, string][];
  };
  services: { label: string; title: string; items: { title: string; text: string; price: string }[] };
  work: { label: string; title: string; live: string; wip: string; channel: string; items: Project[] };
  why: { label: string; title: string; items: { title: string; text: string }[] };
  process: { label: string; title: string; steps: { title: string; text: string }[] };
  contact: { label: string; title: string; text: string };
  footer: string;
};

const stacks = {
  bot: ['Python', 'discord.py', 'OpenDota API', 'aiohttp'],
  shorts: ['Python', 'ffmpeg', 'TTS', 'Whisper'],
  tiktok: ['Python', 'ffmpeg', 'TTS', 'AI images'],
  booking: ['Astro', 'Telegram Bot API', 'Vercel'],
};

export const ui: Record<Lang, Dict> = {
  en: {
    meta: {
      title: 'Websites, bots and AI automation for small business',
      description:
        'Developer in Bratislava. Fast multilingual websites, online booking, Discord and Telegram bots, AI automation. SK · UA · EN · RU.',
    },
    nav: { services: 'Services', work: 'Work', process: 'Process', contact: 'Contact' },
    hero: {
      status: 'Taking new projects',
      title: 'Websites, bots and AI automation —',
      titleEm: 'built fast, built to work.',
      lead: "I'm a developer and a student at STU in Bratislava. I help small businesses in Slovakia and across Europe get online: a fast multilingual website, online booking, a bot that answers your clients. I work in Slovak, Ukrainian, English and Russian.",
      cta: 'Discuss a project',
      cta2: 'See my work',
      facts: [
        ['4', 'languages I work in'],
        ['24/7', 'my Discord bot is online'],
        ['1–2 wk', 'typical website launch'],
      ],
    },
    services: {
      label: 'Services',
      title: 'What I can do for you',
      items: [
        {
          title: 'Website for your business',
          text: 'A landing page or small site in up to four languages. Looks great on a phone, loads in a second, easy to find on Google.',
          price: 'from €300',
        },
        {
          title: 'Online booking and forms',
          text: 'Clients book a time or send a request on their own, and you get it by email or Telegram. No more calls at 10 pm.',
          price: 'from €200',
        },
        {
          title: 'Discord and Telegram bots',
          text: 'Bots for communities, streamers and shops: roles, reminders, stats, auto-replies, paid features right inside Discord.',
          price: 'from €150',
        },
        {
          title: 'AI automation',
          text: 'A request comes in, lands in your spreadsheet or CRM, and AI drafts the reply. Less copy-paste, faster answers.',
          price: 'from €250',
        },
      ],
    },
    work: {
      label: 'Work',
      title: 'Projects I built and run',
      live: 'Live',
      wip: 'In progress',
      channel: 'Open the channel',
      items: [
        {
          title: 'Discord bot for a Dota 2 community',
          tag: 'Discord bot',
          text: 'Player profiles and match stats from the OpenDota API, party search, role and nickname setup, reminders, a random hero picker. Runs 24/7 with auto-restart.',
          stack: stacks.bot,
          live: true,
        },
        {
          title: 'Shorts pipeline for my YouTube channel',
          tag: 'Content automation',
          text: 'My Dota 2 channel “DOTA IN 30 SECONDS”. Scripts turn a written scenario into a finished 30-second vertical video with voice-over and subtitles, and new videos go out on a daily schedule.',
          stack: stacks.shorts,
          live: true,
        },
        {
          title: 'Story video generator for TikTok',
          tag: 'Content automation',
          text: 'Turns short stories in Slovak into vertical videos: voice-over, generated images and captions, rendered in one command.',
          stack: stacks.tiktok,
          live: true,
        },
        {
          title: 'Booking site for a local salon',
          tag: 'Demo project',
          text: 'A multilingual site (SK / UA / EN) with online booking and an instant Telegram notification for the owner.',
          stack: stacks.booking,
          live: false,
        },
      ],
    },
    why: {
      label: 'Why me',
      title: 'Working with me is simple',
      items: [
        { title: 'I speak your language', text: 'Slovak, Ukrainian, English or Russian: we will understand each other, and so will your clients.' },
        { title: 'Fixed price upfront', text: 'You know the cost and the deadline before I start. No surprises at the end.' },
        { title: 'Fast thanks to AI tools', text: 'I build with modern AI tools, so a site takes days, not months. I review and test every line myself.' },
        { title: 'I stay in touch', text: 'After launch I am still here: small fixes, advice, help with the next step.' },
      ],
    },
    process: {
      label: 'Process',
      title: 'How we work together',
      steps: [
        { title: 'Short chat', text: 'You tell me about your business and the goal. 15–20 minutes, free.' },
        { title: 'Plan and price', text: 'I send a plan, a timeline and a fixed price.' },
        { title: 'Build with previews', text: 'You watch progress on a live link and comment along the way.' },
        { title: 'Launch', text: 'Domain, hosting, Google: I set everything up and hand it over.' },
      ],
    },
    contact: {
      label: 'Contact',
      title: "Have a project? Let's talk.",
      text: 'Write in any of the four languages. I usually reply within a day.',
    },
    footer: 'Built with Astro. Hosted on GitHub Pages.',
  },

  sk: {
    meta: {
      title: 'Weby, boty a AI automatizácia pre malé firmy',
      description:
        'Vývojár v Bratislave. Rýchle viacjazyčné weby, online rezervácie, Discord a Telegram boty, AI automatizácia. SK · UA · EN · RU.',
    },
    nav: { services: 'Služby', work: 'Práce', process: 'Postup', contact: 'Kontakt' },
    hero: {
      status: 'Prijímam nové projekty',
      title: 'Weby, boty a AI automatizácia —',
      titleEm: 'rýchlo a tak, aby fungovali.',
      lead: 'Som vývojár a študent STU v Bratislave. Pomáham malým firmám na Slovensku a v Európe dostať sa online: rýchly viacjazyčný web, online rezervácie, bot, ktorý odpovedá vašim zákazníkom. Komunikujem po slovensky, ukrajinsky, anglicky a rusky.',
      cta: 'Prebrať projekt',
      cta2: 'Pozrieť práce',
      facts: [
        ['4', 'jazyky, v ktorých pracujem'],
        ['24/7', 'beží môj Discord bot'],
        ['1–2 týž.', 'bežné spustenie webu'],
      ],
    },
    services: {
      label: 'Služby',
      title: 'S čím vám pomôžem',
      items: [
        {
          title: 'Web pre vašu firmu',
          text: 'Landing page alebo menší web až v štyroch jazykoch. Pekný na mobile, načíta sa za sekundu, ľahko sa nájde na Googli.',
          price: 'od 300 €',
        },
        {
          title: 'Online rezervácie a formuláre',
          text: 'Zákazníci si sami rezervujú termín alebo pošlú dopyt a vy ho dostanete na e-mail alebo do Telegramu. Žiadne telefonáty o desiatej večer.',
          price: 'od 200 €',
        },
        {
          title: 'Discord a Telegram boty',
          text: 'Boty pre komunity, streamerov a obchody: roly, pripomienky, štatistiky, automatické odpovede, platené funkcie priamo v Discorde.',
          price: 'od 150 €',
        },
        {
          title: 'AI automatizácia',
          text: 'Príde dopyt, uloží sa do tabuľky alebo CRM a AI pripraví návrh odpovede. Menej kopírovania, rýchlejšie odpovede.',
          price: 'od 250 €',
        },
      ],
    },
    work: {
      label: 'Práce',
      title: 'Projekty, ktoré som postavil a prevádzkujem',
      live: 'Funguje',
      wip: 'Rozpracované',
      channel: 'Otvoriť kanál',
      items: [
        {
          title: 'Discord bot pre Dota 2 komunitu',
          tag: 'Discord bot',
          text: 'Profily hráčov a štatistiky zápasov z OpenDota API, hľadanie partie, nastavenie rolí a prezývok, pripomienky, náhodný hrdina. Beží 24/7 s automatickým reštartom.',
          stack: stacks.bot,
          live: true,
        },
        {
          title: 'Výroba Shorts pre môj YouTube kanál',
          tag: 'Automatizácia obsahu',
          text: 'Môj Dota 2 kanál „DOTA ZA 30 SEKÚND“. Skripty zmenia napísaný scenár na hotové 30-sekundové vertikálne video s hlasom a titulkami a nové videá vychádzajú podľa denného plánu.',
          stack: stacks.shorts,
          live: true,
        },
        {
          title: 'Generátor príbehových videí pre TikTok',
          tag: 'Automatizácia obsahu',
          text: 'Z krátkych príbehov v slovenčine robí vertikálne videá: hlas, generované obrázky a titulky, všetko jedným príkazom.',
          stack: stacks.tiktok,
          live: true,
        },
        {
          title: 'Rezervačný web pre miestny salón',
          tag: 'Demo projekt',
          text: 'Viacjazyčný web (SK / UA / EN) s online rezerváciou a okamžitou notifikáciou majiteľovi do Telegramu.',
          stack: stacks.booking,
          live: false,
        },
      ],
    },
    why: {
      label: 'Prečo ja',
      title: 'Spolupráca so mnou je jednoduchá',
      items: [
        { title: 'Hovorím vaším jazykom', text: 'Po slovensky, ukrajinsky, anglicky alebo rusky: porozumieme si my aj vaši zákazníci.' },
        { title: 'Pevná cena vopred', text: 'Cenu a termín poznáte skôr, ako začnem. Na konci žiadne prekvapenia.' },
        { title: 'Rýchlo vďaka AI nástrojom', text: 'Pracujem s modernými AI nástrojmi, takže web je hotový za dni, nie mesiace. Každý riadok kontrolujem a testujem sám.' },
        { title: 'Ostávam v kontakte', text: 'Po spustení som stále k dispozícii: drobné úpravy, rady, pomoc s ďalším krokom.' },
      ],
    },
    process: {
      label: 'Postup',
      title: 'Ako spolupracujeme',
      steps: [
        { title: 'Krátky rozhovor', text: 'Poviete mi o firme a cieli. 15–20 minút, zadarmo.' },
        { title: 'Plán a cena', text: 'Pošlem plán, termín a pevnú cenu.' },
        { title: 'Práca s náhľadmi', text: 'Priebeh sledujete na živom odkaze a priebežne komentujete.' },
        { title: 'Spustenie', text: 'Doména, hosting, Google: všetko nastavím a odovzdám.' },
      ],
    },
    contact: {
      label: 'Kontakt',
      title: 'Máte projekt? Poďme sa porozprávať.',
      text: 'Napíšte v ktoromkoľvek zo štyroch jazykov. Zvyčajne odpovedám do jedného dňa.',
    },
    footer: 'Postavené na Astro. Hosting GitHub Pages.',
  },

  uk: {
    meta: {
      title: 'Сайти, боти та AI-автоматизація для малого бізнесу',
      description:
        'Розробник у Братиславі. Швидкі багатомовні сайти, онлайн-запис, боти для Discord і Telegram, AI-автоматизація. SK · UA · EN · RU.',
    },
    nav: { services: 'Послуги', work: 'Роботи', process: 'Процес', contact: 'Контакт' },
    hero: {
      status: 'Беру нові проєкти',
      title: 'Сайти, боти та AI-автоматизація —',
      titleEm: 'швидко і так, щоб працювали.',
      lead: 'Я розробник і студент STU у Братиславі. Допомагаю малому бізнесу в Словаччині та Європі вийти в онлайн: швидкий багатомовний сайт, онлайн-запис, бот, який відповідає вашим клієнтам. Працюю словацькою, українською, англійською та російською.',
      cta: 'Обговорити проєкт',
      cta2: 'Подивитися роботи',
      facts: [
        ['4', 'мови, якими працюю'],
        ['24/7', 'працює мій Discord-бот'],
        ['1–2 тиж.', 'звичайний запуск сайту'],
      ],
    },
    services: {
      label: 'Послуги',
      title: 'Чим я можу допомогти',
      items: [
        {
          title: 'Сайт для вашого бізнесу',
          text: 'Лендинг або невеликий сайт до чотирьох мов. Гарний на телефоні, завантажується за секунду, легко знаходиться в Google.',
          price: 'від 300 €',
        },
        {
          title: 'Онлайн-запис і форми',
          text: 'Клієнти самі записуються на час або залишають заявку, а ви отримуєте її на пошту чи в Telegram. Більше жодних дзвінків о десятій вечора.',
          price: 'від 200 €',
        },
        {
          title: 'Боти для Discord і Telegram',
          text: 'Боти для спільнот, стрімерів і магазинів: ролі, нагадування, статистика, автовідповіді, платні функції прямо в Discord.',
          price: 'від 150 €',
        },
        {
          title: 'AI-автоматизація',
          text: 'Надходить заявка, потрапляє в таблицю чи CRM, а AI готує чернетку відповіді. Менше копіювання, швидші відповіді.',
          price: 'від 250 €',
        },
      ],
    },
    work: {
      label: 'Роботи',
      title: 'Проєкти, які я зробив і підтримую',
      live: 'Працює',
      wip: 'У роботі',
      channel: 'Відкрити канал',
      items: [
        {
          title: 'Discord-бот для спільноти Dota 2',
          tag: 'Discord-бот',
          text: 'Профілі гравців і статистика матчів з OpenDota API, пошук паті, налаштування ролей і ніків, нагадування, випадковий герой. Працює 24/7 з автоперезапуском.',
          stack: stacks.bot,
          live: true,
        },
        {
          title: 'Виробництво Shorts для мого YouTube-каналу',
          tag: 'Автоматизація контенту',
          text: 'Мій канал про Dota 2 «ДОТА ЗА 30 СЕКУНД». Скрипти перетворюють написаний сценарій на готове 30-секундне вертикальне відео з озвученням і субтитрами, а нові ролики виходять за щоденним розкладом.',
          stack: stacks.shorts,
          live: true,
        },
        {
          title: 'Генератор відео-історій для TikTok',
          tag: 'Автоматизація контенту',
          text: 'Перетворює короткі історії словацькою на вертикальні відео: озвучення, згенеровані картинки та субтитри однією командою.',
          stack: stacks.tiktok,
          live: true,
        },
        {
          title: 'Сайт із записом для місцевого салону',
          tag: 'Демо-проєкт',
          text: 'Багатомовний сайт (SK / UA / EN) з онлайн-записом і миттєвим сповіщенням власнику в Telegram.',
          stack: stacks.booking,
          live: false,
        },
      ],
    },
    why: {
      label: 'Чому я',
      title: 'Працювати зі мною просто',
      items: [
        { title: 'Говорю вашою мовою', text: 'Словацькою, українською, англійською чи російською: зрозуміємо одне одного ми й ваші клієнти.' },
        { title: 'Фіксована ціна наперед', text: 'Ціну і термін ви знаєте ще до початку роботи. Жодних сюрпризів наприкінці.' },
        { title: 'Швидко завдяки AI-інструментам', text: 'Я працюю із сучасними AI-інструментами, тож сайт готовий за дні, а не місяці. Кожен рядок перевіряю і тестую сам.' },
        { title: 'Залишаюся на зв’язку', text: 'Після запуску я поруч: дрібні правки, поради, допомога з наступним кроком.' },
      ],
    },
    process: {
      label: 'Процес',
      title: 'Як ми працюємо',
      steps: [
        { title: 'Коротка розмова', text: 'Ви розповідаєте про бізнес і мету. 15–20 хвилин, безкоштовно.' },
        { title: 'План і ціна', text: 'Надсилаю план, терміни та фіксовану ціну.' },
        { title: 'Робота з превʼю', text: 'Ви бачите прогрес за живим посиланням і коментуєте по ходу.' },
        { title: 'Запуск', text: 'Домен, хостинг, Google: усе налаштую і передам вам.' },
      ],
    },
    contact: {
      label: 'Контакт',
      title: 'Є проєкт? Поговорімо.',
      text: 'Пишіть будь-якою з чотирьох мов. Зазвичай відповідаю протягом дня.',
    },
    footer: 'Зроблено на Astro. Хостинг GitHub Pages.',
  },

  ru: {
    meta: {
      title: 'Сайты, боты и AI-автоматизация для малого бизнеса',
      description:
        'Разработчик в Братиславе. Быстрые многоязычные сайты, онлайн-запись, боты для Discord и Telegram, AI-автоматизация. SK · UA · EN · RU.',
    },
    nav: { services: 'Услуги', work: 'Работы', process: 'Процесс', contact: 'Контакт' },
    hero: {
      status: 'Беру новые проекты',
      title: 'Сайты, боты и AI-автоматизация —',
      titleEm: 'быстро и так, чтобы работали.',
      lead: 'Я разработчик и студент STU в Братиславе. Помогаю малому бизнесу в Словакии и Европе выйти в онлайн: быстрый многоязычный сайт, онлайн-запись, бот, который отвечает вашим клиентам. Работаю на словацком, украинском, английском и русском.',
      cta: 'Обсудить проект',
      cta2: 'Посмотреть работы',
      facts: [
        ['4', 'языка, на которых работаю'],
        ['24/7', 'работает мой Discord-бот'],
        ['1–2 нед.', 'обычный запуск сайта'],
      ],
    },
    services: {
      label: 'Услуги',
      title: 'Чем я могу помочь',
      items: [
        {
          title: 'Сайт для вашего бизнеса',
          text: 'Лендинг или небольшой сайт до четырёх языков. Хорошо выглядит на телефоне, загружается за секунду, легко находится в Google.',
          price: 'от 300 €',
        },
        {
          title: 'Онлайн-запись и формы',
          text: 'Клиенты сами записываются на время или оставляют заявку, а вы получаете её на почту или в Telegram. Больше никаких звонков в десять вечера.',
          price: 'от 200 €',
        },
        {
          title: 'Боты для Discord и Telegram',
          text: 'Боты для сообществ, стримеров и магазинов: роли, напоминания, статистика, автоответы, платные функции прямо в Discord.',
          price: 'от 150 €',
        },
        {
          title: 'AI-автоматизация',
          text: 'Приходит заявка, попадает в таблицу или CRM, а AI готовит черновик ответа. Меньше копипаста, быстрее ответы.',
          price: 'от 250 €',
        },
      ],
    },
    work: {
      label: 'Работы',
      title: 'Проекты, которые я сделал и поддерживаю',
      live: 'Работает',
      wip: 'В работе',
      channel: 'Открыть канал',
      items: [
        {
          title: 'Discord-бот для сообщества Dota 2',
          tag: 'Discord-бот',
          text: 'Профили игроков и статистика матчей из OpenDota API, поиск пати, настройка ролей и ников, напоминания, случайный герой. Работает 24/7 с автоперезапуском.',
          stack: stacks.bot,
          live: true,
        },
        {
          title: 'Производство Shorts для моего YouTube-канала',
          tag: 'Автоматизация контента',
          text: 'Мой канал про Dota 2 «ДОТА ЗА 30 СЕКУНД». Скрипты превращают написанный сценарий в готовое 30-секундное вертикальное видео с озвучкой и субтитрами, а новые ролики выходят по ежедневному расписанию.',
          stack: stacks.shorts,
          live: true,
        },
        {
          title: 'Генератор видео-историй для TikTok',
          tag: 'Автоматизация контента',
          text: 'Превращает короткие истории на словацком в вертикальные видео: озвучка, сгенерированные картинки и субтитры одной командой.',
          stack: stacks.tiktok,
          live: true,
        },
        {
          title: 'Сайт с записью для местного салона',
          tag: 'Демо-проект',
          text: 'Многоязычный сайт (SK / UA / EN) с онлайн-записью и мгновенным уведомлением владельцу в Telegram.',
          stack: stacks.booking,
          live: false,
        },
      ],
    },
    why: {
      label: 'Почему я',
      title: 'Работать со мной просто',
      items: [
        { title: 'Говорю на вашем языке', text: 'Словацкий, украинский, английский или русский: поймём друг друга и мы, и ваши клиенты.' },
        { title: 'Фиксированная цена заранее', text: 'Цену и срок вы знаете до начала работы. Никаких сюрпризов в конце.' },
        { title: 'Быстро благодаря AI-инструментам', text: 'Я работаю с современными AI-инструментами, поэтому сайт готов за дни, а не месяцы. Каждую строку проверяю и тестирую сам.' },
        { title: 'Остаюсь на связи', text: 'После запуска я рядом: мелкие правки, советы, помощь со следующим шагом.' },
      ],
    },
    process: {
      label: 'Процесс',
      title: 'Как мы работаем',
      steps: [
        { title: 'Короткий разговор', text: 'Вы рассказываете о бизнесе и цели. 15–20 минут, бесплатно.' },
        { title: 'План и цена', text: 'Присылаю план, сроки и фиксированную цену.' },
        { title: 'Работа с превью', text: 'Вы видите прогресс по живой ссылке и комментируете по ходу.' },
        { title: 'Запуск', text: 'Домен, хостинг, Google: всё настрою и передам вам.' },
      ],
    },
    contact: {
      label: 'Контакт',
      title: 'Есть проект? Давайте обсудим.',
      text: 'Пишите на любом из четырёх языков. Обычно отвечаю в течение дня.',
    },
    footer: 'Сделано на Astro. Хостинг GitHub Pages.',
  },
};
