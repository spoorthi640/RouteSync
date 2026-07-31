import { create } from 'zustand';

// Initial savings tracker state
const initialSavingsTracker = {
  baseFare: 150,
  deliveryFee: 40,
  comboDiscount: 0,
  ecoPoints: 0,
  totalSavings: 0,
};

// Initial booking state
const initialBooking = {
  pickup: { lat: 28.6139, lng: 77.2090, address: 'Current Location' },
  dropoff: { lat: 28.6250, lng: 77.2100, address: '' },
  foodPickup: null,
};

// Initial driver state
const initialDriverState = {
  mode: 'ride-only', // 'ride-only', 'delivery-only', 'dual-mode'
  isActive: false,
  currentLocation: { lat: 28.6139, lng: 77.2090 },
  currentTask: null,
  taskQueue: [],
  earnings: 0,
  heatmapData: [],
};

export const useStore = create((set) => ({
  userMode: 'search', // search, map, combo, payment, handoff
  comboEnabled: false,
  pickup: null,
  dropoff: null,
  savingsTracker: {
    ecoPoints: 0,
    comboDiscount: 0,
    baseFare: 0,
    deliveryFee: 0,
  },
  driverQueue: [],
  bookingId: null,

  setComboEnabled: (enabled) => set((state) => ({ 
    comboEnabled: enabled,
    savingsTracker: {
      ...state.savingsTracker,
      comboDiscount: enabled ? 25 : 0,
      ecoPoints: enabled ? 50 : 0
    }
  })),
  setRouteDetails: (details) => set({ 
    pickup: details.pickup, 
    dropoff: details.dropoff,
    savingsTracker: { ...details.savingsTracker }
  }),
  setBookingId: (id) => set({ bookingId: id }),
  setDriverQueue: (queue) => set({ driverQueue: queue }),
  updateQueueStep: (stepIndex) => set((state) => {
    const newQueue = [...state.driverQueue];
    if (newQueue[stepIndex]) {
        newQueue[stepIndex].status = 'completed';
    }
    return { driverQueue: newQueue };
  })
}));
