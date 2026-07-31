import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import QRCode from 'react-qr-code';
import { ArrowLeft, Lock, Unlock, Radio, MapPin, Smartphone, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Handoff = () => {
    const { bookingId, comboEnabled } = useStore();
    const navigate = useNavigate();
    const [lockerStatus, setLockerStatus] = useState('locked');
    const [driverDistance, setDriverDistance] = useState(45);
    const [unlocked, setUnlocked] = useState(false);

    // Simulate driver distance decreasing
    useEffect(() => {
        if (driverDistance > 0) {
            const interval = setInterval(() => {
                setDriverDistance(prev => Math.max(0, prev - 2));
            }, 2000);
            return () => clearInterval(interval);
        }
    }, [driverDistance]);

    // Auto unlock when driver is within range
    useEffect(() => {
        if (driverDistance <= 0 && !unlocked) {
            setLockerStatus('unlocked');
            setUnlocked(true);
        }
    }, [driverDistance, unlocked]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 pb-20">
            {/* Header */}
            <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-slate-200/50 shadow-sm">
                <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
                    <motion.button 
                        whileHover={{ x: -4 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(-1)} 
                        className="p-2 hover:bg-slate-100 rounded-lg transition"
                    >
                        <ArrowLeft className="w-5 h-5 text-slate-600" />
                    </motion.button>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">Smart Locker Handoff</h1>
                        <p className="text-xs text-slate-600">Secure food & package delivery</p>
                    </div>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-8">
                {/* Status Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-3xl p-8 shadow-lg border-2 mb-8 ${
                        lockerStatus === 'unlocked'
                            ? 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-300'
                            : 'bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-300'
                    }`}
                >
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <p className="text-sm font-semibold text-slate-600 mb-2">Locker Status</p>
                            <div className="flex items-center gap-2">
                                {lockerStatus === 'locked' ? (
                                    <>
                                        <Lock className="w-6 h-6 text-blue-600" />
                                        <span className="text-2xl font-bold text-blue-900">Locked</span>
                                    </>
                                ) : (
                                    <>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 0.6 }}
                                        >
                                            <Unlock className="w-6 h-6 text-emerald-600" />
                                        </motion.div>
                                        <span className="text-2xl font-bold text-emerald-900">Unlocked</span>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-slate-600 mb-2">Driver Distance</p>
                            <p className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text">
                                {driverDistance}m
                            </p>
                        </div>
                    </div>

                    {driverDistance <= 50 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mt-4 bg-white/50 backdrop-blur rounded-xl p-3 flex items-center gap-2 text-emerald-700"
                        >
                            <Radio className="w-4 h-4 animate-pulse" />
                            <span className="text-sm font-medium">Driver is nearby - Locker will auto-unlock</span>
                        </motion.div>
                    )}
                </motion.div>

                {/* QR Code Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-3xl shadow-lg p-8 mb-8 border border-slate-200 text-center"
                >
                    <h2 className="font-bold text-slate-900 mb-2">Access Code</h2>
                    <p className="text-slate-600 text-sm mb-6">Driver scans this QR or enters the code</p>

                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="bg-gradient-to-br from-slate-50 to-blue-50 p-8 rounded-2xl border-2 border-slate-200 inline-block mb-6"
                    >
                        <QRCode 
                            value={bookingId || 'HANDOFF_SECURE_CODE_123'} 
                            size={200}
                            level="H"
                            includeMargin={true}
                        />
                    </motion.div>

                    <div className="bg-slate-100 px-6 py-4 rounded-2xl font-mono text-lg font-bold tracking-widest text-slate-900 border-2 border-slate-300">
                        {bookingId || 'HANDOFF_SECURE_CODE_123'}
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium transition"
                    >
                        Copy Code
                    </motion.button>
                </motion.div>

                {/* Delivery Details */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-3xl shadow-lg p-6 mb-8 border border-slate-200"
                >
                    <h3 className="font-bold text-slate-900 mb-4">Delivery Details</h3>
                    
                    <div className="space-y-4">
                        <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
                            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                                <span className="text-lg">🍽️</span>
                            </div>
                            <div>
                                <p className="text-xs text-slate-600 uppercase tracking-wide">Food Pickup</p>
                                <p className="font-semibold text-slate-900">Spice Garden Restaurant</p>
                                <p className="text-xs text-slate-600 mt-1">⏱ Ready for pickup</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 pb-4 border-b border-slate-200">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                <span className="text-lg">🏢</span>
                            </div>
                            <div>
                                <p className="text-xs text-slate-600 uppercase tracking-wide">Locker Location</p>
                                <p className="font-semibold text-slate-900">Building Gate - Smart Hub</p>
                                <p className="text-xs text-slate-600 mt-1">📍 1.2 km away</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                <span className="text-lg">🔐</span>
                            </div>
                            <div>
                                <p className="text-xs text-slate-600 uppercase tracking-wide">Locker ID</p>
                                <p className="font-semibold text-slate-900">SL-G7-032</p>
                                <p className="text-xs text-slate-600 mt-1">Ground Floor - Pod 7</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Security & Instructions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-3xl shadow-lg p-6 mb-8 border border-slate-200"
                >
                    <h3 className="font-bold text-slate-900 mb-4">How It Works</h3>
                    
                    <div className="space-y-4">
                        {[
                            { num: '1', title: 'Driver Arrives', desc: 'Driver scans QR code at locker gate' },
                            { num: '2', title: 'Auto Unlock', desc: 'Locker pod opens automatically', color: 'from-emerald-400' },
                            { num: '3', title: 'Food Placed', desc: 'Driver puts food in secure pod' },
                            { num: '4', title: 'Notification', desc: 'You get instant notification to collect' },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + idx * 0.1 }}
                                className="flex gap-4"
                            >
                                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.color || 'from-blue-400'} to-blue-600 text-white flex items-center justify-center font-bold shrink-0`}>
                                    {item.num}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900 text-sm">{item.title}</p>
                                    <p className="text-xs text-slate-600">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Safety Features */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="grid grid-cols-2 gap-4 mb-8"
                >
                    {[
                        { icon: '🔐', title: '256-Bit Encryption', desc: 'Your data is secure' },
                        { icon: '📹', title: 'CCTV Monitored', desc: '24/7 surveillance' },
                        { icon: '⏰', title: 'Time-Limited', desc: '24 hours to collect' },
                        { icon: '🔔', title: 'Notifications', desc: 'Real-time updates' },
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -4 }}
                            className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-4 border border-slate-200 text-center"
                        >
                            <p className="text-3xl mb-2">{feature.icon}</p>
                            <p className="font-semibold text-slate-900 text-sm">{feature.title}</p>
                            <p className="text-xs text-slate-600 mt-1">{feature.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(-1)}
                        className="flex-1 py-4 rounded-2xl border-2 border-slate-300 text-slate-700 font-semibold hover:border-slate-400 transition"
                    >
                        Back
                    </motion.button>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-semibold shadow-lg hover:shadow-xl transition"
                    >
                        Ready for Pickup
                    </motion.button>
                </div>

                {/* SOS Button */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-6 py-4 rounded-2xl bg-red-500/10 border-2 border-red-500 text-red-600 font-bold transition hover:bg-red-500/20"
                >
                    🚨 Emergency Assistance
                </motion.button>
            </div>
        </div>
    );
};

export default Handoff;
