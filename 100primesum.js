let count = 0;
let num = 2;
let sum = 0;

while (count < 100) {
    let prime = true;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            prime = false;
            break;
        }
    }

    if (prime) {
        sum += num;   // prime number add
        count++;
    }

    num++;
}

console.log("Sum of first 100 prime numbers =", sum);
