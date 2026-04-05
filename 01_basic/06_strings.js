const name = "hitesh"
const repoCount = 50

//console.log(name + repoCount + value);

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`); //write code using this method

const gameName = new String('hitesh-hc')

console.log(gameName[0]);
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));

const newString = gameName.substring(0,4)     // if entered -ve value give full string
console.log(newString);                       // won't print last index element 

const anotherString = gameName.slice(-8,4)
console.log(anotherString);

const newStr = "  hitesh"
console.log(newStr);
console.log(newStr.trim());

const url = "https://hitesh.com/hitest%20chaudhary"

console.log(url.replace('%20','-'));

console.log(url.includes('sundar'));

console.log(gameName.split('-'));

