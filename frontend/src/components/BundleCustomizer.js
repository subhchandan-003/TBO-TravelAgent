import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export const BundleCustomizer = ({ bundle, onCustomize }) => {
    const [lockedItems, setLockedItems] = useState([]);
    const [removedActivities, setRemovedActivities] = useState([]);
    const toggleLock = (itemId) => {
        setLockedItems((prev) => prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]);
    };
    const toggleActivity = (activityId) => {
        setRemovedActivities((prev) => prev.includes(activityId) ? prev.filter((id) => id !== activityId) : [...prev, activityId]);
    };
    const handleProceed = () => {
        const customizedBundle = {
            ...bundle,
            activities: bundle.activities.filter((a) => !removedActivities.includes(a.id)),
        };
        onCustomize(customizedBundle);
    };
    return (_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-bold mb-6 text-gray-800", children: "Step 3: Customize Your Bundle" }), _jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "border rounded-lg p-4", children: [_jsx("h3", { className: "font-semibold text-gray-800 mb-3", children: "\u2708\uFE0F Flights" }), _jsx("div", { className: "space-y-2", children: bundle.flights.map((flight) => (_jsxs("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded border", children: [_jsxs("div", { className: "text-sm", children: [_jsxs("p", { className: "font-semibold", children: [flight.from, " \u2192 ", flight.to, " (", flight.stops === 0 ? 'Direct' : `${flight.stops} stop(s)`, ")"] }), _jsxs("p", { className: "text-xs text-gray-600", children: [flight.airline, " | \u20B9", flight.price.toLocaleString()] })] }), _jsx("button", { onClick: () => toggleLock(flight.id), className: `px-3 py-1 rounded text-xs font-semibold transition ${lockedItems.includes(flight.id)
                                                ? 'bg-yellow-200 text-yellow-800'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`, children: lockedItems.includes(flight.id) ? '🔒 Locked' : '🔓 Lock' })] }, flight.id))) })] }), _jsxs("div", { className: "border rounded-lg p-4", children: [_jsx("h3", { className: "font-semibold text-gray-800 mb-3", children: "\uD83C\uDFE8 Hotels" }), _jsx("div", { className: "space-y-2", children: bundle.hotels.map((hotel) => (_jsxs("div", { className: "flex justify-between items-center p-3 bg-gray-50 rounded border", children: [_jsxs("div", { className: "text-sm", children: [_jsx("p", { className: "font-semibold", children: hotel.name }), _jsxs("p", { className: "text-xs text-gray-600", children: [hotel.category.toUpperCase(), " | ", hotel.nights, " nights | \u20B9", hotel.price.toLocaleString()] })] }), _jsx("button", { onClick: () => toggleLock(hotel.id), className: `px-3 py-1 rounded text-xs font-semibold transition ${lockedItems.includes(hotel.id)
                                                ? 'bg-yellow-200 text-yellow-800'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`, children: lockedItems.includes(hotel.id) ? '🔒 Locked' : '🔓 Lock' })] }, hotel.id))) })] }), _jsxs("div", { className: "border rounded-lg p-4", children: [_jsx("h3", { className: "font-semibold text-gray-800 mb-3", children: "\uD83C\uDFAD Activities" }), _jsx("div", { className: "space-y-2", children: bundle.activities.map((activity) => (_jsxs("div", { className: `flex justify-between items-center p-3 rounded border transition ${removedActivities.includes(activity.id)
                                        ? 'bg-red-50 opacity-50'
                                        : 'bg-gray-50'}`, children: [_jsxs("div", { className: "text-sm", children: [_jsx("p", { className: "font-semibold", children: activity.name }), _jsxs("p", { className: "text-xs text-gray-600", children: [activity.duration, "h | \u20B9", activity.price.toLocaleString()] })] }), _jsx("button", { onClick: () => toggleActivity(activity.id), className: `px-3 py-1 rounded text-xs font-semibold transition ${removedActivities.includes(activity.id)
                                                ? 'bg-red-300 text-red-800'
                                                : 'bg-green-200 text-green-800 hover:bg-red-200'}`, children: removedActivities.includes(activity.id) ? '❌ Removed' : '✓ Include' })] }, activity.id))) })] }), _jsxs("div", { className: "bg-indigo-50 border border-indigo-200 rounded-lg p-4", children: [_jsxs("p", { className: "text-sm text-gray-700 mb-2", children: [_jsx("strong", { children: "Updated Total:" }), " \u20B9", (bundle.pricing.total -
                                        removedActivities.reduce((sum, id) => sum + (bundle.activities.find((a) => a.id === id)?.price || 0), 0)).toLocaleString()] }), _jsx("p", { className: "text-xs text-gray-600", children: "Locked items cannot be changed. Click to unlock if needed." })] }), _jsx("button", { onClick: handleProceed, className: "w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition", children: "Proceed to Quote \u2192" })] })] }));
};
//# sourceMappingURL=BundleCustomizer.js.map