// array

const myArr = [0, 1, 2, 3, 4, 5]                   //can contain all datatypes(string,double,int,array,object) in a same array
const myHeros = ["IronMan", "Captain", "Spiderman"]

const myArr2 = new Array(1, 2, 3, 4)
console.log(myArr2[0]);

// Array Method

//myArr.push(6)
//myArr.pop()

//myArr.unshift(9)                     //add element at the front (not suitable for long array size as take a lot of time)
//myArr.shift()                        //remove array  element from the front
//myArr.shift()

// console.log(myArr.includes(9));                   //boolean output
// console.log(myArr.indexOf(9));                    // give index of element if present otherwise return -1
// console.log(myArr.indexOf(3));

// const newArr = myArr.join()                // it will bind the array as well as convert array into string type

// console.log(myArr);
// console.log(newArr);

// console.log(typeof(newArr));


//slice, splice

console.log("A", myArr);                  // print complete array

const myn1 = myArr.slice(1, 3);           //slice array from index 1 to 2

console.log(myn1);                        //print sliced array
console.log("B", myArr);                  // print complete array

const myn2 = myArr.splice(1, 3);         //splice array from index 1 to 3 
console.log("C", myArr);                 // original array is changed by deleting the spliced array 
console.log(myn2);                       // spliced array is printed from index 1 to 3 



