// Личные данные и контакты.

export const site = {
  name: 'Yevhenii',
  fullName: 'Yevhenii Mazurenko',
  city: 'Bratislava',
  contacts: {
    email: 'siteflow17@gmail.com',
    whatsapp: '421952523996', // номер без + и пробелов, для ссылки wa.me
    telegram: 'https://t.me/shshlkoof',
    github: 'https://github.com/yevhenii-mazurenko',
  },
  linkedin: 'https://www.linkedin.com/in/yevhenii-mazurenko/',
  youtube: 'https://www.youtube.com/@dota30sec',
  // Ссылки на работы
  work: {
    salon: 'https://yevhenii-mazurenko.github.io/salon-demo/',
    autoservis: 'https://yevhenii-mazurenko.github.io/autoservis-demo/',
    woo: 'https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/yevhenii-mazurenko/portfolio/main/woo-demo/dist/blueprint.json',
    scraper: 'https://github.com/yevhenii-mazurenko/portfolio/tree/main/scraper-demo',
    shortsMaker: 'https://github.com/yevhenii-mazurenko/portfolio/tree/main/shorts-maker',
  },
};

export type Lang = 'en' | 'sk' | 'uk' | 'ru';

// label — короткая кнопка в шапке, name — полное название (для подсказки и экранных дикторов)
export const langs: { code: Lang; label: string; name: string; path: string }[] = [
  { code: 'en', label: 'EN', name: 'English', path: '/' },
  { code: 'sk', label: 'SK', name: 'Slovenčina', path: '/sk/' },
  { code: 'uk', label: 'UA', name: 'Українська', path: '/uk/' },
  { code: 'ru', label: 'RU', name: 'Русский', path: '/ru/' },
];
