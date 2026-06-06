export const projects = [
  {
    id: 1,
    nameHe: 'הרמוניה של אור',
    nameEn: 'חנות אינטרנטית בוטיק לעיצוב הבית',
    description: 'חנות אונליין מלאה עם מערכת ניהול מלאי, סליקת אשראי ואזור אדמין מתקדם עם דשבורד אנליטיקס.',
    category: 'ecommerce',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    gradient: 'from-pink-500 via-rose-500 to-orange-500',
    accentColor: 'text-pink-400',
    bgAccent: 'bg-pink-500/10 border-pink-500/20',
    link: '#',
  },
  {
    id: 2,
    nameHe: 'יגאל טרובמן עו"ד פלילי',
    nameEn: 'igalt-law.co.il',
    description: 'דף נחיתה מקצועי לעורך דין פלילי — עיצוב יוקרתי, הצגת תחומי התמחות ומערכת קביעת פגישות.',
    category: 'legal',
    technologies: ['React', 'Tailwind CSS', 'Formspree'],
    gradient: 'from-slate-700 via-slate-600 to-slate-800',
    accentColor: 'text-amber-400',
    bgAccent: 'bg-amber-500/10 border-amber-500/20',
    image: '/project 1.png',
    link: 'https://www.igalt-law.co.il',
  },
];

export const categories = [
  { id: 'all', label: 'כל הפרויקטים' },
  { id: 'ecommerce', label: 'קמעונאות' },
  { id: 'legal', label: 'משפטי' },
];
