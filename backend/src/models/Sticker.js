import mongoose from 'mongoose';

const stickerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please enter sticker title'],
      trim: true,
    },
    description: {
      type: String,
      default: 'High quality waterproof matte/glossy vinyl sticker',
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: ['Anime', 'Islamic', 'Aesthetic', 'Bike & Car', 'Programming', 'Funny', 'Custom'],
      default: 'Aesthetic',
    },
    price: {
      type: Number,
      required: [true, 'Please enter sticker price'],
      min: 0,
    },
    discountPrice: {
      type: Number,
      default: 0,
    },
    size: {
      type: String,
      default: '3x3 inch',
    },
    finish: {
      type: String,
      enum: ['Matte', 'Glossy', 'Holographic', 'Transparent'],
      default: 'Matte',
    },
    image: {
      url: { type: String, required: true },
      public_id: { type: String, default: '' },
    },
    stock: {
      type: Number,
      default: 50,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Sticker', stickerSchema);
