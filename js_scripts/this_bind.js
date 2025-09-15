const person = {
  name: 'King Bob',
  greet() {
    setTimeout(function() {
      console.log(this.name + " says hi!");
    }.bind(this), 500);
  }
};

person.greet(); // Outputs: "King Bob says hi!"

