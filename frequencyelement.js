let arr = ["a", "b", "a", "c", "b", "a"];

let frequency = arr.reduce((acc, curr) => {
    acc[curr] = (acc[curr] || 0) + 1;
    return acc;
}, {});

console.log(frequency);
