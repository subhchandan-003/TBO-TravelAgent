import React, { useState } from 'react';
import axios from 'axios';
import { IntentForm } from './components/IntentForm';
import { BundleDisplay } from './components/BundleDisplay';
import { BundleCustomizer } from './components/BundleCustomizer';
import { QuoteBuilder } from './components/QuoteBuilder';

interface AppState {
  step: 'intent' | 'bundles' | 'customize' | 'quote' | 'booking';
  intent: any;
  bundles: any[];
  selectedBundle: any;
  quote: any;
}

export function App() {
  const [appState, setAppState] = useState<AppState>({
    step: 'intent',
    intent: null,
    bundles: [],
    selectedBundle: null,
    quote: null,
  });
  const [loading, setLoading] = useState(false);

  const handleIntentSubmit = async (query: string): Promise<void> => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/intents/extract', { query });
      const intent = response.data.data;

      // Generate bundles
      const bundlesResponse = await axios.post('http://localhost:5000/api/bundles/generate', { intent });
      const bundles = bundlesResponse.data.data;

      setAppState({
        step: 'bundles',
        intent,
        bundles,
        selectedBundle: null,
        quote: null,
      });
    } catch (error) {
      console.error('Error extracting intent:', error);
      alert('Failed to process query. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleBundleSelect = (bundle: any) => {
    setAppState({
      ...appState,
      step: 'customize',
      selectedBundle: bundle,
    });
  };

  const handleBundleCustomize = async (customizedBundle: any) => {
    setAppState({
      ...appState,
      step: 'quote',
      selectedBundle: customizedBundle,
    });
  };

  const handleQuoteGenerate = async (quote: any) => {
    setAppState({
      ...appState,
      step: 'booking',
      quote,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-indigo-600">TBO TravelAgent™</h1>
          <p className="text-gray-600 mt-1">AI-powered B2B travel assistant for agents</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex justify-between items-center mb-8">
          {['intent', 'bundles', 'customize', 'quote', 'booking'].map((step, idx) => (
            <div key={step} className="flex items-center flex-1">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold transition ${
                  ['intent', 'bundles', 'customize', 'quote', 'booking'].indexOf(appState.step) >= idx
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {idx + 1}
              </div>
              {idx < 4 && (
                <div
                  className={`flex-1 h-1 mx-2 transition ${
                    ['intent', 'bundles', 'customize', 'quote', 'booking'].indexOf(appState.step) > idx
                      ? 'bg-indigo-600'
                      : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {appState.step === 'intent' && (
            <IntentForm onSubmit={handleIntentSubmit} loading={loading} />
          )}

          {appState.step === 'bundles' && (
            <BundleDisplay bundles={appState.bundles} onSelectBundle={handleBundleSelect} />
          )}

          {appState.step === 'customize' && appState.selectedBundle && (
            <BundleCustomizer bundle={appState.selectedBundle} onCustomize={handleBundleCustomize} />
          )}

          {appState.step === 'quote' && appState.selectedBundle && (
            <QuoteBuilder bundle={appState.selectedBundle} onGenerateQuote={handleQuoteGenerate} />
          )}

          {appState.step === 'booking' && appState.quote && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-green-600 mb-4">✅ Booking Confirmed!</h2>
              <p className="text-gray-600 mb-4">Quote has been sent to client for approval.</p>
              <button
                onClick={() => setAppState({ step: 'intent', intent: null, bundles: [], selectedBundle: null, quote: null })}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Start New Booking
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
