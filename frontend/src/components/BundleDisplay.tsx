import React from 'react';

interface BundleDisplayProps {
  bundles: any[];
  onSelectBundle: (bundle: any) => void;
}

export const BundleDisplay: React.FC<BundleDisplayProps> = ({ bundles, onSelectBundle }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Step 2: Choose Your Bundle</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {bundles.map((bundle) => (
          <div
            key={bundle.id}
            className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer"
            onClick={() => onSelectBundle(bundle)}
          >
            {/* Bundle Header */}
            <div className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white p-4">
              <h3 className="text-lg font-bold">{bundle.name}</h3>
              <p className="text-sm opacity-90">{bundle.description}</p>
            </div>

            {/* Bundle Content */}
            <div className="p-4 space-y-4">
              {/* Pricing */}
              <div className="border-b pb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-2xl font-bold text-indigo-600">₹{bundle.pricing.total.toLocaleString()}</span>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                    {bundle.confidence}% Match
                  </span>
                </div>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>Flights: ₹{bundle.pricing.breakdown.flights.toLocaleString()}</p>
                  <p>Hotels: ₹{bundle.pricing.breakdown.hotels.toLocaleString()}</p>
                  <p>Transfers: ₹{bundle.pricing.breakdown.transfers.toLocaleString()}</p>
                  <p>Activities: ₹{bundle.pricing.breakdown.activities.toLocaleString()}</p>
                </div>
              </div>

              {/* What's Included */}
              <div>
                <h4 className="font-semibold text-sm text-gray-700 mb-2">What's Included:</h4>
                <ul className="text-xs space-y-1 text-gray-600">
                  <li>✓ {bundle.flights.length} Flight segments</li>
                  <li>✓ {bundle.hotels.length} Hotel(s) with {bundle.hotels[0]?.nights} nights</li>
                  <li>✓ {bundle.transfers.length} Transfers</li>
                  <li>✓ {bundle.activities.length} Activities</li>
                </ul>
              </div>

              {/* Explainability */}
              <div className="bg-gray-50 p-3 rounded border border-gray-200">
                <p className="text-xs text-gray-700">{bundle.explainability}</p>
              </div>

              {/* Select Button */}
              <button
                onClick={() => onSelectBundle(bundle)}
                className="w-full bg-indigo-600 text-white py-2 rounded font-semibold hover:bg-indigo-700 transition text-sm"
              >
                Select & Customize
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
