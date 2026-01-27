/* =========================================================
   JAVASCRIPT OPERATORS – COMPLETE ONE PAGE REFERENCE
   Author: Thevishingh
   Description: Demonstration of all major JS operators
========================================================= */

/* -----------------------------
   1. ARITHMETIC OPERATORS
--------------------------------
+   Addition
-   Subtraction
*   Multiplication
/   Division
%   Modulus (remainder)
**  Exponentiation
-------------------------------- */

let a = 10;
let b = 5;

console.log("=== Arithmetic Operators ===");
console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b =", a % b);
console.log("a ** b =", a ** b);


/* -----------------------------
   2. ASSIGNMENT OPERATORS
--------------------------------
=    Assign
+=   Add and assign
-=   Subtract and assign
*=   Multiply and assign
/=   Divide and assign
%=   Modulus and assign
**=  Power and assign
-------------------------------- */

let c = 20;

console.log("\n=== Assignment Operators ===");
c += 5;   // 25
c -= 3;   // 22
c *= 2;   // 44
c /= 4;   // 11
c %= 5;   // 1
c **= 3;  // 1^3 = 1

console.log("Final value of c =", c);


/* -----------------------------
   3. COMPARISON OPERATORS
--------------------------------
==   Equal value
===  Equal value & type
!=   Not equal
!==  Not equal value or type
>    Greater than
<    Less than
>=   Greater than or equal
<=   Less than or equal
-------------------------------- */

console.log("\n=== Comparison Operators ===");
console.log("a == b:", a == b);
console.log("a === b:", a === b);
console.log("a != b:", a != b);
console.log("a !== b:", a !== b);
console.log("a > b:", a > b);
console.log("a < b:", a < b);
console.log("a >= b:", a >= b);
console.log("a <= b:", a <= b);


/* -----------------------------
   4. LOGICAL OPERATORS
--------------------------------
&&  AND
||  OR
!   NOT
-------------------------------- */

console.log("\n=== Logical Operators ===");
console.log("a > 5 && b < 10:", a > 5 && b < 10);
console.log("a > 15 || b < 10:", a > 15 || b < 10);
console.log("!(a > b):", !(a > b));


/* -----------------------------
   5. BITWISE OPERATORS
--------------------------------
&   AND
|   OR
^   XOR
~   NOT
<<  Left shift
>>  Right shift
-------------------------------- */

console.log("\n=== Bitwise Operators ===");
console.log("a & b =", a & b);
console.log("a | b =", a | b);
console.log("a ^ b =", a ^ b);
console.log("~a =", ~a);
console.log("a << 1 =", a << 1);
console.log("a >> 1 =", a >> 1);


/* -----------------------------
   6. STRING OPERATORS
-------------------------------- */

let str1 = "Hello ";
let str2 = "World";

console.log("\n=== String Operators ===");
console.log("Concatenation:", str1 + str2);

str1 += str2;
console.log("After += :", str1);


/* -----------------------------
   7. CONDITIONAL (TERNARY) OPERATOR
--------------------------------
condition ? trueValue : falseValue
-------------------------------- */

let age = 18;

console.log("\n=== Ternary Operator ===");
let canVote = age >= 18 ? "Yes" : "No";
console.log("Can Vote:", canVote);


/* -----------------------------
   8. COMMA OPERATOR
--------------------------------
Evaluates multiple expressions,
returns the last one
-------------------------------- */

console.log("\n=== Comma Operator ===");
let x, y;
x = (y = 5, y + 10);
console.log("x =", x); // 15


/* -----------------------------
   9. UNARY OPERATORS
--------------------------------
+   Convert to number
-   Convert to negative
++  Increment
--  Decrement
typeof  Type of variable
-------------------------------- */

let num = 10;

console.log("\n=== Unary Operators ===");
console.log("+num =", +num);
console.log("-num =", -num);
console.log("++num =", ++num);
console.log("--num =", --num);
console.log("typeof num =", typeof num);


/* -----------------------------
   10. RELATIONAL OPERATORS
--------------------------------
in          Property exists in object
instanceof Check object type
-------------------------------- */

console.log("\n=== Relational Operators ===");

let arr = [];
let obj = {};

console.log("arr instanceof Array:", arr instanceof Array);   // true
console.log("arr instanceof Object:", arr instanceof Object); // true
console.log("obj instanceof Object:", obj instanceof Object); // true
console.log("obj instanceof Array:", obj instanceof Array);   // false

let person = { name: "John", age: 25 };
console.log("'name' in person:", "name" in person); // true
console.log("'salary' in person:", "salary" in person); // false


console.log("\n=== End of Operators Reference ===");
