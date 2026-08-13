/** Format a number as Persian Toman currency with thousands separators. */
export function formatToman(value: number): string {
  const fa = new Intl.NumberFormat("fa-IR", {
    maximumFractionDigits: 0,
  }).format(value);
  return `${fa} تومان`;
}

/** Convert latin digits in a string to Persian digits. */
export function toPersianDigits(input: string | number): string {
  const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(input).replace(/\d/g, (d) => faDigits[Number(d)]);
}
