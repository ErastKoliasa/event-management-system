export function formatEventDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
  }).format(new Date(date));
}

/** Converts an HTML date input value (YYYY-MM-DD) to ISO for the API. */
export function dateInputToIso(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day).toISOString();
}

/** Converts an ISO date string to YYYY-MM-DD for HTML date inputs. */
export function isoToDateInput(date: string): string {
  const d = new Date(date);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
