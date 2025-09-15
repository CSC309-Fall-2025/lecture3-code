const day = "Saturday";

switch (day) {
  case "Monday":
    console.log("It's the start of the week!");
    break;
  case "Friday":
    console.log("The weekend is almost here!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("It's the weekend!");
    break;
  default:
    console.log("It's a regular day.");
    break;
}