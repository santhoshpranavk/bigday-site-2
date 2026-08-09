import bcrypt from 'bcryptjs';
import Product from './models/Product.js';
import AdminUser from './models/AdminUser.js';

const initialProducts = [
  {
    name: 'The Grand Royal Rose Bouquet',
    category: 'Bridal Bouquet',
    price: 8950,
    mrp: 9990,
    colors: ['#9C5C68', '#E8C5C8'],
    rating: 4.9,
    stock: true,
    badge: 'Bestseller',
    description: 'Cascading velvet garden roses in deep blush and wine red, hand-tied with silk ribbons for an opulent entrance.'
  },
  {
    name: 'Dusty Lavender & Cream Posy',
    category: 'Bridesmaid Posy',
    price: 2450,
    mrp: 2800,
    colors: ['#7B6B8D', '#EDE5F2'],
    rating: 4.8,
    stock: true,
    badge: null,
    description: 'Delicate spray roses with dried lavender twigs and silver eucalyptus greenery, perfectly sized for bridesmaids.'
  },
  {
    name: 'Vintage Rose Gold Boutonniere',
    category: 'Boutonniere',
    price: 750,
    mrp: 900,
    colors: ['#B08D57', '#FAF6ED'],
    rating: 4.7,
    stock: true,
    badge: null,
    description: 'Single ranunculus stem garnished with baby’s breath and natural twine accent, tailored for grooms and groomsmen.'
  },
  {
    name: 'Palace Table Garden Centerpiece',
    category: 'Venue Centerpiece',
    price: 12500,
    mrp: 14000,
    colors: ['#2E4034', '#E8C5C8'],
    rating: 5.0,
    stock: true,
    badge: 'Bestseller',
    description: 'Opulent pedestal arrangement featuring English hydrangeas, peony blooms, and trailing wild jasmine branches.'
  },
  {
    name: 'Ethereal Jasmine & Rose Crown',
    category: 'Flower Crown',
    price: 1950,
    mrp: 2200,
    colors: ['#D64550', '#FDF5E6'],
    rating: 4.9,
    stock: true,
    badge: 'New',
    description: 'Woven headband garland of miniature garden roses, fresh night-blooming jasmine, and delicate gold-dusted leaves.'
  },
  {
    name: 'Meadow Dreams Toss Bouquet',
    category: 'Toss Bouquet',
    price: 1450,
    mrp: 1650,
    colors: ['#E6A15C', '#F3E0BE'],
    rating: 4.6,
    stock: true,
    badge: null,
    description: 'Charming petite bundle of wild carnations, waxflowers, and maidenhair fern designed for the celebratory toss.'
  },
  {
    name: 'Ivory Pearl Peony Bouquet',
    category: 'Bridal Bouquet',
    price: 9800,
    mrp: 11200,
    colors: ['#EBE3D5', '#9C5C68'],
    rating: 4.9,
    stock: true,
    badge: 'New',
    description: 'Pure white double peonies paired with soft blush spray roses and silver dollar eucalyptus stems.'
  },
  {
    name: 'Blush Ranunculus Posy',
    category: 'Bridesmaid Posy',
    price: 2850,
    mrp: 3200,
    colors: ['#E57373', '#FFE0B2'],
    rating: 4.7,
    stock: true,
    badge: 'Bestseller',
    description: 'Layered soft pink ranunculus paired with sprigs of sweet pea and wrapped in ivory satin ribbon.'
  },
  {
    name: 'Emerald Eucalyptus Boutonniere',
    category: 'Boutonniere',
    price: 650,
    mrp: null,
    colors: ['#2E4034', '#81C784'],
    rating: 4.8,
    stock: true,
    badge: null,
    description: 'Minimalist olive leaf and seeded eucalyptus boutonniere bound in natural jute string.'
  },
  {
    name: 'Rustic Lantern Centerpiece',
    category: 'Venue Centerpiece',
    price: 7200,
    mrp: 8500,
    colors: ['#B08D57', '#A5D6A7'],
    rating: 4.7,
    stock: true,
    badge: null,
    description: 'Circular floral wreath of white freesias and dusty miller designed to surround brass wedding lanterns.'
  },
  {
    name: 'Sunburst Dahlia Toss Bouquet',
    category: 'Toss Bouquet',
    price: 1250,
    mrp: 1400,
    colors: ['#FB8C00', '#FFF59D'],
    rating: 4.5,
    stock: true,
    badge: null,
    description: 'Vibrant sunshine yellow dahlias and chamomile daisies tied with golden satin ribbon.'
  },
  {
    name: 'Botanical Forest Arch Centerpiece',
    category: 'Venue Centerpiece',
    price: 11200,
    mrp: 13000,
    colors: ['#1E2C24', '#C8E6C9'],
    rating: 4.9,
    stock: false,
    badge: null,
    description: 'Lush botanical floral arrangement featuring dark monstera accents, white orchids, and palm greenery.'
  },
  {
    name: 'Golden Hour Anemone Crown',
    category: 'Flower Crown',
    price: 2400,
    mrp: 2800,
    colors: ['#D81B60', '#FFE082'],
    rating: 4.8,
    stock: true,
    badge: 'Bestseller',
    description: 'Statement wedding crown crafted with dark-centered white anemones and fluffy dried pampas tips.'
  },
  {
    name: 'Classic Crimson Rose Posy',
    category: 'Bridesmaid Posy',
    price: 2200,
    mrp: 2500,
    colors: ['#B71C1C', '#EF9A9A'],
    rating: 4.7,
    stock: true,
    badge: null,
    description: 'Traditional crimson roses accented with hypericum berries and deep green boxwood foliage.'
  }
];

export const seedDatabase = async () => {
  try {
    // 1. Seed Admin User
    const adminCount = await AdminUser.countDocuments();
    if (adminCount === 0) {
      const defaultPassword = 'bigday2026';
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(defaultPassword, salt);
      await AdminUser.create({
        username: 'admin',
        passwordHash
      });
      console.warn('\n======================================================');
      console.warn('⚠️  SECURITY WARNING: Default admin seeded!');
      console.warn('   Username: admin');
      console.warn('   Password: bigday2026');
      console.warn('   PLEASE CHANGE THIS PASSWORD IN PRODUCTION!');
      console.warn('======================================================\n');
    }

    // 2. Seed Products
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany(initialProducts);
      console.log(`🌸 Successfully seeded ${initialProducts.length} initial wedding flower products.`);
    }
  } catch (err) {
    console.error('❌ Error seeding database:', err.message);
  }
};
