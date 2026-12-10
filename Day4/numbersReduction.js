const prompt = require("prompt-sync")();
let collectedNumber = Number(prompt("Enter a number(2digits+): "));

let numberSum = 0;

function numberReduction(number) {
   if (collectedNumber > 0) {
        while (number > 0) {
            let extractedNumber = Math.floor(number % 10);
            number = Math.floor(number / 10); 
        
            numberSum += extractedNumber;
        }
        return numberSum;
    }
    else {
        console.log("invalid input")
    }
}

const finalValue = numberReduction(collectedNumber);
const finaleValue = numberReduction(finalValue);

console.log("Final Result: " + (finaleValue - finalValue));
