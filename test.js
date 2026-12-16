const assert = require('assert');
const { add, multiply, subtract } = require('./app');

assert.strictEqual(add(2, 3), 5);
assert.strictEqual(multiply(3, 2), 6);
assert.strictEqual(subtract(10, 4), 6);

console.log('All tests passed successfully');