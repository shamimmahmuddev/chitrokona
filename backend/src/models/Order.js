import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    orderType: { type: String, enum: ['Retail', 'Custom', 'Bulk'], default: 'Retail' },
    customerInfo: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
      email: { type: String, default: '', trim: true },
      address: { type: String, required: true },
      city: { type: String, default: 'Dhaka' },
      note: { type: String, default: '' },
    },
    items: [
      {
        sticker: { type: mongoose.Schema.Types.ObjectId, ref: 'Sticker', required: false },
        title: { type: String, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1, default: 1 },
        size: { type: String, default: '3x3 inch' },
        finish: { type: String, default: 'Matte' },
        isCustom: { type: Boolean, default: false },
      },
    ],
    paymentInfo: {
      method: { type: String, enum: ['bKash', 'Nagad', 'Rocket', 'COD'], default: 'COD' },
      transactionId: { type: String, default: '' },
      senderNumber: { type: String, default: '' },
      screenshotUrl: { type: String, default: '' },
      paymentStatus: {
        type: String,
        enum: ['Unpaid', 'Pending Verification', 'Paid', 'Failed'],
        default: 'Unpaid',
      },
    },
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    deliveryCharge: { type: Number, default: 60 },
    totalAmount: { type: Number, required: true },
    orderStatus: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Printing', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
