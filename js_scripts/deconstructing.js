const hero = { alias : "Batman", name : "Bruce Wayne" };
const {alias, name} = hero;
console.log(name + " is " + alias);

const {a, n} = hero; // ❌
console.log(n + " is " + a); 