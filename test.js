const assert = require('assert')
const {add } = require('./app')
//Test 1 : check karte hai ? 2+3=5 hai ya nahi?/
assert.strictEqual(add(2,3),5,'2+3 should be 5');
console.log('All tests passed successfully');