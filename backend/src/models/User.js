import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    ecoPoints: { type: Number, default: 0 },
});
export default mongoose.model('User', userSchema);
