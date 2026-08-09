import mongoose from 'mongoose';

const productCategories = [
  'Bridal Bouquet',
  'Bridesmaid Posy',
  'Boutonniere',
  'Venue Centerpiece',
  'Flower Crown',
  'Toss Bouquet'
];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: productCategories
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be a positive integer']
    },
    mrp: {
      type: Number,
      default: null
    },
    colors: {
      type: [String],
      validate: {
        validator: function (v) {
          return Array.isArray(v) && v.length === 2;
        },
        message: 'Product must have exactly two color hex values'
      },
      default: ['#9C5C68', '#B08D57']
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5
    },
    stock: {
      type: Boolean,
      default: true
    },
    badge: {
      type: String,
      enum: ['Bestseller', 'New', null],
      default: null
    },
    description: {
      type: String,
      trim: true,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

export { productCategories };
export default mongoose.model('Product', productSchema);
