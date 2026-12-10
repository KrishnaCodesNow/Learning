/*let js = "amazing";
console.log(40+30+32);

console.log("jonas");
console.log(23);

let fristName = "Matilda";

console.log(fristName);
console.log(fristName);


let person =  "jonas"

console.log(person);



let a = 12;
let b = "krishna";
let c = true;
let d = "";
let e = null;

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log(typeof d);
console.log(typeof e);

console.log(Number.MAX_SAFE_INTEGER);




 //arihematic operator


 //adition (+)
 let a = 10;
 let b = 5;

 console.log(a+b);
 


 //templates literals 
 let name = "krishna";
 let age = 20;
 console.log( `My name is ${name} and i am ${age} year old`);

let year = "2026"
console.log(typeof year);  //string

let convertedyear = Number(year);

console.log(typeof convertedyear); // number 
console.log(convertedyear);

console.log(`krishna`);




let a = ("id");
console.log(typeof a); 


{
    let a = 10;
    const b = 20;

   
}
console.log(a);
console.log(b);



// Calculator
"use strict";

let num1 = Number(prompt("Enter first number"));
let operator = prompt("Enter operator");
let num2 = Number(prompt("Enter second number"));

let result;

if (operator === "+") {
    result = num1 + num2;
} else if (operator === "-") {
    result = num1 - num2;
} else if (operator === "*") {
    result = num1 * num2;
} else if (operator === "/") {
    result = num1 / num2;
} else {
    result = "Invalid operator";
}

console.log("Result", result);
document.getElementById("result").textContent = "Result: " + result;

console.log("Result:", result);
"use strict" 
let hasDriverLicense = false;
const passTest = true;

if (passTest) 
    hasDriverLicense = true;


if (hasDriverLicense) 
    console.log("I can drive :D");

 */

 function greet(){
    console.log("hello");
 }

 greet();
 greet();
 greet();
 
 //fnction decleation vs expresion


 function calcAge1(birthYear) {
    return 2026 - birthYear
 }

let age = calcAge1(2005);

console.log(age)