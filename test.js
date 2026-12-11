const assert = require('assert')
const {add , multiply } = require('./app')
//Test 1 : check karte hai ? 2+3=5 hai ya nahi?/
assert.strictEqual(add(2,3),5,'2+3 should be 5');
assert.strictEqual(multiply(3,2),6,"3*2 is 6");
console.log('All tests passed successfully');