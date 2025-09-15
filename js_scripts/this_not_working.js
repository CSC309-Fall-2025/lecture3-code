const personWithProblem = {
  name: 'King Bob',
  greet() {
    setTimeout(function() {
      console.log(this.name + " says hi!");
    }, 500);
  }
};

personWithProblem.greet();