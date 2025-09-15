const hero = { alias : "Batman", name : "Bruce Wayne" };
let {alias, ...rest} = hero;
console.log(rest.name + " is " + alias);