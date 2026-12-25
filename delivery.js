// delivery.js - ...
// Rules: ...

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
let deliveryFee = 3 + 0.5 * distanceKm;
// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
}
// result
const finalTotal = orderTotal + deliveryFee;

console.log(`Your order is ${orderTotal} GEL. Delivery costs ${deliveryFee} GEL. Your final total is ${finalTotal} GEL.`);