import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const petOptions = ['Any', 'Allowed', 'Not allowed', 'Dogs', 'Cats'];
const leaseOptions = ['Any', 'Month-to-month', '6-month', '12-month'];
const furnishedOptions = ['Any', 'Yes', 'No'];
const listingAgeOptions = ['Any', 'Last 7 days', 'Last 14 days', 'Last 30 days'];
const amenitiesOptions = [
    'Air conditioning',
    'Washer/Dryer',
    'Parking',
    'Pool',
    'Gym',
    'Furnished',
    'Pet friendly',
    'Balcony',
    'Fireplace',
    'Dishwasher'
];

const RentFiltersPanel = ({ filters, setFilters, onClose }) => {
    // Local state for move-in date
    const [moveInDate, setMoveInDate] = useState(filters.moveInDate ? new Date(filters.moveInDate) : null);
    const [deposit, setDeposit] = useState(filters.deposit || 0);
    const [amenities, setAmenities] = useState(filters.amenities || []);

    const toggleAmenity = (amenity) => {
        setAmenities(prev =>
            prev.includes(amenity)
                ? prev.filter(a => a !== amenity)
                : [...prev, amenity]
        );
    };

    const handleApply = () => {
        setFilters(f => ({
            ...f,
            moveInDate,
            deposit,
            amenities
        }));
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 z-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl shadow-lg max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-bold mb-4">More Filters</h2>
                <div className="grid grid-cols-2 gap-4">
                    {/* Pets Allowed */}
                    <div>
                        <label className="block text-sm font-medium">Pets Allowed</label>
                        <select
                            className="w-full border rounded px-2 py-1"
                            value={filters.pets || ''}
                            onChange={e => setFilters(f => ({ ...f, pets: e.target.value }))}
                        >
                            {petOptions.map(opt => (
                                <option key={opt} value={opt === 'Any' ? '' : opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    {/* Lease Length */}
                    <div>
                        <label className="block text-sm font-medium">Lease Length</label>
                        <select
                            className="w-full border rounded px-2 py-1"
                            value={filters.leaseLength || ''}
                            onChange={e => setFilters(f => ({ ...f, leaseLength: e.target.value }))}
                        >
                            {leaseOptions.map(opt => (
                                <option key={opt} value={opt === 'Any' ? '' : opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    {/* Furnished */}
                    <div>
                        <label className="block text-sm font-medium">Furnished</label>
                        <select
                            className="w-full border rounded px-2 py-1"
                            value={filters.furnished || ''}
                            onChange={e => setFilters(f => ({ ...f, furnished: e.target.value }))}
                        >
                            {furnishedOptions.map(opt => (
                                <option key={opt} value={opt === 'Any' ? '' : opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    {/* Deposit Amount */}
                    <div>
                        <label className="block text-sm font-medium">Deposit Amount</label>
                        <input
                            type="range"
                            min={0}
                            max={10000}
                            step={100}
                            value={deposit}
                            onChange={e => setDeposit(Number(e.target.value))}
                            className="w-full"
                        />
                        <div className="text-center mt-1">${deposit}</div>
                    </div>
                    {/* Square Footage */}
                    <div>
                        <label className="block text-sm font-medium">Sqft (min)</label>
                        <input
                            type="number"
                            className="w-full border rounded px-2 py-1"
                            value={filters.minSqft || ''}
                            onChange={e => setFilters(f => ({ ...f, minSqft: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Sqft (max)</label>
                        <input
                            type="number"
                            className="w-full border rounded px-2 py-1"
                            value={filters.maxSqft || ''}
                            onChange={e => setFilters(f => ({ ...f, maxSqft: e.target.value }))}
                        />
                    </div>
                    {/* Move-in Date */}
                    <div>
                        <label className="block text-sm font-medium">Move-in Date</label>
                        <DatePicker
                            selected={moveInDate}
                            onChange={date => setMoveInDate(date)}
                            className="w-full border rounded px-2 py-1"
                            placeholderText="Select date"
                        />
                    </div>
                    {/* Listing Age */}
                    <div>
                        <label className="block text-sm font-medium">Listing Age</label>
                        <select
                            className="w-full border rounded px-2 py-1"
                            value={filters.listingAge || ''}
                            onChange={e => setFilters(f => ({ ...f, listingAge: e.target.value }))}
                        >
                            {listingAgeOptions.map(opt => (
                                <option key={opt} value={opt === 'Any' ? '' : opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    {/* Keyword Search */}
                    <div className="col-span-2">
                        <label className="block text-sm font-medium">Keyword Search</label>
                        <input
                            type="text"
                            className="w-full border rounded px-2 py-1"
                            value={filters.keywords || ''}
                            onChange={e => setFilters(f => ({ ...f, keywords: e.target.value }))}
                            placeholder="e.g. fenced yard, in-law suite, city view"
                        />
                    </div>
                    {/* Amenities */}
                    <div className="col-span-2">
                        <label className="block text-sm font-medium">Amenities</label>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {amenitiesOptions.map((amenity) => (
                                <label key={amenity} className="flex items-center gap-1">
                                    <input
                                        type="checkbox"
                                        checked={amenities.includes(amenity)}
                                        onChange={() => toggleAmenity(amenity)}
                                    />
                                    {amenity}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex justify-end gap-2 mt-6">
                    <button
                        onClick={handleApply}
                        className="px-4 py-2 rounded bg-[#1e498c] text-white"
                    >
                        Apply
                    </button>
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded bg-gray-200"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RentFiltersPanel;