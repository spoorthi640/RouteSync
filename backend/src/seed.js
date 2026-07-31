import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from './models/Restaurant.js';
import Driver from './models/Driver.js';
import User from './models/User.js';
import connectDB from './connection.js';

dotenv.config();

const seedDB = async () => {
    await connectDB();
    
    await Restaurant.deleteMany({});
    await Driver.deleteMany({});
    await User.deleteMany({});
    
    await User.create({ name: 'Test User', phone: '1234567890' });
    
    await Driver.insertMany([
        { name: 'Ramesh (Bike)', vehicleType: 'Bike', status: 'idle' },
        { name: 'Suresh (Bike)', vehicleType: 'Bike', status: 'idle' },
        { name: 'Mahesh (Auto)', vehicleType: 'Auto', status: 'idle' }
    ]);
    
    await Restaurant.insertMany([
        { name: 'Spicy Delight', location: { lat: 12.971, lng: 77.594, address: 'MG Road' }, rating: 4.6 },
        { name: 'Burger Hub', location: { lat: 12.972, lng: 77.595, address: 'Brigade Road' }, rating: 4.3 },
        { name: 'Vegan Bowl', location: { lat: 12.970, lng: 77.593, address: 'Residency Road' }, rating: 4.8 },
        { name: 'Pizza Corner', location: { lat: 12.973, lng: 77.596, address: 'Church Street' }, rating: 4.2 },
        { name: 'Sushi Bar', location: { lat: 12.969, lng: 77.592, address: 'Lavelle Road' }, rating: 4.7 }
    ]);
    
    console.log('Database seeded successfully');
    process.exit(0);
};

seedDB();
