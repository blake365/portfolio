/** A date as years: the start of July 2026 is 2026.5. */
export const dateToYears = (d: Date) => d.getFullYear() + (d.getMonth() + d.getDate() / 31) / 12;
