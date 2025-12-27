function findMissing(arr, N) {
  let expectedSum = (N * (N + 1)) / 2;
  let actualSum = arr.reduce((sum, num) => sum + num, 0);
  return expectedSum - actualSum;
}

console.log(findMissing([1, 2, 4, 5], 5)); // 3
