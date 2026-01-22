/* =========================================================
   var, let, const – Scope, Hoisting, TDZ (Interview Notes)
   ========================================================= */

/* -------------------------
   var keyword behavior
   ------------------------- */

// Variables declared with `var` are added to the global object (window in browsers)
// `var` is function-scoped, not block-scoped
// Redeclaration using `var` is allowed and does NOT throw an error

var a = 12;
var a = 13; // Valid redeclaration

console.log(a); // Output: 13


/* -------------------------
   let keyword behavior
   ------------------------- */

// `let` is block-scoped
// Redeclaration in the same scope is NOT allowed

let b = 14;
// let b = 15; // ❌ Error: Identifier 'b' has already been declared


/* -------------------------
   const keyword behavior
   ------------------------- */

// `const` is block-scoped
// Reassignment and redeclaration are NOT allowed

const c = 16;
// c = 17; // ❌ Error: Assignment to constant variable


/* -------------------------
   Function scope with var
   ------------------------- */

function test() {
  if (true) {
    // `var` inside a block is still accessible throughout the function
    var a = 20;
  }

  // Accessible here because `var` is function-scoped
  console.log(a); // Output: 20
}


/* =========================================================
   Scope Types in JavaScript
   ========================================================= */

/* -------------------------
   Global Scope
   ------------------------- */

// Variables declared in global scope are accessible everywhere

var globalVar = "I am a global variable";


/* -------------------------
   Function Scope
   ------------------------- */

// Variables declared with `var` inside a function
// are accessible only within that function

function demo() {
  var x = 10;
  console.log(x); // Accessible here
}

// console.log(x); // ❌ Error: x is not defined


/* -------------------------
   Block Scope
   ------------------------- */

// Block means code written inside `{}`
// `let` and `const` are block-scoped
// `var` ignores block scope

if (true) {
  let y = 20;
  const z = 30;

  console.log(y); // 20
  console.log(z); // 30
}

// console.log(y); // ❌ Error
// console.log(z); // ❌ Error


/* =========================================================
   Reassignment vs Redeclaration
   ========================================================= */

// Reassignment → changing the value
// Redeclaration → declaring the variable again

var m = 5;
m = 10; // Reassignment (Valid)
var m = 15; // Redeclaration (Valid with var)

let n = 15;
n = 20; // Reassignment (Valid)
// let n = 25; // ❌ Redeclaration not allowed

const o = 25;
// o = 30; // ❌ Reassignment not allowed
// const o = 35; // ❌ Redeclaration not allowed


/* -------------------------
   Declaration lifecycle
   ------------------------- */

var p;       // Declaration
p = 40;      // Initialization
p = 45;      // Reassignment
var p = 50;  // Redeclaration


/* =========================================================
   Temporal Dead Zone (TDZ)
   ========================================================= */

// TDZ is the time between entering the scope and variable declaration
// During TDZ, accessing the variable throws a ReferenceError
// TDZ applies ONLY to let and const

// console.log(value); // ❌ ReferenceError (TDZ)
let value = 10;


/* =========================================================
   Hoisting Explained
   ========================================================= */

// Hoisting means:
// Variable declarations are moved to the top of their scope
// Initialization remains in place

/* -------------------------
   Hoisting with var
   ------------------------- */

console.log(num); // Output: undefined
var num = 5;

// Internally JavaScript treats it like this:
// var num = undefined;
// num = 5;


/* -------------------------
   let and const hoisting
   ------------------------- */

// let and const are hoisted BUT placed in TDZ
// Access before declaration causes ReferenceError

// console.log(score); // ❌ ReferenceError
let score = 100;


/* =========================================================
   Practice Questions (Interview Level)
   ========================================================= */

// 1️⃣
console.log(x);
var x = 7;
// Output: undefined


// 2️⃣
// console.log(y);
let y = 9;
// Output: ReferenceError


// 3️⃣
{
  // console.log(a);
  let a = 5;
}
// Output: ReferenceError


// 4️⃣
function foo() {
  console.log(b);
  var b = 10;
}
foo();
// Output: undefined


// 5️⃣
var z = 3;

{
  var z = 4; // Same variable due to function/global scope
}

console.log(z);
// Output: 4


/* =========================================================
   const with Objects
   ========================================================= */

// `const` prevents reassignment
// BUT object properties can still be modified

const obj = {
  name: "Alice",
  age: 25
};

obj.age = 26; // ✅ Allowed
// obj = {}; // ❌ Not allowed


/* -------------------------
   Prevent object mutation
   ------------------------- */

// Object.freeze() prevents modification of properties

Object.freeze(obj);
// obj.age = 30; // ❌ Not allowed
