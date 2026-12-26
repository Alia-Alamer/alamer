/**
 * Eintrag im Lernplan
 * @typedef {Object} Entry
 * @property {number} id
 * @property {"exam"|"task"} type
 * @property {string} subject
 * @property {string} date   Format JJJJ-MM-TT
 * @property {number} hours  geschätzter Gesamtaufwand in Stunden
 */

export function daysUntil(date, today) {
  const parts = date.split("-");

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    throw new Error("Ungültiges Datumsformat. Erwartet wird YYYY-MM-DD.");
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  const target = new Date(year, month, day);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((target - start) / msPerDay);
}

// berechnet  Lernstunden pro Tag bis zum Termin.
export function hoursPerDay(entry, today) {
  if(entry.hours < 0){
    return 0;
  }

  const days = daysUntil(entry.date, today);

  if (days < 0) {
    return 0;
  }

  if (days === 0) {
    return entry.hours;
  }

  return Math.round((entry.hours / days) * 100) / 100;
}