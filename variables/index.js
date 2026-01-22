// var value window me add hota hai
// function scoped hota hai
// app ise phir se use kar sakte hai a error nahi dega

var a = 12;
var a = 13; // ye valid hai

// let block scoped hota hai
// app ise phir se use nahi kar sakte hai a error dega

let b = 14;
// let b = 15; // error dega kyuki let block scoped hota hai

const c = 16;
// c = 17; // error dega kyuki const ka value change nahi kar sakte

console.log(a); // 13

function test() {
  if (true) {
    var a = 20; // yaha pe if ke andar var use kiya hai to ye function scoped hoga so is var ko hum pure function ke andar kahi bhi access kar sakte hai jo ki bahut galt
  }
}

// also var hoisting hota hai
// iska matlab ye hai ki aap var ko use kar sakte ho uske declaration se pehle bhi
// lekin iska value undefined hoga jab tak ki usko koi value assign nahi karte
// also var ko function ke andar declare karne pe wo pure function ke andar accessible hota hai
// aur ise hum redeclare bhi kar sakte hai bina kisi error ke

// All About Scope

// Global Scope
// aise variable ko pure code me kahi bhi access kar sakte hai
var globalVar = "I am a global variable";

// Function Scope
// jo variable function ke andar declare hota hai wo sirf usi function ke andar accessible hota hai
function demo() {
  var x = 10;
}

// Block Scope
// block ka matlab hai ki {} ke andar jo bhi code likha hai wo block ke andar aata hai so agar hum block ke andar let ya const use karte hai to wo sirf usi block ke andar accessible hota hai but var block scoped nahi hota agar hum block ke andar var use karte hai to wo function scoped hota hai aur wo pure function ke andar kahi bhi accessible hota hai
if (true) {
  let y = 20;
  const z = 30;
}

// reassignment and Redeclaration

// Reassignment ka matlab hai ki variable ke value ko change karna
// Redeclaration ka matlab hai ki variable ko phir se declare karna

var m = 5;
m = 10; // valid hai

var m = 15; // ye valid hai ki var ko redeclare kar sakte hai

let n = 15;
n = 20; // valid hai
// let n = 25; // error dega kyuki let ko redeclare nahi kar sakte

const o = 25;
// o = 30; // error dega kyuki const ko reassign nahi kar sakte
// const o = 35; // error dega kyuki const ko redeclare nahi kar sakte

var p; // declaration
var p = 40; // initialization
p = 45; // reassignment
var p = 50; // redeclaration

// this is all about redeclaration and reassignment in short

// Temporal Dead Zone (TDZ) -> utana area jitne me js ko pata hai ki variables exist karte hai but unko access nahi kar sakte
// TDZ ka matlab hai ki jab tak variable ko declare nahi karte tab tak us variable ko access nahi kar sakte
// ye sirf let aur const ke case me hota hai
// var ke case me ye nahi hota kyuki var hoisting hota hai

// console.log(a); // error dega kyuki a ko declare karne se pehle access kar rahe hai
// it means hum value ko pehele access kar rahe hai jabki wo declare nahi hua hai
let a = 10;

// hoising => jab hum kisi variables ko js me banate hai to uska declaration part uper chala jata hai and initialization neeche rehta hai

// example:
// it just happend with var

console.log(num); // undefined
var num = 5;

//  so here i am aceesing num  before declaration so it will give me undefined , but it will not give me error because of hoisting
// but with let and const it will give error , because let and const don't support hoisting

// so in my code the code is devided into 2 part like:

var num = undefined; // which is declaration part jo ki line number 1 pe chale jayegi jab code run hoga ya hum a ko print karane ka try karenge before initialization
var num = 5; // and this is initialization part

// similarly for let and const

// console.log(value); // error dega kyuki value ko declare karne se pehle access kar rahe hai [ basically it is in TDZ ]
let value = 10;

// so : for var , let and const

// var => hoisting = > declaration uper chala jata hai , initialization neeche rehta hai = > value undefined hota hai jab tak ki usko koi value assign nahi karte

// let and const => hoisting nahi hota , dono me TDZ hota hai => jab tak variable ko declare nahi karte tab tak usko access nahi kar sakte

// practice questions

// 1. What will be the output of the following code?
console.log(x);
var x = 7;
// Answer: undefined

// 2. What will be the output of the following code?
console.log(y);
let y = 9;
// Answer: ReferenceError: Cannot access 'y' before initialization

// 3. What will be the output of the following code?
{
  console.log(a);
  let a = 5;
}
// Answer: ReferenceError: Cannot access 'a' before initialization

// 4. What will be the output of the following code?
function foo() {
  console.log(b);
  var b = 10;
}
foo();
// Answer: undefined

// 5. What will be the output of the following code?
var z = 3;

{
  var z = 4;
}
console.log(z);
// Answer: 4  // kyuki var function scoped hota hai to isliye block ke andar jo var z declare hua wo same variable hai jo global scope me declare hua tha , to uska value change ho gaya 4 se

// note: in const hum equal to use kar ke new value nahi assign kar sakte but hum const ke andar object ya array rakh ke uske andar ke values ko change kar sakte hai
const obj = { name: "Alice", age: 25 };
// obj = { name: "Bob", age: 30 }; // error dega kyuki hum const ko reassign kar rahe hai

// note : Object.freeze() method ka use karke hum object ko freeze kar sakte hai jisse uske andar ke values bhi change nahi kar sakte
