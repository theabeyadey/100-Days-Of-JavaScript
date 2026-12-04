const prompt = require("prompt-sync")();
let deliverysToday = prompt("Hey rider! How many orders did you complete today?: ");

let basePay = 5000;
let dailyDeliveryTarget = 100;
let expectedPayment = 0;

function deliveryPerfomance(ordersCompleted) {
    if (ordersCompleted > 100) {
    console.log("Please enter a valid completed delivery.");

    }
    else if (ordersCompleted >= 70) {
    expectedPayment += ordersCompleted * 500 + 5000;
    }
    else if (ordersCompleted > 59 && ordersCompleted < 70) {
    expectedPayment += ordersCompleted * 250 + 5000;
    }
    else if (ordersCompleted > 49 && ordersCompleted < 60) {
    expectedPayment += ordersCompleted * 200 + 5000;
    }
    else if (ordersCompleted > 0 && ordersCompleted < 50) {
    expectedPayment += ordersCompleted * 160 + 5000;
    } 
    else if (ordersCompleted == 0) {
    expectedPayment += ordersCompleted * 0 + 5000;
    }
    else {
    console.log("Please enter a valid completed delivery.");

    }

return expectedPayment;
}

const ridersPayment = deliveryPerfomance(deliverysToday);
console.log("You have earned a sum of " + ridersPayment + " for " + deliverysToday + " successful deliveries today and included basepay of " + basePay + " we go again and earn more tomorrow.");

        


