import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import axios from 'axios';
import { IntentForm } from './components/IntentForm';
import { BundleDisplay } from './components/BundleDisplay';
import { BundleCustomizer } from './components/BundleCustomizer';
import { QuoteBuilder } from './components/QuoteBuilder';
export function App() {
    const [appState, setAppState] = useState({
        step: 'intent',
        intent: null,
        bundles: [],
        selectedBundle: null,
        quote: null,
    });
    const [loading, setLoading] = useState(false);
    const handleIntentSubmit = async (query) => {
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
        }
        catch (error) {
            console.error('Error extracting intent:', error);
            alert('Failed to process query. Please check backend connection.');
        }
        finally {
            setLoading(false);
        }
    };
    const handleBundleSelect = (bundle) => {
        setAppState({
            ...appState,
            step: 'customize',
            selectedBundle: bundle,
        });
    };
    const handleBundleCustomize = async (customizedBundle) => {
        setAppState({
            ...appState,
            step: 'quote',
            selectedBundle: customizedBundle,
        });
    };
    const handleQuoteGenerate = async (quote) => {
        setAppState({
            ...appState,
            step: 'booking',
            quote,
        });
    };
    return (_jsxs("div", { className: "min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100", children: [_jsx("header", { className: "bg-white shadow", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 py-6", children: [_jsx("h1", { className: "text-3xl font-bold text-indigo-600", children: "TBO TravelAgent\u2122" }), _jsx("p", { className: "text-gray-600 mt-1", children: "AI-powered B2B travel assistant for agents" })] }) }), _jsxs("main", { className: "max-w-6xl mx-auto px-4 py-8", children: [_jsx("div", { className: "flex justify-between items-center mb-8", children: ['intent', 'bundles', 'customize', 'quote', 'booking'].map((step, idx) => (_jsxs("div", { className: "flex items-center flex-1", children: [_jsx("div", { className: `flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold transition ${['intent', 'bundles', 'customize', 'quote', 'booking'].indexOf(appState.step) >= idx
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-300 text-gray-600'}`, children: idx + 1 }), idx < 4 && (_jsx("div", { className: `flex-1 h-1 mx-2 transition ${['intent', 'bundles', 'customize', 'quote', 'booking'].indexOf(appState.step) > idx
                                        ? 'bg-indigo-600'
                                        : 'bg-gray-300'}` }))] }, step))) }), _jsxs("div", { className: "bg-white rounded-lg shadow-lg p-8", children: [appState.step === 'intent' && (_jsx(IntentForm, { onSubmit: handleIntentSubmit, loading: loading })), appState.step === 'bundles' && (_jsx(BundleDisplay, { bundles: appState.bundles, onSelectBundle: handleBundleSelect })), appState.step === 'customize' && appState.selectedBundle && (_jsx(BundleCustomizer, { bundle: appState.selectedBundle, onCustomize: handleBundleCustomize })), appState.step === 'quote' && appState.selectedBundle && (_jsx(QuoteBuilder, { bundle: appState.selectedBundle, onGenerateQuote: handleQuoteGenerate })), appState.step === 'booking' && appState.quote && (_jsxs("div", { className: "text-center", children: [_jsx("h2", { className: "text-2xl font-bold text-green-600 mb-4", children: "\u2705 Booking Confirmed!" }), _jsx("p", { className: "text-gray-600 mb-4", children: "Quote has been sent to client for approval." }), _jsx("button", { onClick: () => setAppState({ step: 'intent', intent: null, bundles: [], selectedBundle: null, quote: null }), className: "bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition", children: "Start New Booking" })] }))] })] })] }));
}
export default App;
//# sourceMappingURL=App.js.map