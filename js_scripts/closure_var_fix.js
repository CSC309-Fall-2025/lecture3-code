function outer() {
    let a = [];
    for (var i = 1; i <= 5; i++)
        a.push((function (i) {
            return function () { return i; };
        })(i));
    return a;
}

for (fun of outer()) {
    console.log("i = " + fun());
}