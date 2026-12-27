
 // delivery.js - Calculates delivery costs and the final order price.
 // Rules: Delivery is free for members or orders of 50 GEL or more. Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometre.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
let deliveryFee = 3 + 0.5 * distanceKm;
// decision
// decision
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = 3 + 0.5 * distanceKm;
}
// result
const finalTotal = orderTotal + deliveryFee;

console.log(`Your order is ${orderTotal} GEL. Delivery costs ${deliveryFee} GEL. Your final total is ${finalTotal} GEL.`);
