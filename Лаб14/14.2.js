let arr = [2, 3, 4, 5];

let productFor = 1;
for (let i = 0; i < arr.length; i++) {
  productFor *= arr[i];
}
console.log("Добуток через for:", productFor);

let productWhile = 1;
let i = 0;
while (i < arr.length) {
  productWhile *= arr[i];
  i++;
}
console.log("Добуток через while:", productWhile);