import { useState, useCallback, useEffect } from 'react';
import type { Habit } from '../types';
import { formatDateISO } from '../utils/dateUtils';
import { EMOJIS } from '../components/EmojiPicker';

const RANDOM_HABIT_NAMES = [
    'Drink 8 glasses of water',
    'Read 1 chapter of a book',
    'Go for a 15-minute walk',
    'Meditate for 5 minutes',
    'Learn a new vocabulary word',
    'Write in a journal',
    'Practice guitar',
    'Tidy up one area',
    'Morning stretching',
    'Avoid social media for an hour',
];

const HABITS_STORAGE_KEY = 'habitsApp.habits';

const getInitialHabits = (): Habit[] => {
    try {
        const item = window.localStorage.getItem(HABITS_STORAGE_KEY);
        if (item) {
            return JSON.parse(item);
        }
    } catch (error) {
        console.error('Error reading habits from localStorage', error);
    }
    
    // Return default habits if localStorage is empty or has an error
    return [
        {
            id: '1',
            name: 'Read for 20 minutes',
            emoji: '📚',
            createdAt: new Date().toISOString(),
            logs: {
                [formatDateISO(new Date(Date.now() - 86400000 * 2))]: true,
                [formatDateISO(new Date(Date.now() - 86400000))]: true,
                [formatDateISO(new Date())]: true,
            }
        },
        {
            id: '2',
            name: 'Workout',
            emoji: '💪',
            createdAt: new Date().toISOString(),
            logs: {
                 [formatDateISO(new Date(Date.now() - 86400000 * 4))]: true,
                 [formatDateISO(new Date(Date.now() - 86400000))]: true,
            }
        },
        {
            id: '3',
            name: 'Meditate',
            emoji: '🧘',
            createdAt: new Date().toISOString(),
            logs: {}
        },
    ];
};

export const useHabits = () => {
    const [habits, setHabits] = useState<Habit[]>(getInitialHabits);

    useEffect(() => {
        try {
            window.localStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habits));
        } catch (error) {
            console.error('Error saving habits to localStorage', error);
        }
    }, [habits]);


    const addHabit = useCallback((name: string, emoji: string) => {
        const newHabit: Habit = {
            id: new Date().getTime().toString(),
            name,
            emoji,
            createdAt: new Date().toISOString(),
            logs: {},
        };
        setHabits(prevHabits => [newHabit, ...prevHabits]);
    }, []);

    const addRandomHabit = useCallback(() => {
        const randomLogs: { [date: string]: boolean } = {};
        // Generate logs randomly over the past year for a more diverse history
        for (let i = 0; i < 365; i++) {
            // Lowered probability for a more realistic distribution over a year
            if (Math.random() > 0.7) { // 30% chance to log a day
                const date = new Date();
                date.setDate(date.getDate() - i);
                randomLogs[formatDateISO(date)] = true;
            }
        }

        const newHabit: Habit = {
            id: new Date().getTime().toString(),
            name: RANDOM_HABIT_NAMES[Math.floor(Math.random() * RANDOM_HABIT_NAMES.length)],
            emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
            createdAt: new Date().toISOString(),
            logs: randomLogs,
        };
        setHabits(prevHabits => [newHabit, ...prevHabits]);
    }, []);

    const deleteHabit = useCallback((habitId: string) => {
        setHabits(prevHabits => prevHabits.filter(habit => habit.id !== habitId));
    }, []);

    const toggleHabitLog = useCallback((habitId: string, date: Date) => {
        const dateKey = formatDateISO(date);
        setHabits(prevHabits =>
            prevHabits.map(habit => {
                if (habit.id === habitId) {
                    const newLogs = { ...habit.logs };
                    if (newLogs[dateKey]) {
                        delete newLogs[dateKey];
                    } else {
                        newLogs[dateKey] = true;
                    }
                    return { ...habit, logs: newLogs };
                }
                return habit;
            })
        );
    }, []);

    const updateHabitLogs = useCallback((habitId: string, newLogs: { [date: string]: boolean }) => {
        setHabits(prevHabits =>
            prevHabits.map(habit => {
                if (habit.id === habitId) {
                    return { ...habit, logs: newLogs };
                }
                return habit;
            })
        );
    }, []);

    const calculateStreak = useCallback((habit: Habit): number => {
        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const todayKey = formatDateISO(today);
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);
        const yesterdayKey = formatDateISO(yesterday);

        let currentDate = new Date(today);
        if (!habit.logs[todayKey] && !habit.logs[yesterdayKey]) {
            return 0;
        }
        
        if (!habit.logs[todayKey]) {
           currentDate.setDate(currentDate.getDate() - 1);
        }

        while (true) {
            const dateKey = formatDateISO(currentDate);
            if (habit.logs[dateKey]) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);
            } else {
                break;
            }
        }

        return streak;
    }, []);

    const calculateTotalCount = useCallback((habit: Habit): number => {
        return Object.values(habit.logs).filter(Boolean).length;
    }, []);

    const calculateCompletedToday = useCallback((): number => {
        const todayKey = formatDateISO(new Date());
        return habits.filter(habit => habit.logs[todayKey]).length;
    }, [habits]);

    const calculateLongestStreak = useCallback((): number => {
        if (habits.length === 0) {
            return 0;
        }
        const streaks = habits.map(habit => calculateStreak(habit));
        return Math.max(...streaks);
    }, [habits, calculateStreak]);

    return { habits, addHabit, addRandomHabit, deleteHabit, toggleHabitLog, updateHabitLogs, calculateStreak, calculateTotalCount, calculateCompletedToday, calculateLongestStreak };
};