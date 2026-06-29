import slide1 from '../image/1.avif';
import slide2 from '../image/2.avif';
import slide3 from '../image/3.avif';
import slide4 from '../image/4.jpg';
import slide6 from '../image/6.webp';

export const HOME_SLIDES = [
  {
    src: slide1,
    title: 'Fresh Daily Groceries',
    subtitle: 'Fresh groceries delivered to your home',
  },
  {
    src: slide2,
    title: 'Monthly Ration Packs',
    subtitle: 'Order your monthly ration packs with ease',
  },
  {
    src: slide3,
    title: 'Quality Essentials',
    subtitle: 'Rice, lentils, oil — everything in one place',
  },
  {
    src: slide4,
    title: 'Fast Local Delivery',
    subtitle: 'Your trusted neighborhood grocery service',
  },
  {
    src: slide6,
    title: 'Cash on Delivery Available',
    subtitle: 'Easy ordering, easy payment',
  },
];

export const HOME_GALLERY = HOME_SLIDES.map((s) => s.src);
