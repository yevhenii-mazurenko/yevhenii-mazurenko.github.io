// Все тексты сайта на четырёх языках. Чтобы поменять текст, правь его здесь:
// вёрстка (src/components/Home.astro) берёт слова только отсюда.

import type { Lang } from '../data/site';

type Project = {
  title: string;
  tag: string;
  text: string;
  stack: string[];
  live: boolean; // true = готово и работает, false = в работе
  link?: { href: string; kind: 'demo' | 'code' | 'channel' }; // кнопка под карточкой
};

type Dict = {
  meta: { title: string; description: string };
  nav: { services: string; work: string; pricing: string; process: string; contact: string; label: string; langs: string };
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
  work: { label: string; title: string; live: string; wip: string; links: Record<'demo' | 'code' | 'channel', string>; items: Project[] };
  // Пакеты с ценами. popular = true подсвечивает карточку
  pricing: {
    label: string;
    title: string;
    lead: string;
    popular: string;
    items: { name: string; price: string; text: string; features: string[]; popular?: boolean }[];
    notes: string[];
  };
  faq: { label: string; title: string; items: { q: string; a: string }[] };
  why: { label: string; title: string; items: { title: string; text: string }[] };
  process: { label: string; title: string; steps: { title: string; text: string }[] };
  contact: { label: string; title: string; text: string; waText: string; waFloat: string };
  footer: string;
};

const stacks = {
  bot: ['Python', 'discord.py', 'SQLite', 'OpenDota API'],
  shorts: ['Python', 'ffmpeg', 'TTS', 'Whisper'],
  tiktok: ['Python', 'ffmpeg', 'TTS', 'AI images'],
  salon: ['HTML', 'CSS', 'GitHub Pages'],
  autoservis: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
  woo: ['WordPress', 'WooCommerce', 'PHP', 'Python'],
  scraper: ['Python', 'requests', 'BeautifulSoup', 'openpyxl'],
  shortsMaker: ['Python', 'faster-whisper', 'ffmpeg'],
};

// Ссылки на живые демо и код (общие для всех языков).
const repo = 'https://github.com/yevhenii-mazurenko/portfolio/tree/main';
const links = {
  bot: { kind: 'code', href: 'https://github.com/yevhenii-mazurenko/dota-discord-bot' },
  salon: { kind: 'demo', href: 'https://yevhenii-mazurenko.github.io/salon-demo/' },
  autoservis: { kind: 'demo', href: 'https://yevhenii-mazurenko.github.io/autoservis-demo/' },
  woo: {
    kind: 'demo',
    href: 'https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/yevhenii-mazurenko/portfolio/main/woo-demo/dist/blueprint.json',
  },
  scraper: { kind: 'code', href: `${repo}/scraper-demo` },
  shortsMaker: { kind: 'code', href: `${repo}/shorts-maker` },
  channel: { kind: 'channel', href: 'https://www.youtube.com/@dota30sec' },
} as const;

