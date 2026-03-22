const merge = require('./index');

console.log("Normal Test 1:", merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));
console.log("Normal Test 2:", merge([1], 1, [], 0));
console.log("Normal Test 3:", merge([0], 0, [1], 1));

console.log("Edge Test 1:", merge([1, 2, 3, 0, 0, 0], 3, [4, 5, 6], 3));
console.log("Edge Test 2:", merge([1, 2, 3, 0, 0, 0], 3, [0, 0, 0], 3));
console.log("Edge Test 3:", merge([1, 2, 3, 4, 5, 6], 6, [], 0));