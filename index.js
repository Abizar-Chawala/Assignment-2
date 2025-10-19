// Reverse a String
function reverseString() {
  const input = document.getElementById("reverseInput").value;
  let reversed = "";
  for (let i = input.length - 1; i >= 0; i--) {
    reversed += input[i];
  }
  document.getElementById("reverseOutput").textContent = `Reversed: ${reversed}`;
}

// Palindrome Checker
function checkPalindrome() {
  const input = document.getElementById("palindromeInput").value;
  let reversed = "";
  for (let i = input.length - 1; i >= 0; i--) {
    reversed += input[i];
  }
  if (input === reversed) {
    document.getElementById("palindromeOutput").textContent = `${input} is a palindrome ✅`;
  } else {
    document.getElementById("palindromeOutput").textContent = `${input} is not a palindrome ❌`;
  }
}

// Tip Calculator
function calculateTotal() {
  var subtotal = parseFloat(document.getElementById("subtotal").value);
  var tipPercent = parseFloat(document.getElementById("tipPercent").value);

  var tipAmount = (subtotal * tipPercent) / 100;
  var total = subtotal + tipAmount;

  document.getElementById("totalOutput").textContent = 
    "Tip: $" + tipAmount.toFixed(2) + " | Total: $" + total.toFixed(2);
}
