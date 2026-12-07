export interface NavSection {
  id: string;
  label: string;
  path: string;
}

export interface PlaceholderSection extends NavSection {
  eyebrow: string;
  title: string;
  description: string;
}

export const navSections: NavSection[] = [
  { id: 'home', label: 'Главная', path: '/' },
  { id: 'architecture', label: 'Архитектура', path: '/architecture' },
  { id: 'objects', label: 'Объекты', path: '/objects' },
  { id: 'process', label: 'Процесс', path: '/process' },
  { id: 'news', label: 'Новости', path: '/news' },
  { id: 'contacts', label: 'Контакты', path: '/contacts' },
];

export const placeholderSections: PlaceholderSection[] = [
  {
    id: 'architecture',
    label: 'Архитектура',
    path: '/architecture',
    eyebrow: 'Раздел 02',
    title: 'Архитектура',
    description:
      'Пространства, в которых форма следует за смыслом. Раздел-заглушка: здесь появится галерея архитектурных решений и принципов студии.',
  },
  {
    id: 'objects',
    label: 'Объекты',
    path: '/objects',
    eyebrow: 'Раздел 03',
    title: 'Объекты',
    description:
      'Каталог реализованных проектов — от частных интерьеров до общественных пространств. Раздел-заглушка для демонстрации навигации.',
  },
  {
    id: 'process',
    label: 'Процесс',
    path: '/process',
    eyebrow: 'Раздел 04',
    title: 'Процесс',
    description:
      'Как идея превращается в результат: исследование, концепция, проектирование и реализация. Позже здесь будет подробная методология.',
  },
  {
    id: 'news',
    label: 'Новости',
    path: '/news',
    eyebrow: 'Раздел 05',
    title: 'Новости',
    description:
      'События студии, открытия объектов и анонсы новых направлений. Раздел-заглушка, готовая к наполнению контентом.',
  },
  {
    id: 'contacts',
    label: 'Контакты',
    path: '/contacts',
    eyebrow: 'Раздел 06',
    title: 'Контакты',
    description:
      'Расскажите о своей задаче — мы обсудим детали и предложим формат сотрудничества. Позже здесь появится форма записи и контактные данные.',
  },
];
