const DAY_MS = 24 * 60 * 60 * 1000;

export const daysUntil = (isoDate: string, from = new Date()): number => {
  const target = new Date(isoDate + (isoDate.length === 10 ? 'T20:00:00' : ''));
  return Math.max(0, Math.ceil((target.getTime() - from.getTime()) / DAY_MS));
};

/** "in 3 days", "tomorrow", "today" */
export const relativeDraw = (isoDate: string): string => {
  const days = daysUntil(isoDate);
  if (days <= 0) {
    return 'today';
  }
  if (days === 1) {
    return 'tomorrow';
  }
  return `in ${days} days`;
};
