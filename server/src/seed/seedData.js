import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../../.env') });

const slugify = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const img = (id) => `https://images.unsplash.com/photo-${id}?w=400&h=400&fit=crop`;

const categories = [
  { name: 'Rice & Grains', slug: 'rice-grains', icon: 'wheat', color: 'green' },
  { name: 'Pulses & Lentils', slug: 'pulses-lentils', icon: 'bean', color: 'yellow' },
  { name: 'Oil & Ghee', slug: 'oil-ghee', icon: 'droplets', color: 'yellow' },
  { name: 'Snacks', slug: 'snacks', icon: 'cookie', color: 'red' },
  { name: 'Beverages', slug: 'beverages', icon: 'coffee', color: 'blue' },
  { name: 'Personal Care', slug: 'personal-care', icon: 'sparkles', color: 'blue' },
  { name: 'Cleaning', slug: 'cleaning', icon: 'spray-can', color: 'green' },
  { name: 'Baby Care', slug: 'baby-care', icon: 'baby', color: 'blue' },
  { name: 'Monthly Packages', slug: 'monthly-packages', icon: 'package', color: 'green' },
];

const groceryProducts = [
  {
    name: 'Rice 25kg',
    description: 'Premium quality rice bag for daily meals and monthly ration.',
    category: 'Rice & Grains',
    price: 3200,
    oldPrice: 3500,
    unit: '25kg bag',
    image: img('1586201375761-b32669133260'),
    stock: 50,
    isFeatured: true,
  },
  {
    name: 'Masoor Dal',
    description: 'Red lentils rich in protein, ideal for dal and soups.',
    category: 'Pulses & Lentils',
    price: 180,
    oldPrice: 200,
    unit: '1kg',
    image: img('1596797038530-2c107229654b'),
    stock: 80,
    isFeatured: true,
  },
  {
    name: 'Rahar Dal',
    description: 'Split pigeon peas, a staple in Nepali kitchens.',
    category: 'Pulses & Lentils',
    price: 190,
    unit: '1kg',
    image: img('1584270354949-c26b0d99b0a8'),
    stock: 60,
    isFeatured: false,
  },
  {
    name: 'Sunflower Oil',
    description: 'Refined sunflower oil for healthy everyday cooking.',
    category: 'Oil & Ghee',
    price: 280,
    oldPrice: 310,
    unit: '1L',
    image: img('1474979266407-7eaacbcd87c5'),
    stock: 100,
    isFeatured: true,
  },
  {
    name: 'Mustard Oil',
    description: 'Pure mustard oil for authentic Nepali taste.',
    category: 'Oil & Ghee',
    price: 320,
    unit: '1L',
    image: img('1474979266407-7eaacbcd87c5'),
    stock: 70,
    isFeatured: false,
  },
  {
    name: 'Sugar',
    description: 'Fine granulated sugar for tea, sweets, and daily use.',
    category: 'Rice & Grains',
    price: 95,
    unit: '1kg',
    image: img('1582058091507-f87a2a341e12'),
    stock: 120,
    isFeatured: false,
  },
  {
    name: 'Salt',
    description: 'Iodized table salt for everyday cooking.',
    category: 'Rice & Grains',
    price: 25,
    unit: '1kg',
    image: img('1607619056575-207b3bb86a32'),
    stock: 200,
    isFeatured: false,
  },
  {
    name: 'Wai Wai Noodles',
    description: 'Popular instant noodles — quick and tasty snack.',
    category: 'Snacks',
    price: 25,
    oldPrice: 30,
    unit: '75g pack',
    image: img('1569718212165-3a8278dfe5b9'),
    stock: 150,
    isFeatured: true,
  },
  {
    name: 'Biscuits',
    description: 'Classic glucose biscuits loved by all ages.',
    category: 'Snacks',
    price: 15,
    unit: '80g pack',
    image: img('1558961363-fa8fdf82db35'),
    stock: 200,
    isFeatured: false,
  },
  {
    name: 'Tea',
    description: 'Premium CTC tea leaves for strong, flavorful chai.',
    category: 'Beverages',
    price: 450,
    oldPrice: 500,
    unit: '500g',
    image: img('1556679723-db6971db589a'),
    stock: 90,
    isFeatured: true,
  },
  {
    name: 'Coffee',
    description: 'Instant coffee for a quick morning boost.',
    category: 'Beverages',
    price: 380,
    unit: '100g jar',
    image: img('1495474473367-a7f567532f2b'),
    stock: 45,
    isFeatured: false,
  },
  {
    name: 'Milk Powder',
    description: 'Full cream milk powder for tea and cooking.',
    category: 'Beverages',
    price: 520,
    unit: '900g',
    image: img('1563636612113-0d0a34ad0a02'),
    stock: 55,
    isFeatured: false,
  },
  {
    name: 'Soap',
    description: 'Antibacterial bathing soap for daily hygiene.',
    category: 'Personal Care',
    price: 45,
    unit: '125g',
    image: img('1556228720-195a672e8a03'),
    stock: 100,
    isFeatured: false,
  },
  {
    name: 'Shampoo',
    description: 'Smooth and silky hair shampoo for the whole family.',
    category: 'Personal Care',
    price: 280,
    oldPrice: 320,
    unit: '180ml',
    image: img('1522338246382-f78681fe9873'),
    stock: 40,
    isFeatured: false,
  },
  {
    name: 'Toothpaste',
    description: 'Complete protection toothpaste for daily oral care.',
    category: 'Personal Care',
    price: 120,
    unit: '100g',
    image: img('1620906344921-48d6845a579b'),
    stock: 85,
    isFeatured: false,
  },
  {
    name: 'Detergent',
    description: 'Powerful laundry detergent for tough stains.',
    category: 'Cleaning',
    price: 350,
    unit: '1kg',
    image: img('1583947219850-4d4b0b547d62'),
    stock: 65,
    isFeatured: true,
  },
  {
    name: 'Dishwash Bar',
    description: 'Effective dishwashing bar for clean utensils.',
    category: 'Cleaning',
    price: 25,
    unit: '200g',
    image: img('1584622650116-9914a4e28836'),
    stock: 110,
    isFeatured: false,
  },
  {
    name: 'Phenyl',
    description: 'Floor cleaner and disinfectant for a germ-free home.',
    category: 'Cleaning',
    price: 180,
    unit: '500ml',
    image: img('1585421514734-8a529b409c91'),
    stock: 50,
    isFeatured: false,
  },
  {
    name: 'Tissue Roll',
    description: 'Soft tissue rolls for kitchen and bathroom.',
    category: 'Personal Care',
    price: 85,
    unit: '4 rolls',
    image: img('1584438786720-1e33c5b9d6b5'),
    stock: 75,
    isFeatured: false,
  },
  {
    name: 'Eggs',
    description: 'Fresh farm eggs, rich in protein and nutrients.',
    category: 'Rice & Grains',
    price: 420,
    unit: '30 pcs tray',
    image: img('1582722874045-90dc553b45f7'),
    stock: 30,
    isFeatured: true,
  },
  {
    name: 'Atta',
    description: 'Whole wheat flour for roti and paratha.',
    category: 'Rice & Grains',
    price: 480,
    unit: '5kg',
    image: img('1509440159596-0249088772ff'),
    stock: 40,
    isFeatured: false,
  },
  {
    name: 'Maida',
    description: 'Fine all-purpose flour for baking and snacks.',
    category: 'Rice & Grains',
    price: 90,
    unit: '1kg',
    image: img('1509440159596-0249088772ff'),
    stock: 60,
    isFeatured: false,
  },
  {
    name: 'Chana',
    description: 'Dried chickpeas for curry and snacks.',
    category: 'Pulses & Lentils',
    price: 160,
    unit: '1kg',
    image: img('1596797038530-2c107229654b'),
    stock: 70,
    isFeatured: false,
  },
  {
    name: 'Mung Dal',
    description: 'Split green gram, easy to digest and nutritious.',
    category: 'Pulses & Lentils',
    price: 170,
    unit: '1kg',
    image: img('1584270354949-c26b0d99b0a8'),
    stock: 65,
    isFeatured: false,
  },
  {
    name: 'Cornflakes',
    description: 'Crunchy cornflakes for a healthy breakfast.',
    category: 'Snacks',
    price: 350,
    oldPrice: 400,
    unit: '475g',
    image: img('1494859807469-40ec57736837'),
    stock: 35,
    isFeatured: false,
  },
  {
    name: 'Baby Diaper',
    description: 'Soft and absorbent diapers for babies.',
    category: 'Baby Care',
    price: 850,
    unit: '46 pcs',
    image: img('1515488042365-7fbf8a21848f'),
    stock: 25,
    isFeatured: false,
  },
  {
    name: 'Sanitary Pads',
    description: 'Comfortable sanitary pads with wings.',
    category: 'Personal Care',
    price: 180,
    unit: '20 pcs',
    image: img('1556228578-8c89e588aff0'),
    stock: 40,
    isFeatured: false,
  },
  {
    name: 'Mineral Water Jar',
    description: 'Purified drinking water jar for home and office.',
    category: 'Beverages',
    price: 80,
    unit: '20L jar',
    image: img('1548839140-29a7491761eb'),
    stock: 100,
    isFeatured: false,
  },
  {
    name: 'Gas Cylinder Refill',
    description: 'LPG gas cylinder refill for cooking.',
    category: 'Cleaning',
    price: 1800,
    unit: '14.2kg',
    image: img('1581094794329-c8112a89af12'),
    stock: 15,
    isFeatured: false,
  },
  {
    name: 'Cooking Masala',
    description: 'Aromatic garam masala blend for curries and gravies.',
    category: 'Rice & Grains',
    price: 65,
    unit: '100g',
    image: img('1596047506989-78e705136236'),
    stock: 90,
    isFeatured: true,
  },
];

