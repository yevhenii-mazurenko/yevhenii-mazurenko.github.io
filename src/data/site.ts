// Личные данные и контакты.

export const site = {
  name: 'Yevhenii',
  initials: 'Y',
  city: 'Bratislava',
  contacts: {
    email: 'zhenyshashlik@gmail.com',
    telegram: 'https://t.me/shshlkoof',
    discord: 'AnyCatz',
    github: 'https://github.com/yevhenii-mazurenko',
  },
  youtube: 'https://www.youtube.com/@dota30sec',
};

export type Lang = 'en' | 'sk' | 'uk' | 'ru';

// label — короткая кнопка в шапке, name — полное название (для подсказки и экранных дикторов)
export const langs: { code: Lang; label: string; name: string; path: string }[] = [
  { code: 'sk', label: 'SK', name: 'Slovenčina', path: '/sk/' },
  { code: 'uk', label: 'UA', name: 'Українська', path: '/uk/' },
  { code: 'en', label: 'EN', name: 'English', path: '/' },
  { code: 'ru', label: 'RU', name: 'Русский', path: '/ru/' },
];
