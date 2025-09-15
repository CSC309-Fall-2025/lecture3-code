console.log("## --- Global isNaN() Function --- ##");
// The global isNaN() function first tries to convert the value to a number.
// If the result of the conversion is NaN, it returns true.

console.log("\n-- Returns true (is considered Not-a-Number) --");
// These values are either already NaN or cannot be converted to a number.
console.log(`isNaN(NaN):`, isNaN(NaN)); // The value is literally NaN.
console.log(`isNaN(0 / 0):`, isNaN(0 / 0)); // Division by zero results in NaN.
console.log(`isNaN("hello"):`, isNaN("hello")); // String cannot be parsed as a number.
console.log(`isNaN(undefined):`, isNaN(undefined)); // Cannot be converted to a number.
console.log(`isNaN({ a: 1 }):`, isNaN({ a: 1 })); // An object cannot be converted to a number.

console.log("\n-- Returns false (is considered a Number) --");
// These values are either numbers or can be successfully converted to a number.
console.log(`isNaN(123):`, isNaN(123)); // A regular number.
console.log(`isNaN("123"):`, isNaN("123")); // String can be converted to the number 123.
console.log(`isNaN(null):`, isNaN(null)); // null is converted to 0.
console.log(`isNaN(true):`, isNaN(true)); // true is converted to 1.
console.log(`isNaN(""):`, isNaN("")); // An empty string is converted to 0.

console.log("\n\n## --- Number.isNaN() Function (Stricter) --- ##");
// This modern version is stricter. It does NOT try to convert the value.
// It only returns true if the value is already of the type number and is NaN.
// This is generally the recommended version to use.

console.log("\n-- Returns true --");
console.log(`Number.isNaN(NaN):`, Number.isNaN(NaN));
console.log(`Number.isNaN(0 / 0):`, Number.isNaN(0 / 0));

console.log("\n-- Returns false --");
console.log(`Number.isNaN(123):`, Number.isNaN(123));
console.log(`Number.isNaN("hello"):`, Number.isNaN("hello")); // False, because "hello" is a string, not the number NaN.
console.log(`Number.isNaN(undefined):`, Number.isNaN(undefined)); // False, because it's not a number.
console.log(`Number.isNaN(null):`, Number.isNaN(null)); // False, because it's not a number.