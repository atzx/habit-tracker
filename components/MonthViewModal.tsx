import React, { useState, useEffect } from 'react';
import type { Habit } from '../types';
import { formatDateISO } from '../utils/dateUtils';

interface MonthViewModalProps {
  isOpen: boolean;
  habit: Habit | null;
  onClose: () => void;
  onSave: (habitId: string, newLogs: { [date: string]: boolean }) => void;
}

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const MonthViewModal: React.FC<MonthViewModalProps> = ({ isOpen, habit, onClose, onSave }) => {
  const [tempLogs, setTempLogs] = useState<{ [date: string]: boolean }>({});

  useEffect(() => {
    if (habit) {
      setTempLogs(habit.logs);
    }
  }, [habit]);

  if (!isOpen || !habit) return null;

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthName = today.toLocaleString('default', { month: 'long' });
  
  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDayIndex = firstDayOfMonth.getDay();

  const handleDayClick = (day: number) => {
    const date = new Date(year, month, day);
    const dateKey = formatDateISO(date);
    const newLogs = { ...tempLogs };
    if (newLogs[dateKey]) {
      delete newLogs[dateKey];
    } else {
      newLogs[dateKey] = true;
    }
    setTempLogs(newLogs);
  };

  const handleSave = () => {
    onSave(habit.id, tempLogs);
  };

  const handleReset = () => {
    setTempLogs({});
  };

  const calendarDays = Array.from({ length: startDayIndex }, (_, i) => <div key={`empty-${i}`} />);
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateKey = formatDateISO(date);
    const isCompleted = !!tempLogs[dateKey];
    const isToday = formatDateISO(today) === dateKey;

    calendarDays.push(
      <button
        key={day}
        onClick={() => handleDayClick(day)}
        className={`w-12 h-12 flex items-center justify-center rounded-full text-white font-semibold transition-colors duration-200
          ${isCompleted ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-600 hover:bg-gray-500'}
          ${isToday ? 'ring-2 ring-offset-2 ring-offset-gray-800 ring-indigo-400' : ''}
        `}
      >
        {day}
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl shadow-2xl p-6 w-full max-w-lg transform transition-all duration-300 scale-100 animate-fade-in-up">
        <div className="flex justify-between items-center mb-4">
          <div>
             <h2 className="text-2xl font-bold text-white">{habit.name}</h2>
             <p className="text-gray-400">{monthName} {year}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center mb-4">
            {weekDays.map(day => <div key={day} className="text-gray-400 font-bold text-sm">{day}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-2">
            {calendarDays}
        </div>

        <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2 rounded-lg bg-yellow-600 text-white font-semibold hover:bg-yellow-700 transition"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-lg bg-gray-600 text-white font-semibold hover:bg-gray-500 transition"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              OK
            </button>
          </div>
      </div>
       <style>{`
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px) scale(0.95); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default MonthViewModal;