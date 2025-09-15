function foo(i) {
    var x = { count: 0 };
    return function () {
        x.count += i;
        console.log("x.count = " + x.count);
    };
}
m = foo(5); n = foo(7);
m(); m(); n(); n();