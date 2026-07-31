import mongoose from 'mongoose';
const restaurantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { lat: Number, lng: Number, address: String },
    rating: { type: Number, default: 4.5 },
    prepTimeMinutes: { type: Number, default: 15 }
});
export default mongoose.model('Restaurant', restaurantSchema);