const monthlyPackages = [
  {
    name: 'Student Basic Pack',
    description: 'Perfect monthly ration for students living away from home.',
    category: 'Monthly Packages',
    price: 2500,
    oldPrice: 2800,
    unit: '1 pack',
    image: img('1542838132-92c53300491e'),
    stock: 20,
    isFeatured: true,
    isPackage: true,
    packageItems: [
      'Rice 5kg',
      'Masoor Dal 1kg',
      'Sunflower Oil 1L',
      'Sugar 1kg',
      'Salt 1kg',
      'Wai Wai Noodles x5',
      'Tea 250g',
    ],
  },
  {
    name: 'Small Family Pack',
    description: 'Essential monthly groceries for a small family of 3–4.',
    category: 'Monthly Packages',
    price: 4500,
    oldPrice: 5000,
    unit: '1 pack',
    image: img('1530103862676-de8c9debad1d'),
    stock: 15,
    isFeatured: true,
    isPackage: true,
    packageItems: [
      'Rice 10kg',
      'Masoor Dal 2kg',
      'Rahar Dal 1kg',
      'Sunflower Oil 2L',
      'Sugar 2kg',
      'Salt 1kg',
      'Tea 500g',
      'Soap x4',
      'Detergent 1kg',
    ],
  },
  {
    name: 'Family Monthly Pack',
    description: 'Complete monthly ration for a family of 5–6 members.',
    category: 'Monthly Packages',
    price: 8500,
    oldPrice: 9500,
    unit: '1 pack',
    image: img('1606787366850-de8233960c99'),
    stock: 10,
    isFeatured: true,
    isPackage: true,
    packageItems: [
      'Rice 25kg',
      'Masoor Dal 3kg',
      'Rahar Dal 2kg',
      'Mung Dal 1kg',
      'Sunflower Oil 3L',
      'Sugar 3kg',
      'Atta 5kg',
      'Tea 500g',
      'Eggs tray',
      'Detergent 2kg',
      'Soap x6',
      'Toothpaste x2',
    ],
  },
  {
    name: 'Office Tea & Snacks Pack',
    description: 'Tea break essentials for office and workplace.',
    category: 'Monthly Packages',
    price: 1800,
    oldPrice: 2100,
    unit: '1 pack',
    image: img('1495474473367-a7f567532f2b'),
    stock: 25,
    isFeatured: false,
    isPackage: true,
    packageItems: [
      'Tea 500g',
      'Coffee 100g',
      'Sugar 2kg',
      'Biscuits x10',
      'Wai Wai Noodles x10',
      'Milk Powder 400g',
      'Tissue Roll x2',
    ],
  },
  {
    name: 'Cleaning Essentials Pack',
    description: 'All cleaning supplies for a clean and fresh home.',
    category: 'Monthly Packages',
    price: 1200,
    oldPrice: 1400,
    unit: '1 pack',
    image: img('1585421514734-8a529b409c91'),
    stock: 30,
    isFeatured: false,
    isPackage: true,
    packageItems: [
      'Detergent 2kg',
      'Dishwash Bar x3',
      'Phenyl 1L',
      'Tissue Roll x4',
      'Soap x4',
    ],
  },
];

