export function calculateTotal(cartItems) {
  return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
}

export function applyDiscount(total, discount) {
  return (total * discount) / 100;
}

export function getCouponDiscount(couponCode, totalAmount) {
  let discountpersent = 0;

  switch (couponCode) {
    case "SAVE10":
      discountpersent = 10;
      break;
    case "SAVE20":
      discountpersent = 20;
      break;
    case "SAVE30":
      discountpersent = 30;
      break;
    default:
      discountpersent = 0;
  }

  const discountAmount = applyDiscount(totalAmount, discountpersent);

  return {
    isvalid: discountpersent > 0,
    discountpersent,
    discountAmount
  };
}
