function leftRotate(arr, k) {
  let n = arr.length;
  k = k % n;
  return arr.slice(k).concat(arr.slice(0, k));
}

console.log(leftRotate([1, 2, 3, 4, 5], 2));
