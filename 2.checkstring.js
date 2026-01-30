// Palindrome check (case & special characters considered)

const str = "madam";

const reversed = str.split("").reverse().join("");

if (str === reversed) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}