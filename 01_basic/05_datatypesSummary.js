//Primitive

//7 types : String, Number, null, Boolean, undefined, Symbol(for uniqueness), BigInt

//JavaScript is a dynamically typed language. This means that variables in JavaScript do not have a fixed type declared at compile-time. Instead, the type of a variable is determined at runtime based on the value it currently holds.
const score = 100
const scoreValue = 100.3

const isLogged = false
const outsideTemp = null
let EmailAdd;

const Id = Symbol("123")
const secondId = Symbol("123")

console.log(Id === secondId); // eventhough the value is same but Symbol give them uniqueness

const bigNumber = 1234567890n // n represent it is a bigint number

//Reference (Non-Primitive)

//Array, Objects, Functions

const heros = ["IronMan" , "Deadpool" , "Dr.Doom"]
let myObj = {
    name : "Tejas",
    age : 20,
}

const myfunction = function() {
    console.log("Hello World");
}

//Use typeof method to find datatype of an input

/*
Return type of variables in JavaScript
1) Primitive Datatypes
       Number => number
       String  => string
       Boolean  => boolean
       null  => object
       undefined  =>  undefined
       Symbol  =>  symbol
       BigInt  =>  bigint

2) Non-primitive Datatypes
       Arrays  =>  object
       Function  =>  function
       Object  =>  object
*/

//+++++++++++++Stack and Heap Memory Allocation+++++++++++++++++++++++++

// Stack (Primitive), Heap (Non-Primative)

// Stack-> actual value is not affected and only copy is assigned to a variable

let myYoutubename = "hiteshchaudhary.com"

let anothername = myYoutubename        //cpy is assigned
anothername = "chaiaurcode"            //value is changed and the real v alue is not affected

console.log(myYoutubename);            // hiteshchaudhary.com
console.log(anothername);              // chaiaurcode

// Heap -> change in value actually affect the real value beacuse the real value is assigned to all the variables

let userOne = {                         //Heap memory is created
    email : "user@google.com",
    upi : "user@ybl"
}

let userTwo = userOne                   // Same value from heap is assigned

userTwo.email = "hitesh@google.com"     // Heap memory is changed

console.log(userOne.email);             //hitesh@google.com
console.log(userTwo.email);             //hitesh@google.com

