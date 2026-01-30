// Factorial using iteration

const n = 5;
let fact = 1;

for (let i = 1; i <= n; i++) {
  fact = fact * i;
}

console.log("Factorial (Iteration):", fact);

// Factorial using recursion

function factorial(n1) {
  if (n1 === 0 || n1 === 1) return 1;
  return n1 * factorial(n1 - 1);
}

const n1 = 5;
console.log("Factorial (Recursion):", factorial(n1));
