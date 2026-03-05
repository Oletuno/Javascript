const oldPrices = [10, 20, 30, 40];

const salePrices = oldPrices.map((price) => {
  // We take the current price and multiply by 2
  const doubled = price * 2;
  
  // We MUST return the value to put it in the new array
  return doubled;
});

console.log(salePrices); // Output: [20, 40, 60, 80]
console.log(oldPrices);  // Output: [10, 20, 30, 40] (Original is unchanged!)
