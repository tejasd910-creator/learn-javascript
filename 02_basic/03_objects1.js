// singleton     //have on;y one instances(created through constructed method) define by object.name

// objetc literal 
const mySym = Symbol("mykey")

const JsUser = {
    name: "Hitesh",
    "full name": "HiteshChaudhary",
    [mySym]: "Mykey",                // this is the way to store symbl in a object
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

console.log(JsUser.email);               // general approach (seen everywhere)
console.log(JsUser["email"]);            // proper approach
console.log(JsUser["full name"]);        // can only be accessed by proper approach
console.log(JsUser[mySym]);

JsUser.email = "hitesh@chatgpt.com"      // used to changed value of object element 
//Object.freeze(JsUser)
JsUser.email = "hitesh@microsoft.com"    // value will not changed as it is already freezed
//console.log(JsUser);


// adding function

JsUser.greeting = function(){              // wprk only after defreezing value
     console.log("Hello JS user");
}
JsUser.greetingTwo = function(){              // wprk only after defreezing value
     console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());

