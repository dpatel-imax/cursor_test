import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Edit, Trash2 } from 'lucide-react';

interface CalendarEvent {
  id: string;
  date: string;
  description: string;
  color: string;
}

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CalendarModal: React.FC<CalendarModalProps> = ({ isOpen, onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Sample events data
  const events: CalendarEvent[] = [
    { id: '1', date: '2024-03-14', description: 'Localized Inserts ETA', color: '#87CEEB' },
    { id: '2', date: '2024-03-15', description: 'Localized Inserts Redelivery Received', color: '#FFA500' },
    { id: '3', date: '2024-03-15', description: 'Logos Received', color: '#FF0000' },
    { id: '4', date: '2024-03-18', description: 'Logos Redelivery ETA', color: '#32CD32' },
    { id: '5', date: '2024-03-19', description: 'Cards ETA', color: '#DDA0DD' },
    { id: '6', date: '2024-03-21', description: 'Cards Received', color: '#FF69B4' },
    { id: '7', date: '2024-03-28', description: 'Final Delivery', color: '#FFA500' }
  ];

  // Handle Escape key for modal
  React.useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen, onClose]);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    return { daysInMonth, startingDay };
  };

  const getEventsForDate = (date: string) => {
    return events.filter(event => event.date === date);
  };

  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const getMonthName = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const goToPreviousMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const { daysInMonth, startingDay } = getDaysInMonth(currentDate);

  const renderCalendar = () => {
    const days = [];
    const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

    // Add day headers
    dayNames.forEach(day => {
      days.push(
        <div key={day} className="calendar-day-header">
          {day}
        </div>
      );
    });

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = formatDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day));
      const dayEvents = getEventsForDate(dateString);
      const isToday = dateString === formatDate(new Date());

      days.push(
        <div 
          key={day} 
          className={`calendar-day ${isToday ? 'today' : ''} ${dayEvents.length > 0 ? 'has-events' : ''}`}
        >
          <span className="day-number">{day}</span>
          {dayEvents.length > 0 && (
            <div className="event-dots">
              {dayEvents.slice(0, 3).map((event, index) => (
                <div 
                  key={event.id}
                  className="event-dot"
                  style={{ backgroundColor: event.color }}
                  title={event.description}
                />
              ))}
              {dayEvents.length > 3 && (
                <div className="more-events">+{dayEvents.length - 3}</div>
              )}
            </div>
          )}
        </div>
      );
    }

    return days;
  };

  if (!isOpen) return null;

  return (
    <div className="calendar-modal-overlay">
      <div className="calendar-modal-content">
        <div className="calendar-modal-header">
          <h2>Calendar View</h2>
          <button className="close-calendar-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="calendar-container">
          <div className="calendar-navigation">
            <button className="nav-button" onClick={goToPreviousMonth}>
              <ChevronLeft size={20} />
            </button>
            <h3 className="current-month">{getMonthName(currentDate)}</h3>
            <button className="nav-button" onClick={goToNextMonth}>
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="calendar-grid">
            {renderCalendar()}
          </div>

          <div className="calendar-actions">
            <button className="today-button" onClick={goToToday}>
              Today
            </button>
            <button className="clear-button">
              Clear
            </button>
          </div>
        </div>

        <div className="timeline-container">
          <h3>Event Timeline</h3>
          <div className="timeline">
            {events.map(event => (
              <div key={event.id} className="timeline-event">
                <div 
                  className="timeline-dot"
                  style={{ backgroundColor: event.color }}
                />
                <div className="timeline-content">
                  <div className="event-date">
                    {new Date(event.date).toLocaleDateString('en-US', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>
                  <div className="event-description">
                    {event.description}
                  </div>
                </div>
                <div className="event-actions">
                  <button className="action-button edit">
                    <Edit size={14} />
                  </button>
                  <button className="action-button delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarModal; 