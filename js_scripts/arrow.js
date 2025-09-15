const person = {
  name: 'King Bob',
  greet() {
    setTimeout(() => {
      console.log(this.name + " says hi!");
    }, 500);
  }
};

person.greet();