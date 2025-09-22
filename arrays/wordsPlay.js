

//this file plays around array string methods

let sentence = "i had a sentence then i split it";
let result = sentence
  .split(" ") // split into words
  .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize each
  .join(" "); // join back

console.log(result);
// "I Had A Sentence Then I Split It"
