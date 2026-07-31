import mongoose from 'mongoose';
const driverSchema = new mongoose.Schema({
    name: { type: String, required: true },
    vehicleType: { type: String, default: 'Bike' },
    status: { type: String, enum: ['idle', 'active', 'dual-mode'], default: 'idle' },
    currentQueue: [{
        type: { type: String, enum: ['food_pickup', 'rider_pickup', 'rider_drop', 'food_drop'] },
        location: { lat: Number, lng: Number, address: String },
        status: { type: String, enum: ['pending', 'completed'], default: 'pending' }
    }]
});
export default mongoose.model('Driver', driverSchema);
