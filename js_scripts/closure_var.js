function outer() {
    let a = [];
    for (var i = 1; i <= 5; i++)
        a.push(function () {
            return i;
        });
    return a;
}

for (fun of outer()) {
    console.log("i = " + fun());
}