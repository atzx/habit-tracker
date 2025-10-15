import React from 'react';
import type { Habit } from '../types';
import { getPastNDays, formatDateISO } from '../utils/dateUtils';

interface HabitCardProps {
  habit: Habit;
  onToggle: (habitId: string, date: Date) => void;
  onDelete: () => void;
  onOpenMonthView: () => void;
  streak: number;
  totalCount: number;
}

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle, onDelete, onOpenMonthView, streak, totalCount }) => {
  const past7Days = getPastNDays(7);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayISO = formatDateISO(today);

  return (
    <div className="relative bg-gray-800 rounded-xl shadow-lg p-5 transition-transform duration-300 hover:scale-[1.02] hover:shadow-indigo-500/20">
      <button
        onClick={onDelete}
        className="absolute top-3 right-3 text-red-500 hover:text-red-400 transition-colors p-1 rounded-full hover:bg-gray-700/50"
        aria-label={`Delete habit: ${habit.name}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-4xl">{habit.emoji}</span>
          <h3 className="text-xl font-bold text-white mt-2">{habit.name}</h3>
        </div>
        <div className="flex gap-4 text-center mr-8">
            <div>
                <p className="text-3xl font-bold text-indigo-400">{streak}</p>
                <p className="text-xs text-gray-400">Streak</p>
            </div>
            <div>
                <p className="text-3xl font-bold text-teal-400">{totalCount}</p>
                <p className="text-xs text-gray-400">Total</p>
            </div>
        </div>
      </div>
      
      <div className="flex justify-between items-center gap-2">
        {past7Days.map(day => {
          const dateKey = formatDateISO(day);
          const isCompleted = habit.logs[dateKey];
          const isToday = dateKey === todayISO;
          
          return (
            <div key={dateKey} className="flex flex-col items-center gap-2">
                <span className="text-xs font-semibold text-gray-400">{weekDays[day.getDay()]}</span>
                <button
                    onClick={() => onToggle(habit.id, day)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 border-2 
                    ${isCompleted 
                        ? 'bg-green-500 border-green-400 shadow-lg shadow-green-500/20' 
                        : 'bg-gray-700 border-gray-600 hover:bg-gray-600'} 
                    ${isToday ? 'ring-2 ring-offset-2 ring-offset-gray-800 ring-indigo-400' : ''}`}
                >
                    <span className="font-bold text-white">{day.getDate()}</span>
                </button>
            </div>
          );
        })}
        <div className="flex flex-col items-center gap-2 self-end">
             <span className="text-xs font-semibold text-gray-800 invisible">.</span>
            <button
                onClick={onOpenMonthView}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 border-2 bg-gray-700 border-gray-600 hover:bg-gray-600"
                aria-label="Open month view"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
            </button>
        </div>
      </div>
    </div>
  );
};

export default HabitCard;