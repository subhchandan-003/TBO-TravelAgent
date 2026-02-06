import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
export const QuoteBuilder = ({ bundle, onGenerateQuote }) => {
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
    const onSubmit = async (data) => {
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
        }
        catch (error) {
            console.error('Error generating quote:', error);
            alert('Failed to generate quote');
        }
        finally {
            setLoading(false);
        }
    };
    const finalPrice = Math.round(bundle.pricing.total * (1 + agentMarkup / 100));
    return (_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-bold mb-6 text-gray-800", children: "Step 4: Generate Quote" }), _jsxs("form", { onSubmit: handleSubmit(onSubmit), className: "space-y-6", children: [_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Client Name" }), _jsx("input", { type: "text", ...register('clientName'), className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500", placeholder: "Client name" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Client Email" }), _jsx("input", { type: "email", ...register('clientEmail'), className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500", placeholder: "client@example.com" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Agent Markup (%)" }), _jsx("input", { type: "number", ...register('agentMarkup', { valueAsNumber: true }), className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500", min: "0", max: "100" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Include Insurance?" }), _jsx("input", { type: "checkbox", ...register('includeInsurance'), className: "w-4 h-4" })] })] }), _jsxs("div", { className: "bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-lg border border-indigo-200", children: [_jsx("h3", { className: "font-semibold text-gray-800 mb-4", children: "Quote Summary" }), _jsxs("div", { className: "space-y-2 text-sm", children: [_jsxs("div", { className: "flex justify-between", children: [_jsx("span", { children: "Base Package Price:" }), _jsxs("span", { children: ["\u20B9", bundle.pricing.total.toLocaleString()] })] }), _jsxs("div", { className: "flex justify-between", children: [_jsxs("span", { children: ["Agent Markup (", agentMarkup, "%):"] }), _jsxs("span", { className: "text-green-600 font-semibold", children: ["\u20B9", Math.round(bundle.pricing.total * (agentMarkup / 100)).toLocaleString()] })] }), _jsxs("div", { className: "flex justify-between text-lg font-bold text-indigo-600 pt-2 border-t", children: [_jsx("span", { children: "Final Quote Price:" }), _jsxs("span", { children: ["\u20B9", finalPrice.toLocaleString()] })] })] })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { className: "border rounded-lg p-4", children: [_jsx("h4", { className: "font-semibold text-gray-800 mb-3", children: "\u2713 Inclusions" }), _jsxs("ul", { className: "text-sm space-y-1 text-gray-600", children: [_jsx("li", { children: "\u2713 Round-trip flights with taxes" }), _jsx("li", { children: "\u2713 Hotel accommodation" }), _jsx("li", { children: "\u2713 Airport transfers" }), _jsx("li", { children: "\u2713 Sightseeing activities" }), _jsx("li", { children: "\u2713 24/7 customer support" }), _jsx("li", { children: "\u2713 Travel itinerary & documents" })] })] }), _jsxs("div", { className: "border rounded-lg p-4", children: [_jsx("h4", { className: "font-semibold text-gray-800 mb-3", children: "\u2717 Exclusions" }), _jsxs("ul", { className: "text-sm space-y-1 text-gray-600", children: [_jsx("li", { children: "\u2717 Travel insurance (optional add-on)" }), _jsx("li", { children: "\u2717 Personal expenses & meals" }), _jsx("li", { children: "\u2717 Visa fees & applications" }), _jsx("li", { children: "\u2717 Domestic transfers" }), _jsx("li", { children: "\u2717 Optional upgrades" }), _jsx("li", { children: "\u2717 Travel outside package" })] })] })] }), _jsxs("div", { className: "bg-yellow-50 border border-yellow-200 rounded-lg p-4", children: [_jsx("h4", { className: "font-semibold text-yellow-900 mb-2", children: "\uD83D\uDCCB Cancellation Policy" }), _jsx("p", { className: "text-sm text-yellow-800", children: "Free cancellation up to 30 days before departure. 50% refund for cancellations 15-30 days before departure. No refund within 15 days of departure." })] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed", children: loading ? 'Generating Quote...' : 'Generate & Send Quote' })] })] }));
};
//# sourceMappingURL=QuoteBuilder.js.map