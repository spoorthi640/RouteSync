import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'Driver' },
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', default: null },
    type: { type: String, enum: ['ride', 'delivery', 'combo'], required: true },
    status: { type: String, enum: ['pending', 'accepted', 'in_progress', 'completed'], default: 'pending' },
    pickup: { lat: Number, lng: Number, address: String },
    dropoff: { lat: Number, lng: Number, address: String },
    transaction: {
        baseFare: { type: Number, required: true },
        deliveryFee: { type: Number, default: 0 },
        comboDiscount: { type: Number, default: 0 },
        totalFare: { type: Number, required: true },
        ecoPointsEarned: { type: Number, default: 0 }
    },
    qrCodeString: { type: String }
});
export default mongoose.model('Order', orderSchema);
