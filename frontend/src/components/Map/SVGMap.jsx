import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Utensils, Bike } from 'lucide-react';

const SVGMap = ({ comboEnabled, isDriverView = false, stepIndex = 0 }) => {
  return (
    <div className="relative w-full h-64 bg-gray-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
        {/* Simple Road Network Simulation */}
        <svg width="100%" height="100%" className="absolute inset-0">
            <path d="M 50 150 Q 150 100, 250 150 T 400 100" fill="none" stroke="#9ca3af" strokeWidth="8" strokeDasharray="10, 10" />
            
            {/* Stops */}
            <circle cx="50" cy="150" r="6" fill="#ef4444" /> {/* Rider Pickup */}
            <text x="40" y="140" fontSize="12" fill="#ef4444" fontWeight="bold">Pickup</text>
            
            {comboEnabled && (
                <>
                    <circle cx="250" cy="150" r="8" fill="#eab308" /> {/* Food Pickup */}
                    <text x="235" y="135" fontSize="12" fill="#eab308" fontWeight="bold">Restaurant</text>
                </>
            )}

            <circle cx="400" cy="100" r="6" fill="#3b82f6" /> {/* Rider Dropoff */}
            <text x="385" y="90" fontSize="12" fill="#3b82f6" fontWeight="bold">Dropoff</text>
        </svg>

        {/* Animated Bike */}
        <motion.div
            className="absolute"
            initial={{ left: '50px', top: '140px' }}
            animate={{
                left: isDriverView ? (stepIndex === 0 ? '50px' : stepIndex === 1 ? '250px' : '400px') : '50px'
            }}
            transition={{ duration: 2, ease: "easeInOut" }}
        >
            <div className="bg-white p-1 rounded-full shadow-md border-2 border-green-500">
                <Bike className="w-5 h-5 text-green-600" />
            </div>
        </motion.div>
    </div>
  );
};

export default SVGMap;
