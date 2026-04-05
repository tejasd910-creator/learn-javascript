const score = 400
console.log(score);

const balance = new Number(100) 
console.log(balance);

console.log(balance.toString().length);   // you can convert nuumber tostring and can even use strings methods
console.log(balance.toFixed(2));

const otherNumber = 123.8966
console.log(otherNumber.toPrecision(4));

const hundreds = 1000000
console.log(hundreds.toLocaleString('EN-IN'));


//+++++++++++++++++++++ Maths ++++++++++++++++++++

console.log(Math);
console.log(Math.abs(-3));
console.log(Math.round(4.6));
console.log(Math.ceil(4.6));
console.log(Math.floor(4.6));
console.log(Math.min(4, 3, 6, 8));
console.log(Math.max(4, 3, 6, 8));

console.log(Math.random());        // random no. between 0 to 1
console.log(Math.random() * 10 + 1);
console.log(Math.floor(Math.random() * 10 + 1));

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1) + min));     //This code will give you a random no. between the range of min-max and lowest value is min


