export const DELIVERY_CHARGE = 250;
export const FREE_DELIVERY_THRESHOLD = 3000;

export const getDeliveryCharge = (baseSubtotal) => {
  const amount = Number(baseSubtotal) || 0;
  return amount > FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
};
