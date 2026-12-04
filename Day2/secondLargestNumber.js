
function getSecondLargest(numbers, distinctOnly = true) {

    let largestNumber = null;
    let secondLargestNumber = null;

    for (let number of numbers) {

        if (largestNumber === null || number > largestNumber) {

            secondLargestNumber = largestNumber;
            largestNumber = number;

        } else if ((distinctOnly ? number < largestNumber : number <= largestNumber)
            && (secondLargestNumber === null || number > secondLargestNumber)) {

            secondLargestNumber = number;
        }
    }

    return secondLargestNumber;
}


function countNegativeNumbers(numbers) {

    let negativeCounter = 0;

    for (let number of numbers) {

        if (number < 0) {
            negativeCounter++;
        }
    }

    return negativeCounter;
}


let numbers = [10, 5, 20, 8, 20, 3, -4, -7, -2];

let secondLargest = getSecondLargest(numbers);

if (secondLargest !== null) {
    console.log("Second Largest:", secondLargest);
} else {
    console.log("No second largest value exists.");
}

console.log("Negative Numbers:", countNegativeNumbers(numbers));

