import React, { useState } from 'react';
import HabitCard from '../components/HabitCard';
import AddHabitModal from '../components/AddHabitModal';
import ConfirmDeleteModal from '../components/ConfirmDeleteModal';
import MonthViewModal from '../components/MonthViewModal';
import StatsCard from '../components/StatsCard';
import { useHabits } from '../hooks/useHabits';
import type { Habit } from '../types';

const TotalHabitsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
);

const CompletedTodayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const LongestStreakIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.C14 5 16.09 5.777 17.657 7.343A8 8 0 0117.657 18.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1014.12 11.88a3 3 0 00-4.242 4.241z" />
    </svg>
);

const HabitsPage: React.FC = () => {
    const { habits, addHabit, addRandomHabit, deleteHabit, toggleHabitLog, updateHabitLogs, calculateStreak, calculateTotalCount, calculateCompletedToday, calculateLongestStreak } = useHabits();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [habitToDelete, setHabitToDelete] = useState<Habit | null>(null);
    const [habitForMonthView, setHabitForMonthView] = useState<Habit | null>(null);

    const handleDeleteConfirm = () => {
        if (habitToDelete) {
            deleteHabit(habitToDelete.id);
            setHabitToDelete(null);
        }
    };

    const handleSaveMonthView = (habitId: string, newLogs: { [date: string]: boolean }) => {
        updateHabitLogs(habitId, newLogs);
        setHabitForMonthView(null);
    };

    const totalHabits = habits.length;
    const completedToday = calculateCompletedToday();
    const longestStreak = calculateLongestStreak();

    return (
        <div className="container mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
            <header className="flex flex-col sm:flex-row justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-extrabold text-white tracking-tight">My Habits</h1>
                    <p className="text-gray-400 mt-1">Track your progress and build better routines.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:mt-0 w-full sm:w-auto">
                    <button
                        onClick={addRandomHabit}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 font-semibold text-white bg-teal-600 rounded-lg shadow-lg hover:bg-teal-700 transition-transform transform hover:scale-105"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        Random Habit
                    </button>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 font-semibold text-white bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-700 transition-transform transform hover:scale-105"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                        New Habit
                    </button>
                </div>
            </header>

            {habits.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Overall Stats</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <StatsCard title="Total Habits" value={totalHabits} icon={<TotalHabitsIcon />} />
                        <StatsCard title="Completed Today" value={completedToday} icon={<CompletedTodayIcon />} />
                        <StatsCard title="Longest Streak" value={`${longestStreak} days`} icon={<LongestStreakIcon />} />
                    </div>
                </section>
            )}

            {habits.length > 0 ? (
                <main className="grid grid-cols-1 gap-6">
                    {habits.map(habit => (
                        <HabitCard 
                            key={habit.id}
                            habit={habit}
                            onToggle={toggleHabitLog}
                            onDelete={() => setHabitToDelete(habit)}
                            onOpenMonthView={() => setHabitForMonthView(habit)}
                            streak={calculateStreak(habit)}
                            totalCount={calculateTotalCount(habit)}
                        />
                    ))}
                </main>
            ) : (
                <div className="text-center py-20 px-6 bg-gray-800 rounded-lg">
                    <h2 className="text-2xl font-semibold text-white">No habits yet!</h2>
                    <p className="text-gray-400 mt-2">Click "New Habit" to start your journey.</p>
                </div>
            )}
            

            <AddHabitModal 
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAddHabit={addHabit}
            />

            <ConfirmDeleteModal
                isOpen={!!habitToDelete}
                onClose={() => setHabitToDelete(null)}
                onConfirm={handleDeleteConfirm}
                habitName={habitToDelete?.name || ''}
            />

            <MonthViewModal
                isOpen={!!habitForMonthView}
                habit={habitForMonthView}
                onClose={() => setHabitForMonthView(null)}
                onSave={handleSaveMonthView}
            />
        </div>
    );
};

export default HabitsPage;