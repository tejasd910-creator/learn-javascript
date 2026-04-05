
// console.log(Math.PI);           // fix hoti hai
// Math.PI = 5                     // not changed
// console.log(Math.PI);

const descripter = Object.getOwnPropertyDescriptor(Math, 'PI')
console.log(descripter);            // writable is false

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailabe: true,

    orderChai: function(){
        console.log('chai nahi bani');
    }
}
console.log(Object.getOwnPropertyDescriptor(chai, 'name'));  // alsohave properties

Object.defineProperties(chai, 'name', {
    writable: false,
    enumerable: false
})
console.log(Object.getOwnPropertyDescriptor(chai, 'name'));  // restriction is applied

for(let[key,value] of chai){              
    if(typeof value !== 'function'){
        console.log(`${key} : ${value}`);
    } 
}


