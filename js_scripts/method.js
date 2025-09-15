var fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.clear = function () {
    this.length = 0;
};
fruits.clear();
console.log(fruits);
var foo = { x: 0, inc: function (x) { this.x += x; } };
foo.inc(5);
console.log(foo.x); // prints 5