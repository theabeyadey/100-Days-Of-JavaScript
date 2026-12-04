
const prompt = require("prompt-sync")();

function atmOptions(choiceNumber, initialBalance) {

    switch (choiceNumber) {

        case 1:
            let depositAmount = Number(prompt("Enter amount to deposit: "));

            if (depositAmount > 0) {
                initialBalance += depositAmount;
                console.log("Deposit successful!");
                console.log(`New Balance: ₦${initialBalance}`);
            } else {
                console.log("Invalid deposit amount.");
            }
            break;

        case 2:
            let withdrawalAmount = Number(prompt("Enter amount to withdraw: "));

            if (withdrawalAmount <= 0) {
                console.log("Invalid withdrawal amount.");

            } else if (withdrawalAmount > initialBalance) {
                console.log("Insufficient balance!");

            } else {
                initialBalance -= withdrawalAmount;
                console.log("Withdrawal successful!");
                console.log(`Remaining Balance: ₦${initialBalance}`);
            }
            break;

        case 3:
            console.log(`Your Current Balance is: ₦${initialBalance}`);
            break;

        default:
            console.log("Invalid option! Please select between 1 and 4.");
    }

    return initialBalance;
}


const atmMenu = `
Welcome to Horixon Bank NG
----------------------------
Select an option to continue
----------------------------
Press 1 to Deposit.
Press 2 to Withdraw.
Press 3 to Check Balance.
Press 4 to Exit.
----------------------------
`;

let initialBalance = 1000;
let choiceNumber;

do {

    console.log(atmMenu);

    choiceNumber = Number(prompt("Enter your choice: "));

    if (choiceNumber === 4) {
        console.log("Thank you for banking with Horixon Bank NG.");
        break;
    }

    initialBalance = atmOptions(choiceNumber, initialBalance);

} while (choiceNumber !== 4);

