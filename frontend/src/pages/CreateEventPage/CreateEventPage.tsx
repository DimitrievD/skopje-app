import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEventMutations } from '../../hooks/useEvents';
import { useAuth } from '../../AuthContext';
import styles from './CreateEventPage.module.css';

const CreateEventPage: React.FC = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [success, setSuccess] = useState(false);    
    const navigate = useNavigate();
    const { user, canCreateEvents } = useAuth();
    const { createEvent, loading, error, clearError } = useEventMutations();// Redirect if not authorized
    React.useEffect(() => {
        if (!user || !canCreateEvents()) {
            navigate('/');
        }
    }, [user, navigate, canCreateEvents]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();        try {
            await createEvent({
                name,
                description: description || undefined,
                start_date: startDate || undefined,
                end_date: endDate || undefined,
                start_time: startTime || undefined,
                end_time: endTime || undefined
            });
            
            setSuccess(true);
            // Reset form
            setName('');
            setDescription('');
            setStartDate('');
            setEndDate('');
            setStartTime('');
            setEndTime('');
            
            // Navigate to events page after a delay
            setTimeout(() => {
                navigate('/my-events');
            }, 2000);
        } catch (err) {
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
                            />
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
