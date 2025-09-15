const fruits = ['apple', 'banana', 'cherry'];
const car = { make: 'Honda', model: 'Civic', year: 2022 };

console.log("--- Classic for loop ---");
for (let i = 0; i < fruits.length; i++) {
    console.log(`Index ${i}: ${fruits[i]}`);
}

console.log("--- for...of loop ---");
for (const fruit of fruits) {
    console.log(fruit);
}

console.log("--- for...in loop ---");
for (const key in car) {
    console.log(`${key}: ${car[key]}`);
}

console.log("--- while loop ---");
let count = 3;
while (count > 0) {
    console.log(`Countdown: ${count}`);
    count--;
}

console.log("--- Array.forEach() method ---");
fruits.forEach((fruit, index) => {
    console.log(`forEach -> ${index}: ${fruit}`);
});