let shoppingList = [
  { product: "Хліб", quantity: 1, bought: false },
  { product: "Молоко", quantity: 2, bought: true },
  { product: "Яблука", quantity: 5, bought: false }
];

function showList() {
  let notBought = shoppingList.filter(item => !item.bought);
  let bought = shoppingList.filter(item => item.bought);
  console.log("Список покупок:");
  console.log([...notBought, ...bought]);
}

function addProduct(name, quantity) {
  let product = shoppingList.find(item => item.product === name);
  if (product) {
    product.quantity += quantity;
  } else {
    shoppingList.push({ product: name, quantity: quantity, bought: false });
  }
}

function buyProduct(name) {
  let product = shoppingList.find(item => item.product === name);
  if (product) {
    product.bought = true;
  }
}

showList();
addProduct("Хліб", 2); 
addProduct("Сир", 1);  
buyProduct("Яблука");  
showList();