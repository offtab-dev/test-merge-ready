const DELIVERY_DAYS = 3;

/** The day an order should arrive, such as "Friday 8 January". */
export const describeDeliveryDate = (orderedAt) => {
  const date = new Date(orderedAt);
  date.setDate(date.getDate() + DELIVERY_DAYS);
  return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
};
