// let myName = 'hitesh    '

// console.log(myName.trueLength);            // there is no such method as true ltength but i want to create one to et real length of string and not the space


let myHeros = ["thor", "spiderman"]


let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}

// Creating a Method

Object.prototype.hitesh = function(){                      // if we declare a method for an object then eveyone is able to access it
    console.log(`hitesh is present in all objects`);
}

Array.prototype.heyHitesh = function(){                   // here heyHitesh methos is declared for onyly array so only array can access it
    console.log(`Hitesh says hello`);
}

// heroPower.hitesh()
// myHeros.hitesh()
// myHeros.heyHitesh()
// heroPower.heyHitesh()

// inheritance

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)                // Whole object get the property of TeachingSupport and Teacher

let anotherUsername = "ChaiAurCode     "

String.prototype.trueLength = function(){               // Methos trueLength is declared only for string
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength()               // use with the help of a variable
"hitesh".trueLength()                      // or directly
"iceTea".trueLength()