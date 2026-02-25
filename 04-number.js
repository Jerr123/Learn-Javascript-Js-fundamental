// number.js
// Learning number on javascript

//arithmetic operation
// 1. plus (+)
// 2. minus (-)
// 3. times (*)
// 4. divided (/)
// 5. modulo (%)

// Youre a fruit seller and these are a price list of your fruit
// 1. apple = Rp.5000
// 2. banana = Rp.10000

// Customer buy 3 apple and 2 banana
// Customer have Rp.10000 coupon discount
// How much seller must pay to you?

const costApple = 5000;
const purchasedApple = 3;
const costBanana = 10000;
const purchasedBanana = 2;
const discountPrice = 10000;
const originalPrice = (purchasedApple * costApple) + (purchasedBanana * costBanana);
const discountTenPercent = 0.1 * originalPrice;

console.log(originalPrice - discountPrice);
console.log(originalPrice - discountTenPercent);