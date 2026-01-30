// Armstrong number using recursion

function countDigits(num) {
  if (num === 0) return 0;
  return 1 + countDigits(Math.floor(num / 10));
}

function armstrongSum(num, power) {
  if (num === 0) return 0;

  const digit = num % 10;
  return Math.pow(digit, power) + armstrongSum(Math.floor(num / 10), power);
}

const number = 153;
const digits = countDigits(number);
const result = armstrongSum(number, digits);

if (result === number) {
  console.log("Armstrong Number");
} else {
  console.log("Not an Armstrong Number");
}
