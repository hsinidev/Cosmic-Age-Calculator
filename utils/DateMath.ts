
export interface Age {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

/**
 * Calculates the precise age in years, months, and days between two dates.
 * This function correctly handles leap years and varying month lengths.
 * @param birthDate The date of birth.
 * @param targetDate The date to calculate the age to (e.g., today's date).
 * @returns An Age object with the breakdown.
 */
export function calculateAge(birthDate: Date, targetDate: Date): Age {
  let targetYear = targetDate.getFullYear();
  let targetMonth = targetDate.getMonth();
  let targetDay = targetDate.getDate();

  const birthYear = birthDate.getFullYear();
  const birthMonth = birthDate.getMonth();
  const birthDay = birthDate.getDate();

  let years = targetYear - birthYear;
  let months = targetMonth - birthMonth;
  let days = targetDay - birthDay;
  
  // If days are negative, "borrow" a month
  if (days < 0) {
    months--;
    // Get the last day of the month before the target month
    const daysInLastMonth = new Date(targetYear, targetMonth, 0).getDate();
    days += daysInLastMonth;
  }

  // If months are negative, "borrow" a year
  if (months < 0) {
    years--;
    months += 12;
  }
  
  const totalDays = Math.floor((targetDate.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24));

  return { years, months, days, totalDays };
}
