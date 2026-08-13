/** Calculate estimated delivery date range (2-5 business days from now) in Persian. */
export function getEstimatedDelivery(): string {
  const now = new Date();
  const minDate = new Date(now);
  minDate.setDate(now.getDate() + 2);
  const maxDate = new Date(now);
  maxDate.setDate(now.getDate() + 5);

  const fa = new Intl.DateTimeFormat("fa-IR", {
    month: "long",
    day: "numeric",
  });

  return `${fa.format(minDate)} تا ${fa.format(maxDate)}`;
}
