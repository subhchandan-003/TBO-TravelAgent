import React, { useState } from 'react';

interface BundleCustomizerProps {
  bundle: any;
  onCustomize: (bundle: any) => void;
}

export const BundleCustomizer: React.FC<BundleCustomizerProps> = ({ bundle, onCustomize }) => {
  const [lockedItems, setLockedItems] = useState<string[]>([]);
  const [removedActivities, setRemovedActivities] = useState<string[]>([]);

  const toggleLock = (itemId: string) => {
    setLockedItems((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const toggleActivity = (activityId: string) => {
    setRemovedActivities((prev) =>
      prev.includes(activityId) ? prev.filter((id) => id !== activityId) : [...prev, activityId]
    );
  };

  const handleProceed = () => {
    const customizedBundle = {
      ...bundle,
      activities: bundle.activities.filter((a: any) => !removedActivities.includes(a.id)),
    };
    onCustomize(customizedBundle);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Step 3: Customize Your Bundle</h2>

      <div className="space-y-6">
        {/* Flights */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3">✈️ Flights</h3>
          <div className="space-y-2">
            {bundle.flights.map((flight: any) => (
              <div
                key={flight.id}
                className="flex justify-between items-center p-3 bg-gray-50 rounded border"
              >
                <div className="text-sm">
                  <p className="font-semibold">
                    {flight.from} → {flight.to} ({flight.stops === 0 ? 'Direct' : `${flight.stops} stop(s)`})
                  </p>
                  <p className="text-xs text-gray-600">{flight.airline} | ₹{flight.price.toLocaleString()}</p>
                </div>
                <button
                  onClick={() => toggleLock(flight.id)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition ${
                    lockedItems.includes(flight.id)
                      ? 'bg-yellow-200 text-yellow-800'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {lockedItems.includes(flight.id) ? '🔒 Locked' : '🔓 Lock'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Hotels */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3">🏨 Hotels</h3>
          <div className="space-y-2">
            {bundle.hotels.map((hotel: any) => (
              <div
                key={hotel.id}
                className="flex justify-between items-center p-3 bg-gray-50 rounded border"
              >
                <div className="text-sm">
                  <p className="font-semibold">{hotel.name}</p>
                  <p className="text-xs text-gray-600">
                    {hotel.category.toUpperCase()} | {hotel.nights} nights | ₹{hotel.price.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => toggleLock(hotel.id)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition ${
                    lockedItems.includes(hotel.id)
                      ? 'bg-yellow-200 text-yellow-800'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {lockedItems.includes(hotel.id) ? '🔒 Locked' : '🔓 Lock'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div className="border rounded-lg p-4">
          <h3 className="font-semibold text-gray-800 mb-3">🎭 Activities</h3>
          <div className="space-y-2">
            {bundle.activities.map((activity: any) => (
              <div
                key={activity.id}
                className={`flex justify-between items-center p-3 rounded border transition ${
                  removedActivities.includes(activity.id)
                    ? 'bg-red-50 opacity-50'
                    : 'bg-gray-50'
                }`}
              >
                <div className="text-sm">
                  <p className="font-semibold">{activity.name}</p>
                  <p className="text-xs text-gray-600">{activity.duration}h | ₹{activity.price.toLocaleString()}</p>
                </div>
                <button
                  onClick={() => toggleActivity(activity.id)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition ${
                    removedActivities.includes(activity.id)
                      ? 'bg-red-300 text-red-800'
                      : 'bg-green-200 text-green-800 hover:bg-red-200'
                  }`}
                >
                  {removedActivities.includes(activity.id) ? '❌ Removed' : '✓ Include'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <p className="text-sm text-gray-700 mb-2">
            <strong>Updated Total:</strong> ₹
            {(
              bundle.pricing.total -
              removedActivities.reduce(
                (sum: number, id: string) =>
                  sum + (bundle.activities.find((a: any) => a.id === id)?.price || 0),
                0
              )
            ).toLocaleString()}
          </p>
          <p className="text-xs text-gray-600">Locked items cannot be changed. Click to unlock if needed.</p>
        </div>

        {/* Proceed Button */}
        <button
          onClick={handleProceed}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Proceed to Quote →
        </button>
      </div>
    </div>
  );
};
