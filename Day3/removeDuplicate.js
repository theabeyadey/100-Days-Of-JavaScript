function removeDuplicateIn(numbers) {
  let filteredNumbers = [];

  for (let currentIndex = 0; currentIndex < numbers.length; currentIndex++) {
    let isDuplicate = false;

    for (let checkIndex = 0; checkIndex < filteredNumbers.length; checkIndex++) {
      if (numbers[currentIndex] === filteredNumbers[checkIndex]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      filteredNumbers.push(numbers[currentIndex]);
    }
  }

  return filteredNumbers;
}

console.log(removeDuplicateIn([1, 2, 2, 3, 1]));

