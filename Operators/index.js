// operotors
// Arithmetic Operators , Assignment Operators , Comparison Operators , Logical Operators , Bitwise Operators , String Operators , Conditional (Ternary) Operator , Comma Operator , Unary Operators , Relational Operators

// Arithmetic Operators
let a = 10;
let b = 5;

console.log("Arithmetic Operators:");
console.log("Addition: " + (a + b));    
console.log("Subtraction: " + (a - b));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (a / b));
console.log("Modulus: " + (a % b));
console.log("Exponentiation: " + (a ** b));

// Assignment Operators
let c = 20;
console.log("\nAssignment Operators:");
c += 5;
console.log("c += 5: " + c);
c -= 3;
console.log("c -= 3: " + c);
c *= 2;
console.log("c *= 2: " + c);
c /= 4;
console.log("c /= 4: " + c);

// Comparison Operators
console.log("\nComparison Operators:");
console.log("a == b: " + (a == b));
console.log("a != b: " + (a != b));
console.log("a > b: " + (a > b));
console.log("a < b: " + (a < b));
console.log("a >= b: " + (a >= b));
console.log("a <= b: " + (a <= b));
console.log("a === b: " + (a === b));
console.log("a !== b: " + (a !== b));

// Logical Operators
console.log("\nLogical Operators:");
console.log("a > 5 && b < 10: " + (a > 5 && b < 10));
console.log("a > 15 || b < 10: " + (a > 15 || b < 10));
console.log("!(a > b): " + !(a > b));   

// Bitwise Operators
console.log("\nBitwise Operators:");
console.log("a & b: " + (a & b));
console.log("a | b: " + (a | b));   
console.log("a ^ b: " + (a ^ b));
console.log("~a: " + (~a));         
console.log("a << 1: " + (a << 1)); 
console.log("a >> 1: " + (a >> 1));

// String Operators
let str1 = "Hello, ";
let str2 = "World!";
console.log("\nString Operators:");
console.log("Concatenation: " + (str1 + str2));
console.log("Concatenation with += : ");
str1 += str2;
console.log(str1);

// Conditional (Ternary) Operator
let age = 18;
console.log("\nConditional (Ternary) Operator:");
let canVote = (age >= 18) ? "Yes" : "No";
console.log("Can vote: " + canVote);    

// Comma Operator
console.log("\nComma Operator:");
let x, y;
x = (y = 5, y + 10);
console.log("Value of x: " + x);

// Unary Operators
console.log("\nUnary Operators:");
let num = 10;
console.log("Unary plus: " + (+num));
console.log("Unary minus: " + (-num));
console.log("Increment: " + (++num));
console.log("Decrement: " + (--num));
console.log("Typeof: " + (typeof num));

// Relational Operators
console.log("\nRelational Operators:");
console.log("a in [10, 20, 30]: " + (a in [10, 20, 30]));
console.log("b instanceof Number: " + (b instanceof Number));
console.log("End of Operators demonstration.");

/* This code demonstrates various types of operators in JavaScript including Arithmetic, Assignment, Comparison, Logical, Bitwise, String, Conditional (Ternary), Comma, Unary, and Relational Operators. Each section includes examples and outputs to illustrate how each operator works. */

// Arithmetic Operators , Assignment Operators , Comparison Operators , Logical Operators ,Conditional (Ternary) Operator , Unary Operators

// + => it performs addition for numbers and concatenation for strings
// - => it performs subtraction
// * => it performs multiplication
// / => it performs division
// % => it returns the remainder
// ** => it performs exponentiation // it raises the base to the exponent power like (2**3 = 2*2*2=8)


// comparison Operators => it compares two values and returns a boolean value (true or false)

// == => equal to  // it checks only value [ 5 == '5' => true ]
// === => equal value and equal type // it checks value and type [ 5 === '5' => false ]
// != => not equal // it checks only value [ 5 != '5' => false ]
// !== => not equal value or not equal type // it checks value and type [ 5 !== '5' => true ]
// > => greater than
// < => less than
// >= => greater than or equal to
// <= => less than or equal to


// Assignment Operators => it assigns a value to a variable

// = => assigns value from right to left
// += => adds and assigns value
// -= => subtracts and assigns value
// *= => multiplies and assigns value
// /= => divides and assigns value
// %= => modulus and assigns value
// **= => exponentiation and assigns value


// Logical Operators => it is used to combine two or more conditions

// && => logical AND // returns true if both conditions are true
// || => logical OR // returns true if at least one condition is true
// ! => logical NOT // reverses the boolean value


// Conditional (Ternary) Operator => it is a shorthand for if-else statement
// syntax => condition ? value if true : value if false

// Unary Operators => it operates on a single operand
// typeof => returns the type of a variable
// + => converts a variable to a number
// - => converts a variable to a negative number
// ++ => increments a variable by 1
// -- => decrements a variable by 1
// ! => negates a boolean value

// instanceof => checks if an object is an instance of a specific class or constructor function  // it returns a boolean value
// in => checks if a property exists in an object  // it returns a boolean value

// for example: let a = []: it return type of a is object because in javascript arrays are objects but we clearly know that a is an array not an object. so to check if a is an array we use instanceof operator like this: a instanceof Array => it will return true

let aa = [];
console.log(aa instanceof Array); // true
console.log(aa instanceof Object); // true

let obj = {};
console.log(obj instanceof Object); // true
console.log(obj instanceof Array); // false


// so typeOf work with primitive data types but for non-primitive data types we use instanceof operator to check the type.