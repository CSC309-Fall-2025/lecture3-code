function testScope() {
  if (true) {
    var color = "blue";
    let age = 30;
    console.log(age);
  }
  console.log(color); 
  console.log(age);
}

testScope();
console.log(color);