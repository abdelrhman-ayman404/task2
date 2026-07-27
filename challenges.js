
function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
      console.log("FizzBuzz");
    } else if (i % 3 == 0) {
      console.log("Fizz");
    } else if (i % 5 == 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

function isPalindrome(str) {
  str = str.toLowerCase();

  let text = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] != " ") {
      text += str[i];
    }
  }

  
  for (let i = 0; i < text.length / 2; i++) {
    if (text[i] != text[text.length - 1 - i]) {
      return false;
    }
  }

  return true;
}


console.log("FizzBuzz:");
fizzBuzz(20);

console.log("madam:", isPalindrome("madam"));
console.log("hello:", isPalindrome("hello"));
console.log("A man a plan a canal Panama:", isPalindrome("A man a plan a canal Panama"));