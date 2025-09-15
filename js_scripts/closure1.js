function outer() {
    var b = 10;
    var c = 100;
    function inner() {
        var a = 20;
        console.log("a = " + a + ", b = " + b);
        a++;
        b++;
    }
    return inner;
}
var X = outer(); 
var Y = outer();

console.log("First call to X:");
X();
console.log("Second call to X:");
X();
console.log("First call to Y:");
Y();
console.log("Second call to Y:");
Y();