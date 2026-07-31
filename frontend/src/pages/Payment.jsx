import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Leaf, CheckCircle2, QrCode, CreditCard, Wallet, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const Payment = () => {
    const navigate = useNavigate();
    const { comboEnabled, savingsTracker } = useStore();
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [isProcessing, setIsProcessing] = useState(false);

    const total = comboEnabled ? 165 : 150;
    const baseAmount = 150;
    const deliveryFee = comboEnabled ? 40 : 0;
    const discount = comboEnabled ? 25 : 0;

    const paymentMethods = [
        { id: 'upi', name: 'UPI', icon: '💳', color: 'from-blue-500 to-purple-600' },
        { id: 'card', name: 'Credit Card', icon: '🏧', color: 'from-orange-500 to-red-600' },
        { id: 'wallet', name: 'In-App Wallet', icon: '👛', color: 'from-emerald-500 to-teal-600' },
    ];

    const handlePayment = async () => {
        setIsProcessing(true);
        setTimeout(() => {
            navigate('/tracking');
            setIsProcessing(false);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-20">
                <div className="max-w-2xl mx-auto px-4 py-4">
                    <h1 className="text-2xl font-bold text-slate-900">Payment</h1>
                    <p className="text-sm text-slate-600">Complete your booking</p>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-8">
                {/* Confirmation Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-lg p-8 mb-8 text-center border border-slate-200"
                >
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                        <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                    </motion.div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">Booking Confirmed!</h2>
                    <p className="text-slate-600 mb-4">Your driver has been assigned and is on the way</p>
                    <div className="flex items-center justify-center gap-2 text-sm text-emerald-600 bg-emerald-50 rounded-xl p-3">
                        <span className="text-xl">✓</span>
                        <span>Estimated pickup in 8-12 minutes</span>
                    </div>
                </motion.div>

                {/* Route Details */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white rounded-3xl shadow-lg p-6 mb-8 border border-slate-200"
                >
                    <h3 className="font-bold text-slate-900 mb-5">Trip Details</h3>
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                <span className="text-lg">📍</span>
                            </div>
                            <div className="flex-1 pt-1">
                                <p className="text-xs text-slate-500 uppercase tracking-wide">Pickup</p>
                                <p className="font-semibold text-slate-900">Current Location</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                                <span className="text-lg">🏁</span>
                            </div>
                            <div className="flex-1 pt-1">
                                <p className="text-xs text-slate-500 uppercase tracking-wide">Dropoff</p>
                                <p className="font-semibold text-slate-900">Your Destination</p>
                            </div>
                        </div>
                        {comboEnabled && (
                            <div className="flex gap-4 pt-2 border-t border-slate-200">
                                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                                    <span className="text-lg">🍽️</span>
                                </div>
                                <div className="flex-1 pt-1">
                                    <p className="text-xs text-slate-500 uppercase tracking-wide">Food Pickup</p>
                                    <p className="font-semibold text-slate-900">Spice Garden Restaurant</p>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Fare Breakdown */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-3xl shadow-lg p-6 mb-8 border border-slate-200"
                >
                    <h3 className="font-bold text-slate-900 mb-5">Fare Breakdown</h3>
                    <div className="space-y-3 mb-5">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-600">Base Ride Fare</span>
                            <span className="font-semibold text-slate-900">₹{baseAmount}</span>
                        </div>
                        {comboEnabled && (
                            <>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-600">Delivery Fee</span>
                                    <span className="font-semibold text-slate-900">₹{deliveryFee}</span>
                                </div>
                                <div className="flex justify-between items-center text-emerald-600 font-bold">
                                    <span className="flex items-center gap-2">
                                        <Leaf className="w-4 h-4" />
                                        Combo Discount
                                    </span>
                                    <span>-₹{discount}</span>
                                </div>
                            </>
                        )}
                        <div className="pt-3 border-t-2 border-slate-200 flex justify-between items-center">
                            <span className="font-bold text-slate-900">Total Amount</span>
                            <span className="text-3xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text">
                                ₹{total}
                            </span>
                        </div>
                    </div>

                    {comboEnabled && (
                        <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-4 rounded-xl border border-emerald-200 flex items-start gap-3">
                            <Leaf className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                            <div>
                                <p className="font-semibold text-emerald-900 text-sm">Eco-Warrior Points Earned!</p>
                                <p className="text-xs text-emerald-700 mt-1">+{savingsTracker.ecoPoints} points for choosing combo</p>
                            </div>
                        </div>
                    )}
                </motion.div>

                {/* Payment Methods */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-3xl shadow-lg p-6 mb-8 border border-slate-200"
                >
                    <h3 className="font-bold text-slate-900 mb-5">Payment Method</h3>
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        {paymentMethods.map((method) => (
                            <motion.button
                                key={method.id}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setPaymentMethod(method.id)}
                                className={`p-4 rounded-2xl border-2 transition flex flex-col items-center gap-2 ${
                                    paymentMethod === method.id
                                        ? 'border-blue-500 bg-blue-50 shadow-md'
                                        : 'border-slate-200 hover:border-slate-300'
                                }`}
                            >
                                <span className="text-3xl">{method.icon}</span>
                                <span className="text-xs font-semibold text-slate-900">{method.name}</span>
                            </motion.button>
                        ))}
                    </div>

                    {/* UPI Input */}
                    {paymentMethod === 'upi' && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mb-4"
                        >
                            <input
                                type="text"
                                placeholder="Enter UPI ID"
                                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none"
                            />
                        </motion.div>
                    )}

                    {/* Wallet Balance */}
                    {paymentMethod === 'wallet' && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-200 mb-4"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-slate-600">Wallet Balance</p>
                                    <p className="text-2xl font-bold text-slate-900">₹2,450</p>
                                </div>
                                <Wallet className="w-8 h-8 text-blue-600" />
                            </div>
                        </motion.div>
                    )}
                </motion.div>

                {/* CTA Button */}
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className={`w-full py-4 rounded-2xl font-bold text-white text-lg shadow-lg transition flex items-center justify-center gap-2 mb-8 ${
                        isProcessing
                            ? 'bg-slate-400'
                            : 'bg-gradient-to-r from-blue-600 to-emerald-600 hover:shadow-xl'
                    }`}
                >
                    {isProcessing ? (
                        <>
                            <span className="animate-spin">⏳</span> Processing Payment...
                        </>
                    ) : (
                        <>
                            <DollarSign className="w-5 h-5" />
                            Pay ₹{total}
                        </>
                    )}
                </motion.button>

                {/* Security Note */}
                <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200 text-center">
                    <p className="text-xs text-slate-600">
                        🔒 Your payment is secured with 256-bit encryption
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Payment;