const buildProduct = (item) => ({
  name: item.name,
  slug: slugify(item.name),
  description: item.description,
  category: item.category,
  price: item.price,
  oldPrice: item.oldPrice || undefined,
  unit: item.unit,
  image: item.image,
  stock: item.stock,
  isFeatured: item.isFeatured ?? false,
  isPackage: item.isPackage ?? false,
  packageItems: item.packageItems ?? [],
});

const seedDatabase = async () => {
  try {
    await connectDB();

    await Order.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});
    await User.deleteMany({});
    console.log('✓ Cleared existing users, categories, products, and orders');

    const insertedCategories = await Category.insertMany(categories);
    console.log(`✓ Seeded ${insertedCategories.length} categories`);

    const allProducts = [
      ...groceryProducts.map(buildProduct),
      ...monthlyPackages.map(buildProduct),
    ];

    const insertedProducts = await Product.insertMany(allProducts);
    const groceryCount = groceryProducts.length;
    const packageCount = monthlyPackages.length;
    console.log(`✓ Seeded ${insertedProducts.length} products (${groceryCount} grocery + ${packageCount} packages)`);

    await User.create({
      name: 'Admin',
      email: 'admin@gharkirana.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('✓ Admin user created (password hashed with bcrypt)');

    console.log('\n========================================');
    console.log('  GharKirana database seeded successfully!');
    console.log('========================================');
    console.log('Admin login credentials:');
    console.log('  Email:    admin@gharkirana.com');
    console.log('  Password: admin123');
    console.log('========================================\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    await mongoose.connection.close().catch(() => {});
    process.exit(1);
  }
};

seedDatabase();
