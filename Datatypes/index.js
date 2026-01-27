// Data types

// premitive types =>  aise sari value jise copy karne pe real copy value mil jayega ->  number, string, boolean, null, undefined, symbol

// reference types => aise sari value jise copy karne pe real copy value nahi milta balki uska reference milta hai -> array, object, function

// string => text data ko represent karne ke liye use hota hai

// 1. single quotes
let name1 = 'John Doe'; 

// 2. double quotes
let name2 = "Jane Doe";

// 3. backticks (template literals)
let name3 = `Alice Doe`;

// number => numeric data ko represent karne ke liye use hota hai
let age = 25;
let price = 19.99;

// boolean => true ya false value ko represent karne ke liye use hota hai
let isStudent = true;
let isEmployed = false;

// null => intentional absence [ jaan bujh ke value na dena ] of any object value ko represent karne ke liye use hota hai
let emptyValue = null;

// undefined => variable jo declare to hua hai lekin usme koi value assign nahi hui [ it means by default jo value milti hai ] hai usko represent karne ke liye use hota hai
let notAssigned;

// symbol => unique identifier ko represent karne ke liye use hota hai
let sym1 = Symbol('id');
let sym2 = Symbol('id'); // sym1 aur sym2 alag alag honge

// bigint => large integers ko represent karne ke liye use hota hai
let bigIntValue = 9007199254741991n;


// array => ordered collection of items ko represent karne ke liye use hota hai
let fruits = ['apple', 'banana', 'cherry'];
let numbers = [1, 2, 3, 4, 5];

// object => key-value pairs ko represent karne ke liye use hota hai
let person = {
    name: 'John Doe',
    age: 30,
    isEmployed: true
};

// function => reusable block of code ko represent karne ke liye use hota hai
function greet(name) {
    return `Hello, ${name}!`;
}
let message = greet('Alice');
console.log(message); // Output: Hello, Alice!



// dynamic typing => js me static typing nhi hai and yaha pe hai dynamic typing jiska mtlb hai JavaScript mein variable ki type runtime pe change ho sakti hai 
let data = 'Hello'; // data is a string
console.log(typeof data); // Output: string
data = 42; // now data is a number
console.log(typeof data); // Output: number

// type coercion => js me automatic type conversion hota hai jise type coercion kehte hai
let result1 = '5' + 10; // string concatenation
console.log(result1); // Output: 510
let result2 = '5' - 2; // numeric subtraction
console.log(result2); // Output: 3 


// typeof quirks => kuch aise cases jaha pe typeof operator expected result nhi deta hai 
console.log(typeof null); // Output: object (ye ek bug hai jo abhi tak fix nhi hua)
console.log(typeof NaN); // Output: number (NaN ka matlab Not-a-Number hai lekin iska type number hi hota hai)
console.log(typeof []); // Output: object (array bhi object hi hota hai)
console.log(typeof function () { }); // Output: function (function ka apna type hota hai)
console.log(typeof undefined); // Output: undefined
console.log(typeof 'Hello'); // Output: string
console.log(typeof 123); // Output: number

// truthy and falsy values => js me kuch values aisi hoti hai jo condition me true ya false ke roop me evaluate hoti hai
// falsy values: false, 0, '', null, undefined, NaN
// truthy values: jo bhi value falsy values me nhi hai wo truthy hoti hai 
if (0) {
    console.log('This will not be printed'); // 0 is falsy
}
if ('Hello') {
    console.log('This will be printed'); // non-empty string is truthy
}
// practice examples of datatypes in JavaScript

let x = true + false;
console.log(x); // Output: 1 (true is 1 and false is 0)

let y = '5' * '4';
console.log(y); // Output: 20 (string values are coerced to numbers)


let z = null + 10;
console.log(z); // Output: 10 (null is coerced to 0)

