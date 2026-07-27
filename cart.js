
const cart = [
  { name: "Keyboard", price: 25, quantity: 1 },
  { name: "Mouse", price: 15, quantity: 2 },
  { name: "Monitor", price: 200, quantity: 1 },
  { name: "USB Cable", price: 10, quantity: 3 }
];


function calculateTotal(cart) {
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }

  return total;
}


function getExpensiveItems(cart, minPrice) {
  return cart.filter(function(item) {
    return item.price > minPrice;
  });
}


function listItems(cart) {
  return cart.map(function(item) {
    return `${item.name} - $${item.price} x ${item.quantity} = $${item.price * item.quantity}`;
  });
}


console.log("Total Cart Price:");
console.log(calculateTotal(cart));



console.log("Expensive Items (Price > $20):");
console.log(getExpensiveItems(cart, 20));



console.log("Items List:");
console.log(listItems(cart));