export const ui: Record<Lang, Dict> = {
  en: {
    meta: {
      title: 'Websites, online booking and bots for small business in Bratislava',
      description:
        'Websites from €290 for salons, services and small shops in Bratislava. Online booking, Discord and Telegram bots, AI automation. Free first-screen design. SK · UA · EN · RU.',
    },
    nav: { services: 'Services', work: 'Work', pricing: 'Prices', process: 'Process', contact: 'Contact', label: 'Main navigation', langs: 'Language' },
    hero: {
      status: 'Taking new projects',
      title: 'Websites, bots and AI automation —',
      titleEm: 'built fast, built to work.',
      lead: "I'm a developer and a student at STU in Bratislava. I help small businesses in Slovakia and across Europe get online: a fast multilingual website, online booking, a bot that answers your clients. I speak English, Ukrainian and Russian, and build sites in Slovak too.",
      cta: 'Discuss a project',
      cta2: 'See my work',
      facts: [
        ['4', 'languages for your site'],
        ['8', 'working projects'],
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
          price: 'from €290',
        },
        {
          title: 'Online booking and forms',
          text: 'Clients book a time or send a request on their own, and you get it by email or Telegram. No more calls at 10 pm.',
          price: 'from €180',
        },
        {
          title: 'Discord and Telegram bots',
          text: 'Bots for communities, streamers and shops: roles, reminders, stats, auto-replies, paid features right inside Discord.',
          price: 'from €140',
        },
        {
          title: 'AI automation',
          text: 'A request comes in, lands in your spreadsheet or CRM, and AI drafts the reply. Less copy-paste, faster answers.',
          price: 'from €230',
        },
      ],
    },
    work: {
      label: 'Work',
      title: 'Projects I built and run',
      live: 'Live',
      wip: 'In progress',
      links: { demo: 'Open live demo', code: 'View code', channel: 'Open the channel' },
      items: [
        {
          title: 'Discord bot for a Dota 2 community',
          tag: 'Discord bot',
          text: 'Sets members’ nicknames to their in-game names, hands out position roles, gathers parties with one command and shows player stats from OpenDota. Works on any server: admins configure it right in Discord, in English or Russian.',
          stack: stacks.bot,
          live: true,
          link: links.bot,
        },
        {
          title: 'Salon website with online booking',
          tag: 'Website demo',
          text: 'Concept site for a fictional Bratislava salon “Lumi Studio”: price list, booking flow (service → day → time) designed for phones, reviews, map and opening hours. One fast HTML/CSS page, no templates. Real booking connects to Bookio, Reservio, Fresha or a custom widget.',
          stack: stacks.salon,
          live: true,
          link: links.salon,
        },
        {
          title: 'Car service website with a price estimator',
          tag: 'Website demo',
          text: 'Demo site for a fictional Bratislava car service “Dielňa 21”: clients pick a service and car type, see an estimated price in seconds and book a slot with their phone or WhatsApp. A sticky call button on phones, four languages, custom line icons. One HTML page, no frameworks.',
          stack: stacks.autoservis,
          live: true,
          link: links.autoservis,
        },
        {
          title: 'Online store for a coffee roastery',
          tag: 'WooCommerce store',
          text: 'Demo shop “Lumo Roastery” for Slovakia and Czechia: a custom child theme and my own plugin (grind choice saved to the order, free-shipping progress bar, “ships today” countdown), EUR prices, SK/CZ shipping, a 12-product catalog. Opens right in your browser (the first load takes about 30 seconds).',
          stack: stacks.woo,
          live: true,
          link: links.woo,
        },
        {
          title: 'Product catalog scraper to Excel',
          tag: 'Data collection',
          text: 'Walks every page of an online store, collects 1,000 products in parallel with retries and delivers a clean Excel report with filters and a per-category summary. Easy to adapt for price monitoring.',
          stack: stacks.scraper,
          live: true,
          link: links.scraper,
        },
        {
          title: 'Shorts pipeline for my YouTube channel',
          tag: 'Content automation',
          text: 'My Dota 2 channel “DOTA IN 30 SECONDS”. Scripts turn a written scenario into a finished 30-second vertical video with voice-over and subtitles, and new videos go out on a daily schedule.',
          stack: stacks.shorts,
          live: true,
          link: links.channel,
        },
        {
          title: 'Shorts maker with animated captions',
          tag: 'Video tool',
          text: 'Turns any moment of a long video or stream into a 9:16 Short: Whisper transcribes it word by word, bold captions pop in 2–3 words at a time, ffmpeg renders the clip and an .srt file.',
          stack: stacks.shortsMaker,
          live: true,
          link: links.shortsMaker,
        },
        {
          title: 'Story video generator for TikTok',
          tag: 'Content automation',
          text: 'Turns short stories in Slovak into vertical videos: voice-over, generated images and captions, rendered in one command.',
          stack: stacks.tiktok,
          live: true,
        },
      ],
    },
    pricing: {
      label: 'Prices',
      title: 'Clear packages, fixed price',
      lead: 'Pick a package or ask for a custom quote. You see the first screen of your site for free, before you pay anything.',
      popular: 'Most popular',
      items: [
        {
          name: 'Start',
          price: '€290',
          text: 'A one-page website for a small business.',
          features: ['One page, one language', 'Looks great on phones', 'Contact buttons: phone, WhatsApp, Telegram', 'Basic SEO for Google', 'Launch in about a week', '2 rounds of changes'],
        },
        {
          name: 'Business',
          price: '€530',
          text: 'A full website that brings clients from Google.',
          features: ['Up to 5 pages, 2 languages', 'Google Business Profile and Maps', 'Contact form to your email', 'SEO for your city', 'Launch in 1–2 weeks', '3 rounds of changes'],
          popular: true,
        },
        {
          name: 'Business + booking',
          price: '€710',
          text: 'Everything in Business, plus clients book online.',
          features: ['Everything in Business', 'Online booking (Bookio, Reservio or custom)', 'Booking alerts to email or Telegram', '1 month of free small fixes after launch'],
        },
      ],
      notes: ['Free first-screen design before you pay', '50% upfront, 50% at launch', 'Extra language +€50', 'Domain about €10–15 a year, paid by you directly'],
    },
    faq: {
      label: 'FAQ',
      title: 'Common questions',
      items: [
        { q: 'How long does a website take?', a: 'A one-page site takes about a week, a bigger site 1–2 weeks. What speeds it up most is getting your texts and photos early.' },
        { q: 'What do I pay besides the package?', a: 'Only the domain, about €10–15 a year, registered in your name. Hosting for sites like this is usually free. No hidden monthly fees.' },
        { q: "What if I don't like the design?", a: 'You see the first screen for free before paying anything. After that there are rounds of changes at every step, so there are no surprises at the end.' },
        { q: 'Can I change the texts myself later?', a: 'Yes. I show you how to update texts and prices. Or just message me: a small edit takes a few minutes.' },
        { q: 'Do you only work in Slovakia?', a: 'No. I work online with clients across Europe and beyond, in English, Ukrainian or Russian. The site itself can be in Slovak, English or any other language.' },
      ],
    },
    why: {
      label: 'Why me',
      title: 'Working with me is simple',
      items: [
        { title: 'A site in your clients’ language', text: 'Slovak, English, Ukrainian, Russian or more. We talk in English, Ukrainian or Russian, whichever is easier for you.' },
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
      waText: "Hi Yevhenii, I'd like to discuss a website.",
      waFloat: 'Write on WhatsApp',
    },
    footer: 'Built with Astro. Hosted on GitHub Pages.',
  },

  sk: {
    meta: {
      title: 'Tvorba webov a online rezervácií pre malé firmy v Bratislave',
      description:
        'Web pre salón, servis či malú firmu v Bratislave od 290 €. Online rezervácie, Discord a Telegram boty, AI automatizácia. Návrh prvej obrazovky zadarmo. SK · UA · EN · RU.',
    },
    nav: { services: 'Služby', work: 'Práce', pricing: 'Cenník', process: 'Postup', contact: 'Kontakt', label: 'Hlavná navigácia', langs: 'Jazyk' },
    hero: {
      status: 'Prijímam nové projekty',
      title: 'Weby, boty a AI automatizácia —',
      titleEm: 'rýchlo a tak, aby fungovali.',
      lead: 'Som vývojár a študent STU v Bratislave. Pomáham malým firmám na Slovensku a v Európe dostať sa online: rýchly viacjazyčný web, online rezervácie, bot, ktorý odpovedá vašim zákazníkom. Komunikujem po anglicky, ukrajinsky a rusky, weby robím aj v slovenčine.',
      cta: 'Prebrať projekt',
      cta2: 'Pozrieť práce',
      facts: [
        ['4', 'jazyky pre váš web'],
        ['8', 'fungujúcich projektov'],
        ['1–2 týždne', 'bežné spustenie webu'],
      ],
    },
    services: {
      label: 'Služby',
      title: 'S čím vám pomôžem',
      items: [
        {
          title: 'Web pre vašu firmu',
          text: 'Landing page alebo menší web až v štyroch jazykoch. Pekný na mobile, načíta sa za sekundu, ľahko sa nájde na Googli.',
          price: 'od 290 €',
        },
        {
          title: 'Online rezervácie a formuláre',
          text: 'Zákazníci si sami rezervujú termín alebo pošlú dopyt a vy ho dostanete na e-mail alebo do Telegramu. Žiadne telefonáty o desiatej večer.',
          price: 'od 180 €',
        },
        {
          title: 'Discord a Telegram boty',
          text: 'Boty pre komunity, streamerov a obchody: roly, pripomienky, štatistiky, automatické odpovede, platené funkcie priamo v Discorde.',
          price: 'od 140 €',
        },
        {
          title: 'AI automatizácia',
          text: 'Príde dopyt, uloží sa do tabuľky alebo CRM a AI pripraví návrh odpovede. Menej kopírovania, rýchlejšie odpovede.',
          price: 'od 230 €',
        },
      ],
    },
    work: {
      label: 'Práce',
      title: 'Projekty, ktoré som postavil a prevádzkujem',
      live: 'Funguje',
      wip: 'Rozpracované',
      links: { demo: 'Otvoriť demo', code: 'Pozrieť kód', channel: 'Otvoriť kanál' },
      items: [
        {
          title: 'Discord bot pre Dota 2 komunitu',
          tag: 'Discord bot',
          text: 'Nastaví členom prezývky podľa herných mien, rozdá roly pozícií, jedným príkazom zbiera partiu a ukazuje štatistiky hráčov z OpenDota. Funguje na akomkoľvek serveri: admin ho nastaví priamo v Discorde, po anglicky alebo rusky.',
          stack: stacks.bot,
          live: true,
          link: links.bot,
        },
        {
          title: 'Web salónu s online rezerváciou',
          tag: 'Demo webu',
          text: 'Koncept webu pre vymyslený bratislavský salón „Lumi Studio“: cenník, rezervácia (služba → deň → čas) navrhnutá pre mobil, recenzie, mapa a otváracie hodiny. Rýchla stránka v HTML/CSS bez šablón. Skutočnú rezerváciu napojím na Bookio, Reservio, Fresha alebo vlastný widget.',
          stack: stacks.salon,
          live: true,
          link: links.salon,
        },
        {
          title: 'Web autoservisu s odhadom ceny',
          tag: 'Demo webu',
          text: 'Ukážka webu fiktívneho bratislavského autoservisu „Dielňa 21“: klient vyberie službu a typ auta, za pár sekúnd vidí orientačnú cenu a objedná sa cez telefón alebo WhatsApp. Na mobile pevné tlačidlo na zavolanie, štyri jazyky, vlastné ikony. Jedna HTML stránka bez frameworkov.',
          stack: stacks.autoservis,
          live: true,
          link: links.autoservis,
        },
        {
          title: 'E-shop pre pražiareň kávy',
          tag: 'WooCommerce e-shop',
          text: 'Demo obchod „Lumo Roastery“ pre Slovensko a Česko: vlastná child téma a môj plugin (výber mletia sa uloží do objednávky, ukazovateľ dopravy zadarmo, odpočet „odošleme ešte dnes“), ceny v eurách, doprava SK/CZ, katalóg 12 produktov. Otvára sa priamo v prehliadači (prvé načítanie trvá asi 30 sekúnd).',
          stack: stacks.woo,
          live: true,
          link: links.woo,
        },
        {
          title: 'Zber katalógu produktov do Excelu',
          tag: 'Zber dát',
          text: 'Prejde všetky stránky e-shopu, paralelne zozbiera 1 000 produktov s opakovaním pri chybách a odovzdá prehľadný Excel s filtrami a súhrnom podľa kategórií. Ľahko sa upraví na sledovanie cien.',
          stack: stacks.scraper,
          live: true,
          link: links.scraper,
        },
        {
          title: 'Výroba Shorts pre môj YouTube kanál',
          tag: 'Automatizácia obsahu',
          text: 'Môj Dota 2 kanál „DOTA ZA 30 SEKÚND“. Skripty zmenia napísaný scenár na hotové 30-sekundové vertikálne video s hlasom a titulkami a nové videá vychádzajú podľa denného plánu.',
          stack: stacks.shorts,
          live: true,
          link: links.channel,
        },
        {
          title: 'Shorts maker s animovanými titulkami',
          tag: 'Video nástroj',
          text: 'Z ľubovoľného momentu dlhého videa alebo streamu urobí Short 9:16: Whisper prepíše reč slovo po slove, výrazné titulky naskakujú po 2–3 slovách, ffmpeg vyrenderuje klip aj súbor .srt.',
          stack: stacks.shortsMaker,
          live: true,
          link: links.shortsMaker,
        },
        {
          title: 'Generátor príbehových videí pre TikTok',
          tag: 'Automatizácia obsahu',
          text: 'Z krátkych príbehov v slovenčine robí vertikálne videá: hlas, generované obrázky a titulky, všetko jedným príkazom.',
          stack: stacks.tiktok,
          live: true,
        },
      ],
    },
    pricing: {
      label: 'Cenník',
      title: 'Jasné balíky, pevná cena',
      lead: 'Vyberte si balík alebo si vypýtajte cenu na mieru. Prvú obrazovku webu uvidíte zadarmo ešte pred platbou.',
      popular: 'Najčastejšia voľba',
      items: [
        {
          name: 'Štart',
          price: '290 €',
          text: 'Jednostránkový web pre malú firmu.',
          features: ['Jedna stránka, jeden jazyk', 'Pekný na mobile', 'Tlačidlá: telefón, WhatsApp, Telegram', 'Základné SEO pre Google', 'Spustenie približne za týždeň', '2 kolá úprav'],
        },
        {
          name: 'Biznis',
          price: '530 €',
          text: 'Plnohodnotný web, ktorý privádza zákazníkov z Googlu.',
          features: ['Až 5 stránok, 2 jazyky', 'Profil v Google Business a Mapách', 'Kontaktný formulár na váš e-mail', 'SEO pre vaše mesto', 'Spustenie za 1–2 týždne', '3 kolá úprav'],
          popular: true,
        },
        {
          name: 'Biznis + rezervácie',
          price: '710 €',
          text: 'Všetko z balíka Biznis a k tomu online rezervácie.',
          features: ['Všetko z balíka Biznis', 'Online rezervácie (Bookio, Reservio alebo na mieru)', 'Upozornenia na rezervácie e-mailom alebo do Telegramu', '1 mesiac drobných úprav po spustení zadarmo'],
        },
      ],
      notes: ['Návrh prvej obrazovky zadarmo pred platbou', '50 % vopred, 50 % pri spustení', 'Ďalší jazyk +50 €', 'Doména približne 10–15 € ročne, platíte ju priamo'],
    },
    faq: {
      label: 'Otázky',
      title: 'Časté otázky',
      items: [
        { q: 'Ako dlho trvá výroba webu?', a: 'Jednostránkový web približne týždeň, väčší web 1–2 týždne. Najviac to urýchli, keď mi včas pošlete texty a fotky.' },
        { q: 'Čo platím okrem balíka?', a: 'Iba doménu, približne 10–15 € ročne, registrovanú na vaše meno. Hosting je pri takýchto weboch zvyčajne zadarmo. Žiadne skryté mesačné poplatky.' },
        { q: 'Čo ak sa mi dizajn nebude páčiť?', a: 'Prvú obrazovku uvidíte zadarmo ešte pred platbou. Potom sú v každom kroku kolá úprav, takže na konci žiadne prekvapenia.' },
        { q: 'Môžem neskôr meniť texty sám?', a: 'Áno. Ukážem vám, ako upraviť texty a ceny. Alebo mi jednoducho napíšte: drobná úprava zaberie pár minút.' },
        { q: 'Pracujete len na Slovensku?', a: 'Nie. Pracujem online s klientmi z celej Európy aj mimo nej, komunikujem po anglicky, ukrajinsky alebo rusky. Samotný web môže byť po slovensky, anglicky alebo v inom jazyku.' },
      ],
    },
    why: {
      label: 'Prečo ja',
      title: 'Spolupráca so mnou je jednoduchá',
      items: [
        { title: 'Web v jazyku vašich zákazníkov', text: 'Po slovensky, anglicky, ukrajinsky, rusky aj v ďalších jazykoch. Dohovoríme sa po anglicky, ukrajinsky alebo rusky.' },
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
      waText: 'Dobrý deň, mám záujem o web. Môžeme sa porozprávať?',
      waFloat: 'Napísať na WhatsApp',
    },
    footer: 'Postavené na Astro. Hosting GitHub Pages.',
  },

  uk: {
    meta: {
      title: 'Сайти, онлайн-запис і боти для малого бізнесу в Братиславі',
      description:
        'Сайт для салону, сервісу чи малого бізнесу в Братиславі від 290 €. Онлайн-запис, боти для Discord і Telegram, AI-автоматизація. Перший екран безкоштовно. SK · UA · EN · RU.',
    },
    nav: { services: 'Послуги', work: 'Роботи', pricing: 'Ціни', process: 'Процес', contact: 'Контакт', label: 'Головна навігація', langs: 'Мова' },
    hero: {
      status: 'Беру нові проєкти',
      title: 'Сайти, боти та AI-автоматизація —',
      titleEm: 'швидко і так, щоб працювали.',
      lead: 'Я розробник і студент STU у Братиславі. Допомагаю малому бізнесу в Словаччині та Європі вийти в онлайн: швидкий багатомовний сайт, онлайн-запис, бот, який відповідає вашим клієнтам. Спілкуюся українською, англійською та російською, а сайти роблю і словацькою.',
      cta: 'Обговорити проєкт',
      cta2: 'Подивитися роботи',
      facts: [
        ['4', 'мови для вашого сайту'],
        ['8', 'робочих проєктів'],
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
          price: 'від 290 €',
        },
        {
          title: 'Онлайн-запис і форми',
          text: 'Клієнти самі записуються на час або залишають заявку, а ви отримуєте її на пошту чи в Telegram. Більше жодних дзвінків о десятій вечора.',
          price: 'від 180 €',
        },
        {
          title: 'Боти для Discord і Telegram',
          text: 'Боти для спільнот, стрімерів і магазинів: ролі, нагадування, статистика, автовідповіді, платні функції прямо в Discord.',
          price: 'від 140 €',
        },
        {
          title: 'AI-автоматизація',
          text: 'Надходить заявка, потрапляє в таблицю чи CRM, а AI готує чернетку відповіді. Менше копіювання, швидші відповіді.',
          price: 'від 230 €',
        },
      ],
    },
    work: {
      label: 'Роботи',
      title: 'Проєкти, які я зробив і підтримую',
      live: 'Працює',
      wip: 'У роботі',
      links: { demo: 'Відкрити демо', code: 'Подивитися код', channel: 'Відкрити канал' },
      items: [
        {
          title: 'Discord-бот для спільноти Dota 2',
          tag: 'Discord-бот',
          text: 'Ставить учасникам ніки з гри, видає ролі позицій, збирає паті однією командою і показує статистику гравців з OpenDota. Працює на будь-якому сервері: адмін налаштовує його прямо в Discord, англійською чи російською.',
          stack: stacks.bot,
          live: true,
          link: links.bot,
        },
        {
          title: 'Сайт салону з онлайн-записом',
          tag: 'Демо сайту',
          text: 'Концепт сайту для вигаданого братиславського салону «Lumi Studio»: прайс, запис (послуга → день → час), зручний на телефоні, відгуки, мапа й години роботи. Швидка сторінка на HTML/CSS без шаблонів. Справжній запис підключаю через Bookio, Reservio, Fresha або власний віджет.',
          stack: stacks.salon,
          live: true,
          link: links.salon,
        },
        {
          title: 'Сайт автосервісу з калькулятором ціни',
          tag: 'Демо сайту',
          text: 'Демо для вигаданого братиславського автосервісу «Dielňa 21»: клієнт обирає послугу й тип авто, за кілька секунд бачить орієнтовну ціну й записується з телефоном або WhatsApp. На телефоні закріплена кнопка дзвінка, чотири мови, власні іконки. Одна HTML-сторінка без фреймворків.',
          stack: stacks.autoservis,
          live: true,
          link: links.autoservis,
        },
        {
          title: 'Інтернет-магазин для обсмажувальні кави',
          tag: 'Магазин на WooCommerce',
          text: 'Демо-магазин «Lumo Roastery» для Словаччини та Чехії: власна дочірня тема і мій плагін (вибір помелу зберігається в замовленні, шкала до безкоштовної доставки, відлік «відправимо сьогодні»), ціни в євро, доставка SK/CZ, каталог із 12 товарів. Відкривається прямо в браузері (перше завантаження триває близько 30 секунд).',
          stack: stacks.woo,
          live: true,
          link: links.woo,
        },
        {
          title: 'Збір каталогу товарів в Excel',
          tag: 'Збір даних',
          text: 'Проходить усі сторінки інтернет-магазину, паралельно збирає 1 000 товарів із повторами при помилках і видає охайний Excel із фільтрами та зведенням за категоріями. Легко адаптувати під моніторинг цін.',
          stack: stacks.scraper,
          live: true,
          link: links.scraper,
        },
        {
          title: 'Виробництво Shorts для мого YouTube-каналу',
          tag: 'Автоматизація контенту',
          text: 'Мій канал про Dota 2 «ДОТА ЗА 30 СЕКУНД». Скрипти перетворюють написаний сценарій на готове 30-секундне вертикальне відео з озвученням і субтитрами, а нові ролики виходять за щоденним розкладом.',
          stack: stacks.shorts,
          live: true,
          link: links.channel,
        },
        {
          title: 'Shorts maker з анімованими субтитрами',
          tag: 'Відеоінструмент',
          text: 'Перетворює будь-який момент довгого відео чи стріму на Short 9:16: Whisper розпізнає мову по словах, яскраві субтитри зʼявляються по 2–3 слова, ffmpeg рендерить кліп і файл .srt.',
          stack: stacks.shortsMaker,
          live: true,
          link: links.shortsMaker,
        },
        {
          title: 'Генератор відео-історій для TikTok',
          tag: 'Автоматизація контенту',
          text: 'Перетворює короткі історії словацькою на вертикальні відео: озвучення, згенеровані картинки та субтитри однією командою.',
          stack: stacks.tiktok,
          live: true,
        },
      ],
    },
    pricing: {
      label: 'Ціни',
      title: 'Зрозумілі пакети, фіксована ціна',
      lead: 'Оберіть пакет або попросіть ціну під ваш проєкт. Перший екран сайту ви побачите безкоштовно ще до оплати.',
      popular: 'Найчастіше обирають',
      items: [
        {
          name: 'Старт',
          price: '290 €',
          text: 'Односторінковий сайт для малого бізнесу.',
          features: ['Одна сторінка, одна мова', 'Гарний на телефоні', 'Кнопки зв’язку: телефон, WhatsApp, Telegram', 'Базове SEO для Google', 'Запуск приблизно за тиждень', '2 раунди правок'],
        },
        {
          name: 'Бізнес',
          price: '530 €',
          text: 'Повноцінний сайт, що приводить клієнтів із Google.',
          features: ['До 5 сторінок, 2 мови', 'Профіль Google Business і Карти', 'Форма заявки на вашу пошту', 'SEO під ваше місто', 'Запуск за 1–2 тижні', '3 раунди правок'],
          popular: true,
        },
        {
          name: 'Бізнес + запис',
          price: '710 €',
          text: 'Усе з пакета «Бізнес», а ще онлайн-запис клієнтів.',
          features: ['Усе з пакета «Бізнес»', 'Онлайн-запис (Bookio, Reservio або власний)', 'Сповіщення про записи на пошту чи в Telegram', '1 місяць дрібних правок після запуску безкоштовно'],
        },
      ],
      notes: ['Безкоштовний макет першого екрана до оплати', '50 % наперед, 50 % при запуску', 'Додаткова мова +50 €', 'Домен близько 10–15 € на рік, оплачуєте напряму'],
    },
    faq: {
      label: 'Питання',
      title: 'Часті питання',
      items: [
        { q: 'Скільки часу займає сайт?', a: 'Односторінковий сайт приблизно тиждень, більший 1–2 тижні. Найбільше прискорює, коли ви вчасно надсилаєте тексти й фото.' },
        { q: 'Що я плачу, крім пакета?', a: 'Лише домен, приблизно 10–15 € на рік, зареєстрований на ваше ім’я. Хостинг для таких сайтів зазвичай безкоштовний. Жодних прихованих щомісячних платежів.' },
        { q: 'А якщо дизайн не сподобається?', a: 'Перший екран ви побачите безкоштовно ще до оплати. Далі на кожному кроці є раунди правок, тож наприкінці жодних сюрпризів.' },
        { q: 'Чи зможу я потім сам змінювати тексти?', a: 'Так. Покажу, як змінювати тексти й ціни. Або просто напишіть мені: дрібна правка займає кілька хвилин.' },
        { q: 'Ви працюєте лише у Словаччині?', a: 'Ні. Працюю онлайн із клієнтами з усієї Європи й не тільки, українською, англійською або російською. Сам сайт може бути словацькою, англійською чи будь-якою іншою мовою.' },
      ],
    },
    why: {
      label: 'Чому я',
      title: 'Працювати зі мною просто',
      items: [
        { title: 'Сайт мовою ваших клієнтів', text: 'Словацькою, англійською, українською, російською та іншими. Спілкуємося українською, англійською чи російською, як вам зручніше.' },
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
      waText: 'Привіт! Хочу обговорити сайт.',
      waFloat: 'Написати у WhatsApp',
    },
    footer: 'Зроблено на Astro. Хостинг GitHub Pages.',
  },

  ru: {
    meta: {
      title: 'Сайты, онлайн-запись и боты для малого бизнеса в Братиславе',
      description:
        'Сайт для салона, сервиса или малого бизнеса в Братиславе от 290 €. Онлайн-запись, боты для Discord и Telegram, AI-автоматизация. Первый экран бесплатно. SK · UA · EN · RU.',
    },
    nav: { services: 'Услуги', work: 'Работы', pricing: 'Цены', process: 'Процесс', contact: 'Контакт', label: 'Основная навигация', langs: 'Язык' },
    hero: {
      status: 'Беру новые проекты',
      title: 'Сайты, боты и AI-автоматизация —',
      titleEm: 'быстро и так, чтобы работали.',
      lead: 'Я разработчик и студент STU в Братиславе. Помогаю малому бизнесу в Словакии и Европе выйти в онлайн: быстрый многоязычный сайт, онлайн-запись, бот, который отвечает вашим клиентам. Общаюсь на украинском, английском и русском, а сайты делаю и на словацком.',
      cta: 'Обсудить проект',
      cta2: 'Посмотреть работы',
      facts: [
        ['4', 'языка для вашего сайта'],
        ['8', 'рабочих проектов'],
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
          price: 'от 290 €',
        },
        {
          title: 'Онлайн-запись и формы',
          text: 'Клиенты сами записываются на время или оставляют заявку, а вы получаете её на почту или в Telegram. Больше никаких звонков в десять вечера.',
          price: 'от 180 €',
        },
        {
          title: 'Боты для Discord и Telegram',
          text: 'Боты для сообществ, стримеров и магазинов: роли, напоминания, статистика, автоответы, платные функции прямо в Discord.',
          price: 'от 140 €',
        },
        {
          title: 'AI-автоматизация',
          text: 'Приходит заявка, попадает в таблицу или CRM, а AI готовит черновик ответа. Меньше копипаста, быстрее ответы.',
          price: 'от 230 €',
        },
      ],
    },
    work: {
      label: 'Работы',
      title: 'Проекты, которые я сделал и поддерживаю',
      live: 'Работает',
      wip: 'В работе',
      links: { demo: 'Открыть демо', code: 'Посмотреть код', channel: 'Открыть канал' },
      items: [
        {
          title: 'Discord-бот для сообщества Dota 2',
          tag: 'Discord-бот',
          text: 'Ставит участникам ники из игры, выдаёт роли позиций, собирает пати одной командой и показывает статистику игроков из OpenDota. Работает на любом сервере: админ настраивает его прямо в Discord, на английском или русском.',
          stack: stacks.bot,
          live: true,
          link: links.bot,
        },
        {
          title: 'Сайт салона с онлайн-записью',
          tag: 'Демо сайта',
          text: 'Концепт сайта для выдуманного братиславского салона «Lumi Studio»: прайс, запись (услуга → день → время), удобная на телефоне, отзывы, карта и часы работы. Быстрая страница на HTML/CSS без шаблонов. Настоящую запись подключаю через Bookio, Reservio, Fresha или собственный виджет.',
          stack: stacks.salon,
          live: true,
          link: links.salon,
        },
        {
          title: 'Сайт автосервиса с калькулятором цены',
          tag: 'Демо сайта',
          text: 'Демо для вымышленного братиславского автосервиса «Dielňa 21»: клиент выбирает услугу и тип авто, за пару секунд видит ориентировочную цену и записывается с телефоном или WhatsApp. На телефоне закреплена кнопка звонка, четыре языка, собственные иконки. Одна HTML-страница без фреймворков.',
          stack: stacks.autoservis,
          live: true,
          link: links.autoservis,
        },
        {
          title: 'Интернет-магазин для обжарщика кофе',
          tag: 'Магазин на WooCommerce',
          text: 'Демо-магазин «Lumo Roastery» для Словакии и Чехии: своя дочерняя тема и мой плагин (выбор помола сохраняется в заказе, шкала до бесплатной доставки, отсчёт «отправим сегодня»), цены в евро, доставка SK/CZ, каталог из 12 товаров. Открывается прямо в браузере (первая загрузка занимает около 30 секунд).',
          stack: stacks.woo,
          live: true,
          link: links.woo,
        },
        {
          title: 'Сбор каталога товаров в Excel',
          tag: 'Сбор данных',
          text: 'Проходит все страницы интернет-магазина, параллельно собирает 1 000 товаров с повторами при ошибках и выдаёт аккуратный Excel с фильтрами и сводкой по категориям. Легко адаптировать под мониторинг цен.',
          stack: stacks.scraper,
          live: true,
          link: links.scraper,
        },
        {
          title: 'Производство Shorts для моего YouTube-канала',
          tag: 'Автоматизация контента',
          text: 'Мой канал про Dota 2 «ДОТА ЗА 30 СЕКУНД». Скрипты превращают написанный сценарий в готовое 30-секундное вертикальное видео с озвучкой и субтитрами, а новые ролики выходят по ежедневному расписанию.',
          stack: stacks.shorts,
          live: true,
          link: links.channel,
        },
        {
          title: 'Shorts maker с анимированными субтитрами',
          tag: 'Видеоинструмент',
          text: 'Превращает любой момент длинного видео или стрима в Short 9:16: Whisper распознаёт речь по словам, яркие субтитры появляются по 2–3 слова, ffmpeg рендерит клип и файл .srt.',
          stack: stacks.shortsMaker,
          live: true,
          link: links.shortsMaker,
        },
        {
          title: 'Генератор видео-историй для TikTok',
          tag: 'Автоматизация контента',
          text: 'Превращает короткие истории на словацком в вертикальные видео: озвучка, сгенерированные картинки и субтитры одной командой.',
          stack: stacks.tiktok,
          live: true,
        },
      ],
    },
    pricing: {
      label: 'Цены',
      title: 'Понятные пакеты, фиксированная цена',
      lead: 'Выберите пакет или попросите цену под ваш проект. Первый экран сайта вы увидите бесплатно ещё до оплаты.',
      popular: 'Чаще всего выбирают',
      items: [
        {
          name: 'Старт',
          price: '290 €',
          text: 'Одностраничный сайт для малого бизнеса.',
          features: ['Одна страница, один язык', 'Хорошо выглядит на телефоне', 'Кнопки связи: телефон, WhatsApp, Telegram', 'Базовое SEO для Google', 'Запуск примерно за неделю', '2 раунда правок'],
        },
        {
          name: 'Бизнес',
          price: '530 €',
          text: 'Полноценный сайт, который приводит клиентов из Google.',
          features: ['До 5 страниц, 2 языка', 'Профиль Google Business и Карты', 'Форма заявки на вашу почту', 'SEO под ваш город', 'Запуск за 1–2 недели', '3 раунда правок'],
          popular: true,
        },
        {
          name: 'Бизнес + запись',
          price: '710 €',
          text: 'Всё из пакета «Бизнес», плюс онлайн-запись клиентов.',
          features: ['Всё из пакета «Бизнес»', 'Онлайн-запись (Bookio, Reservio или своя)', 'Уведомления о записях на почту или в Telegram', '1 месяц мелких правок после запуска бесплатно'],
        },
      ],
      notes: ['Бесплатный макет первого экрана до оплаты', '50 % вперёд, 50 % при запуске', 'Дополнительный язык +50 €', 'Домен около 10–15 € в год, оплачиваете напрямую'],
    },
    faq: {
      label: 'Вопросы',
      title: 'Частые вопросы',
      items: [
        { q: 'Сколько времени занимает сайт?', a: 'Одностраничный сайт примерно неделю, сайт побольше 1–2 недели. Сильнее всего ускоряет, когда вы вовремя присылаете тексты и фото.' },
        { q: 'Что я плачу кроме пакета?', a: 'Только домен, около 10–15 € в год, оформленный на ваше имя. Хостинг для таких сайтов обычно бесплатный. Никаких скрытых ежемесячных платежей.' },
        { q: 'А если дизайн не понравится?', a: 'Первый экран вы увидите бесплатно ещё до оплаты. Дальше на каждом шаге есть раунды правок, так что в конце никаких сюрпризов.' },
        { q: 'Смогу ли я потом сам менять тексты?', a: 'Да. Покажу, как менять тексты и цены. Или просто напишите мне: мелкая правка занимает пару минут.' },
        { q: 'Вы работаете только в Словакии?', a: 'Нет. Работаю онлайн с клиентами со всей Европы и не только, на украинском, английском или русском. Сам сайт может быть на словацком, английском или любом другом языке.' },
      ],
    },
    why: {
      label: 'Почему я',
      title: 'Работать со мной просто',
      items: [
        { title: 'Сайт на языке ваших клиентов', text: 'Словацкий, английский, украинский, русский и другие. Общаемся на украинском, английском или русском, как вам удобнее.' },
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
      waText: 'Привет! Хочу обсудить сайт.',
      waFloat: 'Написать в WhatsApp',
    },
    footer: 'Сделано на Astro. Хостинг GitHub Pages.',
  },
};
