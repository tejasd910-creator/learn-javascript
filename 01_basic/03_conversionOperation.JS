let score = "33"

console.log(typeof score);
console.log(typeof (score));

let valueInNumber = Number(score)
console.log(typeof valueInNumber);

//CONVERSION TO NUMBER
//"33" => 33(number)
//"33abc" => NaN(Not A Number but still tye is a number)
//true => 1 , false => 0

let isLoggedIn = "h";

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(typeof booleanIsLoggedIn);
console.log(booleanIsLoggedIn);

// CONVERSION TO BPPLEAN
// 1 =>true , 0 => false
// "" => false
// "Hitesh" => true

let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber);

//**************  OPERATION **************************

let value = 33
let negValue = -value
console.log(negValue)

// console.log(2+2);
// console.log(2-2);
// console.log(2/2);
// console.log(2*2);
// console.log(2**2);
// console.log(2%2);


let str1 = "Hello"
let str2 = " Tejas"
let str3 = str1 + str2
console.log(str3);

console.log("1" + 2);             //conerted into string
console.log(1 + "2");             //converting into string
console.log("1" + 2 + 2);         //if strig first all converted into string
console.log(1 + 2 + "3");         //if string comes last all converted into number

console.log(2 + 3 * 5 % 3);

console.log(+true);
//console.log(true+); // not possible give an error
console.log(+"");

let num1, num2, num3

num1 = num2 = num3 = 2+2

// ALL ABOVE METHOD ARE NOT A GOOD PRACTICE 

let gameCounter = 100
++gameCounter

console.log(gameCounter);


//link to study:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Increment



