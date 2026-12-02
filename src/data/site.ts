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

export const langs: { code: Lang; label: string; path: string }[] = [
  { code: 'sk', label: 'SK', path: '/sk/' },
  { code: 'uk', label: 'UA', path: '/uk/' },
  { code: 'en', label: 'EN', path: '/' },
  { code: 'ru', label: 'RU', path: '/ru/' },
];
