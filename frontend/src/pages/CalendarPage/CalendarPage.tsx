import React, { useState, useMemo } from 'react';
import { useEvents } from '../../hooks/useEvents';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { Event } from '../../hooks/useEvents';
import styles from './CalendarPage.module.css';

const CalendarPage: React.FC = () => {
    const { events, loading, error } = useEvents();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
    const firstDayWeekDay = firstDayOfMonth.getDay();
    const daysInMonth = lastDayOfMonth.getDate();

    const calendarDays = useMemo(() => {
        const days = [];
        
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDayWeekDay; i++) {
            days.push(null);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(day);
        }
        
        return days;
    }, [firstDayWeekDay, daysInMonth]);    const getEventsForDay = (day: number) => {
        const dayDate = new Date(currentYear, currentMonth, day);
        return events.filter(event => {
            const startDate = new Date(event.start_date);
            const endDate = new Date(event.end_date);
            return dayDate >= startDate && dayDate <= endDate;
        });
    };    const getEventSpanInfo = (event: Event, day: number) => {
        const dayDate = new Date(currentYear, currentMonth, day);
        const startDate = new Date(event.start_date);
        const endDate = new Date(event.end_date);
        
        // Normalize dates to remove time component for comparison
        dayDate.setHours(0, 0, 0, 0);
        startDate.setHours(0, 0, 0, 0);
        endDate.setHours(0, 0, 0, 0);
        
        const isMultiDay = startDate.getTime() !== endDate.getTime();
        
        // Check if this is the start day of the event in this month
        const isStartDay = startDate.getTime() === dayDate.getTime();
        
        // Check if this is the end day of the event in this month  
        const isEndDay = endDate.getTime() === dayDate.getTime();
        
        // Check if this is a middle day (continues from previous and to next)
        const isMiddleDay = dayDate.getTime() > startDate.getTime() && dayDate.getTime() < endDate.getTime();
        
        return {
            isStartDay,
            isEndDay,
            isMiddleDay,
            isMultiDay
        };
    };

    const navigateMonth = (direction: 'prev' | 'next') => {
        setCurrentDate(prevDate => {
            const newDate = new Date(prevDate);
            if (direction === 'prev') {
                newDate.setMonth(newDate.getMonth() - 1);
            } else {
                newDate.setMonth(newDate.getMonth() + 1);
            }
            return newDate;
        });
    };

    const formatEventTime = (event: Event) => {
        const startDate = new Date(event.start_date);
        const endDate = new Date(event.end_date);
        const startTime = event.start_time || '00:00';
        const endTime = event.end_time || '23:59';
        
        if (startDate.toDateString() === endDate.toDateString()) {
            return `${startTime} - ${endTime}`;
        } else {
            return `${startDate.toLocaleDateString()} ${startTime} - ${endDate.toLocaleDateString()} ${endTime}`;
        }
    };

    if (loading) return <LoadingSpinner />;

    if (error) {
        return (
            <div className={styles.errorContainer}>
                <h2>Error Loading Calendar</h2>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className={styles.calendarContainer}>
            <div className={styles.header}>
                <h1>Event Calendar</h1>
                <div className={styles.navigation}>
                    <button 
                        className={styles.navButton} 
                        onClick={() => navigateMonth('prev')}
                    >
                        &#8249;
                    </button>
                    <h2 className={styles.monthYear}>
                        {monthNames[currentMonth]} {currentYear}
                    </h2>
                    <button 
                        className={styles.navButton} 
                        onClick={() => navigateMonth('next')}
                    >
                        &#8250;
                    </button>
                </div>
            </div>

            <div className={styles.calendar}>
                <div className={styles.weekDaysHeader}>
                    {weekDays.map(day => (
                        <div key={day} className={styles.weekDay}>
                            {day}
                        </div>
                    ))}
                </div>

                <div className={styles.calendarGrid}>
                    {calendarDays.map((day, index) => {
                        if (day === null) {
                            return <div key={index} className={styles.emptyDay}></div>;
                        }

                        const dayEvents = getEventsForDay(day);
                        const isToday = new Date().toDateString() === new Date(currentYear, currentMonth, day).toDateString();

                        return (
                            <div 
                                key={day} 
                                className={`${styles.calendarDay} ${isToday ? styles.today : ''}`}
                            >
                                <div className={styles.dayNumber}>{day}</div>                                <div className={styles.eventsContainer}>
                                    {dayEvents.slice(0, 4).map(event => {
                                        const spanInfo = getEventSpanInfo(event, day);
                                        return (
                                            <div
                                                key={event.id}
                                                className={`${styles.eventItem} ${
                                                    spanInfo.isMultiDay ? 
                                                        spanInfo.isStartDay ? styles.eventStart :
                                                        spanInfo.isEndDay ? styles.eventEnd :
                                                        spanInfo.isMiddleDay ? styles.eventMiddle : ''
                                                    : styles.eventSingle
                                                }`}
                                                onClick={() => setSelectedEvent(event)}
                                                title={`${event.name} - ${formatEventTime(event)}`}
                                            >                                                <span className={styles.eventName}>
                                                    {event.name.length > 25 ? `${event.name.substring(0, 22)}...` : event.name}
                                                </span>
                                            </div>
                                        );
                                    })}
                                    {dayEvents.length > 4 && (
                                        <div className={styles.moreEvents}>
                                            +{dayEvents.length - 4} more
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {selectedEvent && (
                <div className={styles.modal} onClick={() => setSelectedEvent(null)}>
                    <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <h3>{selectedEvent.name}</h3>
                            <button 
                                className={styles.closeButton}
                                onClick={() => setSelectedEvent(null)}
                            >
                                ×
                            </button>
                        </div>
                        <div className={styles.modalBody}>
                            <div className={styles.eventDetails}>
                                <div className={styles.timeInfo}>
                                    <strong>Time:</strong> {formatEventTime(selectedEvent)}
                                </div>
                                {selectedEvent.description && (
                                    <div className={styles.description}>
                                        <strong>Description:</strong>
                                        <p>{selectedEvent.description}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className={styles.upcomingEvents}>
                <h3>Upcoming Events</h3>
                <div className={styles.eventsList}>
                    {events
                        .filter(event => new Date(event.start_date) >= new Date())
                        .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime())
                        .slice(0, 5)
                        .map(event => (
                            <div key={event.id} className={styles.upcomingEvent}>
                                <div className={styles.eventInfo}>
                                    <h4>{event.name}</h4>
                                    <p className={styles.eventTime}>{formatEventTime(event)}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default CalendarPage;
