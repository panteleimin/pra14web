function findUnique(arr) {
  let set = new Set(arr);
  return set.size === arr.length;
}

console.log(findUnique([1, 2, 3, 5, 3]));  
console.log(findUnique([1, 2, 3, 5, 11])); 