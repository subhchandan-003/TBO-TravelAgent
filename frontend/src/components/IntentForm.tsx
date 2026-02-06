import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface IntentFormProps {
  onSubmit: (query: string) => Promise<void>;
  loading: boolean;
}

export const IntentForm: React.FC<IntentFormProps> = ({ onSubmit, loading }: IntentFormProps) => {
  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      query: 'Goa, 5 nights, 2 adults + 1 child, budget ₹60k, beach, mid-Dec, flexible dates',
    },
  });

  const query = watch('query');

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Step 1: Describe Your Travel Intent</h2>
      
      <form onSubmit={handleSubmit((data: any) => onSubmit(data.query))}>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Travel Query (Natural Language)
          </label>
          <textarea
            {...register('query')}
            rows={4}
            placeholder="E.g., Goa beach vacation for 2 adults and 1 child, 5 nights, budget ₹60k, mid-December, flexible dates"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-2">Describe destination, dates, travelers, budget, preferences, and constraints</p>
        </div>

        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-3">Example Queries:</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>✓ "Bangkok, 7 nights, 2 adults, luxury hotels, January, ₹1,50,000 budget"</li>
            <li>✓ "Jaipur heritage tour, 3 nights, family with 2 kids, mid-budget, February"</li>
            <li>✓ "Bali adventure trip, 10 days, couple, water sports, March-April, flexible budget"</li>
          </ul>
        </div>

        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? 'Processing...' : 'Generate Travel Bundles'}
        </button>
      </form>
    </div>
  );
};
