// Fibonacci using iteration

const n = 10;
let a = 0, b = 1;

console.log("Fibonacci Series:");

for (let i = 0; i < n; i++) {
  console.log(a);
  let next = a + b;
  a = b;
  b = next;
}
 

// Fibonacci using recursion

function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const n1 = 10;

console.log("Fibonacci Series:");

for (let i = 0; i < n1; i++) {
  console.log(fibonacci(i));
}
