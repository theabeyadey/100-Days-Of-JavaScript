const prompt = require("prompt-sync")();

let allAsterisks = "";
let numberCounter = 0;

while (true) {
  let enteredNumber = Number(prompt("Enter a number (Enter 22 to stop): "));

  if (enteredNumber === 22) {
    break;
  }

  if (isNaN(enteredNumber) || enteredNumber < 1 || enteredNumber > 15) {
    console.log("Invalid Input, Try Again");
  } else {
    for (let asteriskCount = 1; asteriskCount <= enteredNumber; asteriskCount++) {
      allAsterisks += "*";
    }
    allAsterisks += "\n";
    numberCounter++;
  }
}

console.log(allAsterisks);

