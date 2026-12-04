const prompt = require("prompt-sync")();

let pizzaMenu = `
Welcome to Iya Mariam Pizza Mobile App
-------------------------------------------------------------
Pizza Type    | Number of Slices | Price per Box
Sapa Size     | 4                | 2,500
Small Money   | 6                | 2,900
Big Boys      | 8                | 4,000
Odogwu Size   | 12               | 5,200
-------------------------------------------------------------

`;

console.log(pizzaMenu);

let numberOfPeople = Number(prompt("How many people are expecting at your birthday?: "));
let pizzaType = Number(prompt("What Pizza Type do you prefer? (1-4): "));

function pizzaOptionTool(peopleNumber, pizzaChoice) {
    let numberOfSlices = 0;
    let pricePerBox = 0;
    let selectedPizza = "";

    switch (pizzaChoice) {
        case 1:
            selectedPizza = "Sapa Size";
            numberOfSlices = 4;
            pricePerBox = 2500;
            break;
        case 2:
            selectedPizza = "Small Money";
            numberOfSlices = 6;
            pricePerBox = 2900;
            break;
        case 3:
            selectedPizza = "Big Boys";
            numberOfSlices = 8;
            pricePerBox = 4000;
            break;
        case 4:
            selectedPizza = "Odogwu Size";
            numberOfSlices = 12;
            pricePerBox = 5200;
            break;
        default:
            console.log("Invalid Pizza Selection!");
            return;
    }

    let numberOfBoxes = Math.ceil(peopleNumber / numberOfSlices);
    let totalSlices = numberOfBoxes * numberOfSlices;
    let leftoverSlices = totalSlices - peopleNumber;
    let totalPrice = numberOfBoxes * pricePerBox;

    console.log("You selected: " + selectedPizza);
    console.log("Number of boxes to buy: " + numberOfBoxes);
    console.log("Number of leftover slices: " + leftoverSlices);
    console.log("Total price: N" + totalPrice);
}

const pizzDetails = pizzaOptionTool(numberOfPeople, pizzaType);

