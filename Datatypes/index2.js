/****************************************************
 *              JAVASCRIPT DATA TYPES
 *        Clean Notes + Examples (One Page)
 ****************************************************/


// ===============================
// 1. DATA TYPE CATEGORIES
// ===============================

// Primitive Types (real copy is created)
 // number, string, boolean, null, undefined, symbol, bigint

// Reference Types (copy gives reference, not real value)
 // array, object, function



// ===============================
// 2. STRING
// ===============================
let name1 = 'John Doe';     // single quotes
let name2 = "Jane Doe";    // double quotes
let name3 = `Alice Doe`;   // template literal (backticks)



// ===============================
// 3. NUMBER
// ===============================
let age = 25;
let price = 19.99;



// ===============================
// 4. BOOLEAN
// ===============================
let isStudent = true;
let isEmployed = false;



// ===============================
// 5. NULL (intentional empty value)
// ===============================
let emptyValue = null;



// ===============================
// 6. UNDEFINED (no value assigned)
// ===============================
let notAssigned;



// ===============================
// 7. SYMBOL (always unique)
// ===============================
let sym1 = Symbol('id');
let sym2 = Symbol('id');
console.log(sym1 === sym2); // false



// ===============================
// 8. BIGINT (very large numbers)
// ===============================
let bigIntValue = 9007199254741991n;



// ===============================
// 9. ARRAY (ordered list)
// ===============================
let fruits = ['apple', 'banana', 'cherry'];
let numbers = [1, 2, 3, 4, 5];



// ===============================
// 10. OBJECT (key-value pairs)
// ===============================
let person = {
  name: 'John Doe',
  age: 30,
  isEmployed: true
};



// ===============================
// 11. FUNCTION
// ===============================
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet('Alice'));



// ===============================
// 12. DYNAMIC TYPING
// ===============================
let data = 'Hello';
console.log(typeof data); // string

data = 42;
console.log(typeof data); // number



// ===============================
// 13. TYPE COERCION
// ===============================
let result1 = '5' + 10;   // string concatenation
console.log(result1);    // "510"

let result2 = '5' - 2;   // numeric operation
console.log(result2);    // 3



// ===============================
// 14. typeof QUIRKS
// ===============================
console.log(typeof null);          // object (JS bug)
console.log(typeof NaN);           // number
console.log(typeof []);            // object
console.log(typeof function(){});  // function
console.log(typeof undefined);     // undefined
console.log(typeof 'Hello');       // string
console.log(typeof 123);           // number



// ===============================
// 15. TRUTHY & FALSY
// ===============================

// Falsy values: false, 0, '', null, undefined, NaN
// Truthy: everything else

if (0) console.log("Won't run");       // falsy
if ('Hello') console.log("Will run");  // truthy



// ===============================
// 16. PRACTICE EXAMPLES
// ===============================
let x = true + false;
console.log(x); // 1

let y = '5' * '4';
console.log(y); // 20

let z = null + 10;
console.log(z); // 10
