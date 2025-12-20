import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEventMutations } from '../../hooks/useEvents';
import { useLocationMutations } from '../../hooks/useLocations';
import { useAuth } from '../../AuthContext';
import { Location } from '../../hooks/useEvents';
import LocationPicker from '../../components/LocationPicker/LocationPicker';
import styles from './CreateEventPage.module.css';

const CreateEventPage: React.FC = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [location, setLocation] = useState('');
    const [address, setAddress] = useState('');
    const [latitude, setLatitude] = useState('');
    const [longitude, setLongitude] = useState('');
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
    const [locationSearchResults, setLocationSearchResults] = useState<Location[]>([]);
    const [showLocationSearch, setShowLocationSearch] = useState(false);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const { user, canCreateEvents } = useAuth();
    const { createEvent, loading, error, clearError } = useEventMutations();
    const { searchLocations } = useLocationMutations();    // Check for auth and subscription
    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">Sign in to Create Events</h2>
                    <p className="text-gray-600 mb-8">Join the community to publish your own events.</p>
                    <button onClick={() => navigate('/login')} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">
                        Sign In / Register
                    </button>
                </div>
            </div>
        );
    }

    if (!canCreateEvents()) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white text-center">
                        <div className="inline-block p-3 bg-white/20 rounded-full mb-4">
                            <span className="text-4xl">👑</span>
                        </div>
                        <h2 className="text-3xl font-bold mb-2">Organizer Subscription Required</h2>
                        <p className="text-purple-100">Unlock event creation and reach thousands of people.</p>
                    </div>
                    <div className="p-8">
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">✓</div>
                                <span className="text-gray-700 font-medium">Publish unlimited events</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">✓</div>
                                <span className="text-gray-700 font-medium">Get featured on the homepage</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">✓</div>
                                <span className="text-gray-700 font-medium">Access detailed analytics</span>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-8 flex justify-between items-center">
                            <div>
                                <span className="block text-sm text-gray-500">Monthly Plan</span>
                                <span className="text-2xl font-bold text-gray-900">€9.99<span className="text-sm font-normal text-gray-500">/mo</span></span>
                            </div>
                            <div className="text-green-600 text-sm font-bold bg-green-50 px-3 py-1 rounded-full">
                                Cancel anytime
                            </div>
                        </div>

                        <button onClick={() => alert("Redirecting to Stripe payment flow...")} className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                            Upgrade to Organizer
                        </button>
                        <p className="text-center text-xs text-gray-400 mt-4">Secure payment powered by Stripe</p>
                    </div>
                </div>
            </div>
        );
    }

    const handleLocationSearch = async (searchTerm: string) => {
        if (searchTerm.length > 2) {
            try {
                const results = await searchLocations(searchTerm);
                setLocationSearchResults(results);
                setShowLocationSearch(true);
            } catch (error) {
                console.error('Location search error:', error);
            }
        } else {
            setLocationSearchResults([]);
            setShowLocationSearch(false);
        }
    };

    const handleLocationSelect = (location: Location) => {
        setSelectedLocation(location);
        setLocation(location.name);
        setAddress(location.address || '');
        setLatitude(location.latitude.toString());
        setLongitude(location.longitude.toString());
        setShowLocationSearch(false);
        setLocationSearchResults([]);
    };

    const handleMapLocationSelect = (lat: number, lng: number, address?: string) => {
        setLatitude(lat.toString());
        setLongitude(lng.toString());
        if (address) {
            setAddress(address);
        }
        // Clear selected location since user picked from map
        setSelectedLocation(null);
    };

    const handleLocationInputChange = (value: string) => {
        setLocation(value);
        setSelectedLocation(null); // Clear selection when manually typing
        handleLocationSearch(value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();

        try {
            await createEvent({
                title: name,
                description: description || undefined,
                start_date: startDate || undefined,
                end_date: endDate || undefined,
                start_time: startTime || undefined,
                end_time: endTime || undefined,
                location: location || undefined,
                address: address || undefined,
                latitude: latitude ? parseFloat(latitude) : undefined,
                longitude: longitude ? parseFloat(longitude) : undefined
            });

            setSuccess(true);
            // Reset form
            setName('');
            setDescription('');
            setStartDate('');
            setEndDate('');
            setStartTime('');
            setEndTime('');
            setLocation('');
            setAddress('');
            setLatitude('');
            setLongitude('');
            setSelectedLocation(null);

            // Navigate to events page after a delay
            setTimeout(() => {
                navigate('/my-events');
            }, 2000);
        } catch {
            // Error is handled by the hook
        }
    };

    if (success) {
        return (
            <div className={styles.container}>
                <div className={styles.successMessage}>
                    <h2>Event Created Successfully!</h2>
                    <p>Redirecting to your events...</p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.formContainer}>
                <h2>Create a New Event</h2>
                <p>Share your event with the Skopje community!</p>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name">Event Name *</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            disabled={loading}
                            placeholder="Enter event name"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            disabled={loading}
                            placeholder="Describe your event (optional)"
                            rows={4}
                        />
                    </div>                    <div className={styles.formGroup}>
                        <label htmlFor="startDate">Start Date</label>
                        <input
                            type="date"
                            id="startDate"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="endDate">End Date</label>
                        <input
                            type="date"
                            id="endDate"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className={styles.timeGroup}>                        <div className={styles.formGroup}>
                        <label htmlFor="startTime">Start Time</label>
                        <input
                            type="time"
                            id="startTime"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                            disabled={loading}
                            step="300"
                            title="Select start time (HH:mm format)"
                        />
                    </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="endTime">End Time</label>
                            <input
                                type="time"
                                id="endTime"
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                disabled={loading}
                                step="300"
                                title="Select end time (HH:mm format)"
                            />                        </div>
                    </div>                    <div className={styles.formGroup}>
                        <label htmlFor="location">Venue/Location</label>
                        <div className={styles.locationSearchContainer}>
                            <input
                                type="text"
                                id="location"
                                value={location}
                                onChange={(e) => handleLocationInputChange(e.target.value)}
                                disabled={loading}
                                placeholder="Search existing locations or type new location name"
                            />
                            {selectedLocation && (
                                <div className={styles.selectedLocationIndicator}>
                                    📍 Using existing location: {selectedLocation.name}
                                </div>
                            )}
                            {showLocationSearch && locationSearchResults.length > 0 && (
                                <div className={styles.locationSearchResults}>
                                    {locationSearchResults.map((loc) => (
                                        <div
                                            key={loc.id}
                                            className={styles.locationSearchResult}
                                            onClick={() => handleLocationSelect(loc)}
                                        >
                                            <div className={styles.locationName}>{loc.name}</div>
                                            <div className={styles.locationAddress}>{loc.address}</div>
                                            <div className={styles.locationCategory}>{loc.category}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="address">Address</label>
                        <input
                            type="text"
                            id="address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            disabled={loading}
                            placeholder="Full address (optional)"
                        />
                    </div>

                    <div className={styles.coordinatesGroup}>
                        <h4>📍 Event Location</h4>
                        <p className={styles.coordinatesNote}>
                            Click on the map to select the exact location of your event, or use your current location.
                        </p>

                        <LocationPicker
                            initialLat={latitude ? parseFloat(latitude) : 41.9981}
                            initialLng={longitude ? parseFloat(longitude) : 21.4254}
                            onLocationSelect={handleMapLocationSelect}
                            height={350}
                            className="mb-4"
                        />

                        <div className={styles.timeGroup}>
                            <div className={styles.formGroup}>
                                <label htmlFor="latitude">Latitude</label>
                                <input
                                    type="number"
                                    id="latitude"
                                    value={latitude}
                                    onChange={(e) => setLatitude(e.target.value)}
                                    disabled={loading}
                                    placeholder="e.g., 41.9973"
                                    step="any"
                                    min="-90"
                                    max="90"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="longitude">Longitude</label>
                                <input
                                    type="number"
                                    id="longitude"
                                    value={longitude}
                                    onChange={(e) => setLongitude(e.target.value)}
                                    disabled={loading}
                                    placeholder="e.g., 21.4280"
                                    step="any"
                                    min="-180"
                                    max="180"
                                />
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className={styles.errorMessage}>
                            {error}
                        </div>
                    )}

                    <div className={styles.buttonGroup}>
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className={styles.cancelButton}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={loading || !name.trim()}
                        >
                            {loading ? 'Creating...' : 'Create Event'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateEventPage;
