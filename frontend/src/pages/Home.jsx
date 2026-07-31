import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Search, Leaf, Zap, MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default Leaflet marker icons not appearing in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to recenter map when destination changes
const MapUpdater = ({ pickupCoords, dropoffCoords }) => {
  const map = useMap();
  useEffect(() => {
    if (pickupCoords && dropoffCoords) {
      const bounds = L.latLngBounds([pickupCoords, dropoffCoords]);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [pickupCoords, dropoffCoords, map]);
  return null;
};

const Home = () => {
  const navigate = useNavigate();
  const { comboEnabled, setComboEnabled, setRouteDetails, setBookingId, savingsTracker } = useStore();
  const [destination, setDestination] = useState('');
  const [showRoute, setShowRoute] = useState(false);

  // Default coords (Delhi roughly)
  const defaultCenter = [28.6139, 77.2090];
  const [pickupCoords, setPickupCoords] = useState(defaultCenter);
  const [dropoffCoords, setDropoffCoords] = useState(null);

  const handleSearch = () => {
    if (!destination) return;
    
    // Simulate finding coordinates for destination
    const mockDestCoords = [28.6250, 77.2100];
    setDropoffCoords(mockDestCoords);
    setShowRoute(true);
    
    setRouteDetails({
      pickup: { lat: pickupCoords[0], lng: pickupCoords[1], address: 'Current Location' },
      dropoff: { lat: mockDestCoords[0], lng: mockDestCoords[1], address: destination },
      savingsTracker: { 
        baseFare: 150, 
        deliveryFee: 40, 
        comboDiscount: comboEnabled ? 25 : 0, 
        ecoPoints: comboEnabled ? 50 : 0 
      }
    });
  };

  const handleBook = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: comboEnabled ? 'combo' : 'ride',
          pickup: { lat: pickupCoords[0], lng: pickupCoords[1], address: 'Current Location' },
          dropoff: { lat: dropoffCoords[0], lng: dropoffCoords[1], address: destination },
          transaction: {
            baseFare: 150,
            deliveryFee: comboEnabled ? 40 : 0,
            comboDiscount: comboEnabled ? 25 : 0,
            totalFare: comboEnabled ? (150 + 40 - 25) : 150,
            ecoPointsEarned: comboEnabled ? 50 : 0
          }
        })
      });
      const data = await res.json();
      setBookingId(data.order?.qrCodeString || 'BOOKING_' + Date.now());
      navigate('/payment');
    } catch (error) {
      console.error('Booking failed', error);
      // Fallback for demo
      setBookingId('BOOKING_' + Date.now());
      navigate('/payment');
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      {/* Left Panel - Booking Interface */}
      <div className="w-full md:w-[400px] lg:w-[450px] flex flex-col bg-white shadow-xl z-10 h-full overflow-y-auto">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-2xl font-bold text-blue-600 mb-1">Routesync</h1>
          <p className="text-sm text-slate-500">Book your ride & delivery</p>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          {!showRoute ? (
            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Where to?</h2>
              <div className="relative mb-6">
                <Search className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Enter destination..." 
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              
              <button 
                onClick={handleSearch}
                className="w-full bg-slate-900 text-white font-semibold py-3 rounded-xl hover:bg-slate-800 transition"
              >
                Search Destination
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium">Current Location</span>
                </div>
                <div className="flex items-center gap-3 border-t border-slate-200 pt-2 mt-2">
                  <div className="w-2 h-2 rounded-none bg-blue-500"></div>
                  <span className="text-sm font-medium">{destination}</span>
                </div>
              </div>

              {/* Combo Toggle */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-6">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="font-bold text-slate-900">Smart Combo</h3>
                    <p className="text-xs text-slate-500">Add food pickup & save</p>
                  </div>
                  <button 
                    onClick={() => setComboEnabled(!comboEnabled)}
                    className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${comboEnabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                  >
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${comboEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>

                {comboEnabled && (
                  <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100 flex items-start gap-2">
                    <Leaf className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-emerald-800">Combo Active!</p>
                      <p className="text-xs text-emerald-600">Saved ₹{savingsTracker.comboDiscount} & earned {savingsTracker.ecoPoints} points</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Fare */}
              <div className="mt-auto pt-6 border-t border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-600 font-medium">Total Fare</span>
                  <span className="text-2xl font-bold text-slate-900">₹{comboEnabled ? 165 : 150}</span>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => { setShowRoute(false); setDropoffCoords(null); }}
                    className="px-4 py-3 rounded-xl border border-slate-300 font-medium hover:bg-slate-50 transition"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleBook}
                    className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-md"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - Map */}
      <div className="flex-1 relative bg-slate-200 hidden md:block">
        <MapContainer 
          center={defaultCenter} 
          zoom={13} 
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          
          <Marker position={pickupCoords}>
            <Popup>Pickup Location</Popup>
          </Marker>

          {dropoffCoords && (
            <>
              <Marker position={dropoffCoords}>
                <Popup>{destination}</Popup>
              </Marker>
              <MapUpdater pickupCoords={pickupCoords} dropoffCoords={dropoffCoords} />
            </>
          )}

          {comboEnabled && dropoffCoords && (
            <Marker position={[pickupCoords[0] + 0.005, pickupCoords[1] + 0.005]}>
               <Popup>Food Pickup</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default Home;
