let arr = [10, 5, 20, 8, 20, 15];

let uniqueArr = [...new Set(arr)];
uniqueArr.sort((a, b) => b - a);

let secondLargest = uniqueArr[1];

console.log(secondLargest);
