import React, { useState } from 'react';
import DatePicker from './DatePicker';

interface DateRangePickerProps {
  value: string;
  onChange: (dateRange: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({ 
  value, 
  onChange, 
  placeholder = "Select date range", 
  className = "",
  disabled = false 
}) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleStartDateChange = (date: string) => {
    setStartDate(date);
    const range = endDate ? `${date} - ${endDate}` : date;
    onChange(range);
  };

  const handleEndDateChange = (date: string) => {
    setEndDate(date);
    const range = startDate ? `${startDate} - ${date}` : date;
    onChange(range);
  };

  return (
    <div className={`date-range-picker ${className}`}>
      <DatePicker 
        value={startDate}
        onChange={handleStartDateChange}
        placeholder="Start date"
        disabled={disabled}
      />
      <span className="date-range-separator">to</span>
      <DatePicker 
        value={endDate}
        onChange={handleEndDateChange}
        placeholder="End date"
        disabled={disabled}
      />
    </div>
  );
};

export default DateRangePicker; 