import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// IN-MEMORY MOCK DATA
let mockRestaurants = [
    { _id: 'r1', name: 'Spice Garden', rating: 4.8, type: 'Indian', distance: '2.1 km', time: '25 min' },
    { _id: 'r2', name: 'Pizza Hut', rating: 4.5, type: 'Italian', distance: '1.8 km', time: '20 min' },
    { _id: 'r3', name: 'Cafe Express', rating: 4.6, type: 'Cafe', distance: '3.2 km', time: '30 min' }
];

let mockDrivers = [
    { 
        _id: 'd1', 
        name: 'Rajesh', 
        status: 'idle', 
        location: { lat: 28.6139, lng: 77.2090 },
        currentQueue: []
    }
];

let mockOrders = [];

// ROUTES
app.get('/api/restaurants', (req, res) => {
    res.json(mockRestaurants);
});

app.post('/api/bookings', (req, res) => {
    try {
        const { type, pickup, dropoff, transaction, restaurantId } = req.body;
        
        // Find an available driver
        let driver = mockDrivers.find(d => d.status === 'idle');
        if (!driver) return res.status(400).json({ error: 'No drivers available' });

        const qrCodeString = `ROUTE-${Date.now()}`;
        
        const order = {
            _id: `o${Date.now()}`,
            driverId: driver._id,
            restaurantId: restaurantId || null,
            type,
            pickup,
            dropoff,
            transaction,
            qrCodeString,
            status: 'accepted'
        };
        mockOrders.push(order);
        
        // Update driver status
        driver.status = type === 'combo' ? 'dual-mode' : 'active';
        if (type === 'combo') {
            driver.currentQueue = [
                { type: 'food_pickup', location: { lat: 0, lng: 0, address: 'Food Pickup' }, status: 'pending' },
                { type: 'rider_pickup', location: pickup, status: 'pending' },
                { type: 'rider_drop', location: dropoff, status: 'pending' },
                { type: 'food_drop', location: dropoff, status: 'pending' }
            ];
        }
        
        res.status(201).json({ order, driver });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.patch('/api/driver-status/:id', (req, res) => {
    try {
        const { stepIndex } = req.body;
        let driver = mockDrivers.find(d => d._id === req.params.id);
        if (!driver) return res.status(404).json({ error: 'Driver not found' });
        
        if (driver.currentQueue && driver.currentQueue[stepIndex]) {
            driver.currentQueue[stepIndex].status = 'completed';
        }
        res.json(driver);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} (In-Memory Mode)`));
