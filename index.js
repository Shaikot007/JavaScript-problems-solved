// -------------------------------------

function calculateDifference(a, b) {
    return a - b;
}

let result = calculateDifference(9, 4);
console.log(result);

// -------------------------------------

function isOdd(n) {
  return n % 2 !== 0;
}

console.log(isOdd(3));
console.log(isOdd(4));

// -------------------------------------

function findMin(numbers) {
  return Math.min(...numbers);
}

const array = [10, 4, 7, 3, 6];
console.log(findMin(array));

// -------------------------------------

function filterEvenNumbers(numbers) {
  return numbers.filter(num => num % 2 === 0);
}

const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evens = filterEvenNumbers(myNumbers);
console.log(evens);

// -------------------------------------

function sortArrayDescending(numbers) {
  return [...numbers].sort((a, b) => b - a);
}

const originalArray = [80, 20, 99, 60, 10];
const sortedArray = sortArrayDescending(originalArray);

console.log(sortedArray);

// -------------------------------------

function lowercaseFirstLetter(string) {
  if (!string || typeof string !== 'string') return '';
  
  return string.charAt(0).toLowerCase() + string.slice(1);
}

console.log(lowercaseFirstLetter("Hello"));
console.log(lowercaseFirstLetter("JAVASCRIPT"));

// -------------------------------------

function findAverage(arr) {
  if (arr.length === 0) return 0; 
  
  const sum = arr.reduce((acc, val) => acc + val, 0);
  const average = sum / arr.length;
  
  console.log(average);
  return average;
}

findAverage([10, 20, 30, 40]);

// -------------------------------------

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log(isLeapYear(2024));
console.log(isLeapYear(2026));

// -------------------------------------