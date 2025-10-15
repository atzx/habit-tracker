
/**
 * Formats a Date object into a 'YYYY-MM-DD' string.
 * @param date - The Date object to format.
 * @returns The formatted date string.
 */
export const formatDateISO = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

/**
 * Gets an array of Date objects for the past N days, including today.
 * @param n - The number of past days to retrieve.
 * @returns An array of Date objects, from N-1 days ago to today.
 */
export const getPastNDays = (n: number): Date[] => {
  const dates: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Normalize to the start of the day

  for (let i = n - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    dates.push(date);
  }
  return dates;
};
