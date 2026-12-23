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
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  const target = new Date(year, month, day);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((target - start) / msPerDay);
}