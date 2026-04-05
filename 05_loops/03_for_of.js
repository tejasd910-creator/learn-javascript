// for of 

//["", "", ""]
//[{}, {}, {}]

// const arr = [1, 2, 3, 4, 5]

// for (const num of arr) {
//     console.log(num);
    
// }

// const greetings = "Hello World"
// for (const greets of greetings) {
//     console.log(`Each char of ${greets}`);
    
// }

// Maps

const map = new  Map()
map.set('IN', "India")
map.set('USA', "United State of America")
map.set('Fr', "France")
map.set('IN', "India")

console.log(map);

for (const key of map) {              // this will give a full array as output
    console.log(key);
}

for (const [key, value] of map) {              // proper output method
    console.log(key, ':-', value);
}

const myObject = {
    game1: 'NFS',
    game2: 'spderman'
}
for (const [key, value] of myObject) {         // this method is not posssible for object iteration
    console.log(key, ':-', value);             // we use for in loop
}
