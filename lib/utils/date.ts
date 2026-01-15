import { format, formatDistance, isToday, isTomorrow, isThisWeek, isThisMonth } from "date-fns";

// Helper function to check if date is this weekend (Saturday or Sunday)
function isThisWeekend(date: Date): boolean {
  const today = new Date();
  const dayOfWeek = today.getDay(); // 0 = Sunday, 6 = Saturday
  const dateDay = date.getDay();
  
  // Get this Saturday
  const thisSaturday = new Date(today);
  const daysUntilSaturday = (6 - dayOfWeek + 7) % 7 || 7;
  thisSaturday.setDate(today.getDate() + daysUntilSaturday);
  thisSaturday.setHours(23, 59, 59, 999);
  
  // Get this Sunday
  const thisSunday = new Date(thisSaturday);
  thisSunday.setDate(thisSaturday.getDate() + 1);
  thisSunday.setHours(23, 59, 59, 999);
  
  // Check if date is between today and this Sunday
  return date >= today && date <= thisSunday && (dateDay === 0 || dateDay === 6);
}

export function formatEventDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  
  if (isToday(dateObj)) {
    return `Today, ${format(dateObj, "MMM d, h:mm a")}`;
  }
  
  if (isTomorrow(dateObj)) {
    return `Tomorrow, ${format(dateObj, "MMM d, h:mm a")}`;
  }
  
  return format(dateObj, "EEEE, MMM d, h:mm a");
}

export function formatEventDateShort(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return format(dateObj, "MMM d");
}

export function formatEventTime(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return format(dateObj, "h:mm a");
}

export function getRelativeTime(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return formatDistance(dateObj, new Date(), { addSuffix: true });
}

export function matchesDateFilter(date: Date | string, filter: string): boolean {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  
  switch (filter) {
    case "today":
      return isToday(dateObj);
    case "week":
      return isThisWeek(dateObj);
    case "weekend":
      return isThisWeekend(dateObj);
    case "month":
      return isThisMonth(dateObj);
    default:
      return true;
  }
}
