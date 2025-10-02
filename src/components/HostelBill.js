import React, { useState } from 'react';
import { Calendar, IndianRupee, Users, Bed, Coffee, Wifi, Plus, X, Calculator } from 'lucide-react';

export default function HostelBillCalculator() {
  const [guests, setGuests] = useState([
    { id: 1, name: '', checkIn: '', checkOut: '', roomType: 'dorm', extraServices: [] }
  ]);

  const [roomRates] = useState({
    dorm: 500,
    private: 1500,
    double: 1000,
    suite: 2500
  });

  const [services] = useState([
    { id: 'breakfast', name: 'Breakfast', price: 150 },
    { id: 'lunch', name: 'Lunch', price: 200 },
    { id: 'dinner', name: 'Dinner', price: 250 },
    { id: 'wifi', name: 'Premium WiFi', price: 100 },
    { id: 'laundry', name: 'Laundry', price: 150 },
    { id: 'towels', name: 'Towel Set', price: 50 }
  ]);

  const addGuest = () => {
    setGuests([...guests, {
      id: Date.now(),
      name: '',
      checkIn: '',
      checkOut: '',
      roomType: 'dorm',
      extraServices: []
    }]);
  };

  const removeGuest = (id) => {
    if (guests.length > 1) {
      setGuests(guests.filter(g => g.id !== id));
    }
  };

  const updateGuest = (id, field, value) => {
    setGuests(guests.map(g => g.id === id ? { ...g, [field]: value } : g));
  };

  const toggleService = (guestId, serviceId) => {
    setGuests(guests.map(g => {
      if (g.id === guestId) {
        const services = g.extraServices.includes(serviceId)
          ? g.extraServices.filter(s => s !== serviceId)
          : [...g.extraServices, serviceId];
        return { ...g, extraServices: services };
      }
      return g;
    }));
  };

  const calculateNights = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 0;
  };

  const calculateGuestTotal = (guest) => {
    const nights = calculateNights(guest.checkIn, guest.checkOut);
    const roomCost = nights * roomRates[guest.roomType];
    const servicesCost = guest.extraServices.reduce((sum, serviceId) => {
      const service = services.find(s => s.id === serviceId);
      return sum + (service ? service.price * nights : 0);
    }, 0);
    return roomCost + servicesCost;
  };

  const grandTotal = guests.reduce((sum, guest) => sum + calculateGuestTotal(guest), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Bed className="w-8 h-8" />
              <h1 className="text-3xl font-bold">Hostel Bill Calculator</h1>
            </div>
            <p className="text-indigo-100">Calculate accommodation and service charges</p>
          </div>

          <div className="p-8">
            {/* Room Rates Info */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8">
              <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <IndianRupee className="w-5 h-5" />
                Room Rates (per night)
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Dorm Bed</div>
                  <div className="text-xl font-bold text-indigo-600">₹{roomRates.dorm}</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Private Room</div>
                  <div className="text-xl font-bold text-indigo-600">₹{roomRates.private}</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Double Room</div>
                  <div className="text-xl font-bold text-indigo-600">₹{roomRates.double}</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Suite</div>
                  <div className="text-xl font-bold text-indigo-600">₹{roomRates.suite}</div>
                </div>
              </div>
            </div>

            {/* Guests */}
            {guests.map((guest, index) => (
              <div key={guest.id} className="border-2 border-gray-200 rounded-xl p-6 mb-6 hover:border-indigo-300 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-600" />
                    Guest {index + 1}
                  </h3>
                  {guests.length > 1 && (
                    <button
                      onClick={() => removeGuest(guest.id)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Guest Name
                    </label>
                    <input
                      type="text"
                      value={guest.name}
                      onChange={(e) => updateGuest(guest.id, 'name', e.target.value)}
                      placeholder="Enter name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Room Type
                    </label>
                    <select
                      value={guest.roomType}
                      onChange={(e) => updateGuest(guest.id, 'roomType', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="dorm">Dorm Bed - ₹{roomRates.dorm}/night</option>
                      <option value="private">Private Room - ₹{roomRates.private}/night</option>
                      <option value="double">Double Room - ₹{roomRates.double}/night</option>
                      <option value="suite">Suite - ₹{roomRates.suite}/night</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      value={guest.checkIn}
                      onChange={(e) => updateGuest(guest.id, 'checkIn', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      value={guest.checkOut}
                      onChange={(e) => updateGuest(guest.id, 'checkOut', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Extra Services */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    <Coffee className="w-4 h-4 inline mr-1" />
                    Extra Services (per night)
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {services.map(service => (
                      <label key={service.id} className="flex items-center gap-2 cursor-pointer p-3 border-2 border-gray-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-300 transition-colors">
                        <input
                          type="checkbox"
                          checked={guest.extraServices.includes(service.id)}
                          onChange={() => toggleService(guest.id, service.id)}
                          className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
                        />
                        <span className="text-sm text-gray-700">
                          {service.name} <span className="font-semibold">(${service.price})</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Guest Breakdown */}
                {guest.checkIn && guest.checkOut && (
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600">Nights</div>
                        <div className="font-bold text-indigo-700">{calculateNights(guest.checkIn, guest.checkOut)}</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Room Cost</div>
                        <div className="font-bold text-indigo-700">
                          ${calculateNights(guest.checkIn, guest.checkOut) * roomRates[guest.roomType]}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600">Services</div>
                        <div className="font-bold text-indigo-700">
                          ${guest.extraServices.reduce((sum, serviceId) => {
                            const service = services.find(s => s.id === serviceId);
                            return sum + (service ? service.price * calculateNights(guest.checkIn, guest.checkOut) : 0);
                          }, 0)}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600">Guest Total</div>
                        <div className="font-bold text-lg text-indigo-700">${calculateGuestTotal(guest)}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Add Guest Button */}
            <button
              onClick={addGuest}
              className="w-full py-3 border-2 border-dashed border-indigo-300 rounded-xl text-indigo-600 hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2 font-medium mb-6"
            >
              <Plus className="w-5 h-5" />
              Add Another Guest
            </button>

            {/* Grand Total */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calculator className="w-8 h-8" />
                  <div>
                    <div className="text-indigo-100 text-sm">Total Bill</div>
                    <div className="text-4xl font-bold">${grandTotal.toFixed(2)}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-indigo-100 text-sm">Total Guests</div>
                  <div className="text-2xl font-bold">{guests.length}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}