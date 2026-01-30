// Prime number check

let n = 54, prime = true;
for(let i=2;i<=Math.sqrt(n);i++){
if(n%i===0){ prime=false; break; }
}
console.log(prime);