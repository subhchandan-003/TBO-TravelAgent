import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

interface QuoteBuilderProps {
  bundle: any;
  onGenerateQuote: (quote: any) => void;
}

export const QuoteBuilder: React.FC<QuoteBuilderProps> = ({ bundle, onGenerateQuote }) => {
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      clientName: 'Client Name',
      clientEmail: 'client@example.com',
      agentMarkup: 10,
      includeInsurance: false,
    },
  });

  const [loading, setLoading] = useState(false);
  const agentMarkup = watch('agentMarkup');

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/quotes/generate', {
        bundle,
        context: {
          agentMarkup: parseInt(data.agentMarkup),
          clientName: data.clientName,
          clientEmail: data.clientEmail,
          validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          includeInsurance: data.includeInsurance,
        },
      });

      const quote = response.data.data;
      onGenerateQuote(quote);
    } catch (error) {
      console.error('Error generating quote:', error);
      alert('Failed to generate quote');
    } finally {
      setLoading(false);
    }
  };

  const finalPrice = Math.round(bundle.pricing.total * (1 + agentMarkup / 100));

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Step 4: Generate Quote</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Client Details */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Client Name</label>
            <input
              type="text"
              {...register('clientName')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="Client name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Client Email</label>
            <input
              type="email"
              {...register('clientEmail')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="client@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Agent Markup (%)
            </label>
            <input
              type="number"
              {...register('agentMarkup', { valueAsNumber: true })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              min="0"
              max="100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Include Insurance?</label>
            <input
              type="checkbox"
              {...register('includeInsurance')}
              className="w-4 h-4"
            />
          </div>
        </div>

        {/* Pricing Summary */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg border border-indigo-200">
          <h3 className="font-semibold text-gray-800 mb-4">Quote Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Base Package Price:</span>
              <span>₹{bundle.pricing.total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Agent Markup ({agentMarkup}%):</span>
              <span className="text-green-600 font-semibold">
                ₹{Math.round(bundle.pricing.total * (agentMarkup / 100)).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold text-indigo-600 pt-2 border-t">
              <span>Final Quote Price:</span>
              <span>₹{finalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Inclusions & Exclusions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-3">✓ Inclusions</h4>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>✓ Round-trip flights with taxes</li>
              <li>✓ Hotel accommodation</li>
              <li>✓ Airport transfers</li>
              <li>✓ Sightseeing activities</li>
              <li>✓ 24/7 customer support</li>
              <li>✓ Travel itinerary & documents</li>
            </ul>
          </div>

          <div className="border rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-3">✗ Exclusions</h4>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>✗ Travel insurance (optional add-on)</li>
              <li>✗ Personal expenses & meals</li>
              <li>✗ Visa fees & applications</li>
              <li>✗ Domestic transfers</li>
              <li>✗ Optional upgrades</li>
              <li>✗ Travel outside package</li>
            </ul>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-semibold text-yellow-900 mb-2">📋 Cancellation Policy</h4>
          <p className="text-sm text-yellow-800">
            Free cancellation up to 30 days before departure. 50% refund for cancellations 15-30 days before departure. No refund within 15 days of departure.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? 'Generating Quote...' : 'Generate & Send Quote'}
        </button>
      </form>
    </div>
  );
};
