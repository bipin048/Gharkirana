export const DELIVERY_CHARGE = 50;
export const FREE_DELIVERY_THRESHOLD = 2000;

export const PAYMENT_STATUSES = ['Pending', 'Paid'];

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export const PAYMENT_METHODS = [
  { value: 'COD', label: 'Cash on Delivery', description: 'Pay when your order arrives' },
  { value: 'QR', label: 'QR Payment', description: 'Scan and pay via mobile banking' },
];

export const DELIVERY_TIMES = [
  'Morning (8 AM - 12 PM)',
  'Afternoon (12 PM - 4 PM)',
  'Evening (4 PM - 8 PM)',
  'Anytime',
];

export const WHY_CHOOSE = [
  {
    icon: 'Truck',
    title: 'Fast Local Delivery',
    tagline: 'Delivered to your doorstep',
    description: 'Quick delivery from your nearest grocery store to your home.',
  },
  {
    icon: 'ShoppingCart',
    title: 'Easy Ordering',
    tagline: 'Simple and quick',
    description: 'Browse, add to cart, and order in just a few taps.',
  },
  {
    icon: 'Wallet',
    title: 'COD / QR Payment',
    tagline: 'Cash on Delivery available',
    description: 'Pay with cash on delivery or scan QR for instant payment.',
  },
  {
    icon: 'Shield',
    title: 'Trusted Local Service',
    tagline: 'Your trusted neighborhood store',
    description: 'Your neighborhood grocery store, now online with care and trust.',
  },
];

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/packages', label: 'Packages' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const formatPrice = (price) => {
  return `Rs. ${Number(price).toLocaleString('en-NP')}`;
};

export const getDiscountPercent = (price, oldPrice) => {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
};
