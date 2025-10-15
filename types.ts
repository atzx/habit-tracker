
export interface Habit {
  id: string;
  name: string;
  emoji: string;
  createdAt: string; // ISO string
  logs: { [date: string]: boolean }; // e.g., { '2023-10-27': true }
}
