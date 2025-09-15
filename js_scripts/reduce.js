const numbersToSum = [1, 2, 3, 4, 5];
const sum = numbersToSum.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);

console.log("Original Array:", numbersToSum);
console.log("Reduced Value (Sum):", sum);