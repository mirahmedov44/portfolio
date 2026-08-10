import { Code2, LayoutGrid, MessageSquare, Smartphone, Sparkles, Terminal } from 'lucide-react';

export const navLinks = [
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'WORK', href: '#portfolio' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'CONTACT', href: '#contact' },
];

export const skillRows = [
  {
    order: '01',
    title: 'HTML',
    description: 'Web sahifalar strukturasi va semantic HTML.',
    icon: Code2,
  },
  {
    order: '02',
    title: 'CSS',
    description: 'Responsive design, layout, animation va zamonaviy UI.',
    icon: LayoutGrid,
  },
  {
    order: '03',
    title: 'TELEGRAM BOTS',
    description: 'Telegram botlar yaratish va shu yo‘nalishda rivojlanish.',
    icon: Terminal,
  },
  {
    order: '04',
    title: 'PROGRAMMING',
    description: 'Dasturlash asoslari va amaliy tajriba.',
    icon: Sparkles,
  },
];

export const education = [
  {
    step: '01',
    title: 'TECHNIKUM',
    subtitle: 'Elektrobus',
    description: 'Technikumda Elektrobus yo‘nalishini o‘rgandim va amaliy ko‘nikmalarni rivojlantirdim.',
  },
  {
    step: '02',
    title: 'MAKTAB',
    subtitle: 'Umumiy o‘rta ta’lim',
    description: 'Umumiy o‘rta ta’lim olganman va texnologiyalar sari yo‘l boshladim.',
  },
  {
    step: '03',
    title: 'ROBOTOTEXNIKA',
    subtitle: 'Robototexnika kursini tamomlagan',
    description: 'Robototexnika kursi orqali muammolarni hal qilish qobiliyatini mustahkamladim.',
  },
];

export const contactMethods = [
  {
    title: 'TELEGRAM',
    label: '@Mirahmedov_44',
    href: 'https://t.me/Mirahmedov_44',
    hint: 'Ochiq suhbat uchun',
    icon: MessageSquare,
  },
  {
    title: 'INSTAGRAM',
    label: 'mirahmedov',
    href: 'https://instagram.com/mirahmedov',
    hint: 'Visual tajriba uchun',
    icon: Sparkles,
  },
  {
    title: 'PHONE',
    label: '+998 (96) 690-69-69',
    href: 'tel:+998966906969',
    hint: 'To‘g‘ridan-to‘g‘ri qo‘ng‘iroq',
    icon: Smartphone,
  },
];

export const terminalLines = [
  { label: '> whoami', value: 'Mirodil Mirahmedov' },
  { label: '> role', value: 'Developer' },
  { label: '> skills', value: 'HTML / CSS / Telegram Bots' },
  { label: '> status', value: 'Learning & Building...' },
];

export const marqueeItems = ['HTML', 'CSS', 'TELEGRAM BOTS', 'DEVELOPMENT', 'DIGITAL CRAFT'];

export const projects = [
  {
    title: 'PC Store',
    description: 'Vercel platformasida joylashtirilgan onlayn kompyuter do‘koni loyihasi. Premium mahsulot kartalari va tezkor UX.',
    link: 'https://vercel.com/mirahmedob/pc-store',
    label: 'Live demo',
    tags: ['Vercel', 'E-commerce', 'UI']
  },
];
