// Count vowels in a string

const str = "Hello World".toLowerCase();

let a = 0, e = 0, i = 0, o = 0, u = 0;

for (let ch of str) {
  if (ch === 'a') a++;
  else if (ch === 'e') e++;
  else if (ch === 'i') i++;
  else if (ch === 'o') o++;
  else if (ch === 'u') u++;
}

console.log("a:", a);
console.log("e:", e);
console.log("i:", i);
console.log("o:", o);
console.log("u:", u);
