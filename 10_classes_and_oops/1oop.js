const user = {
    username: "hitesh",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function() {
        console.log("Got user details from databse");
        console.log(`Username: ${this.username}`);
        console.log(this);            // here current context for this is user
    }
}



// console.log(user.username);
// // user.getUserDetails();
// console.log(user.getUserDetails());
// console.log(this);         // here there is no current context for this un global context so empty array


// new is a constructor function

function User(username, loginCount, isLoggedIn){
    this.username = username,                    // here this.username is a variavle to define current user status
    this.loginCount = loginCount,
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Greetings ${this.username}`);
        
    }
    return this       // executed by default not necessary to write but good practice
}

const userOne = new User("hitesh", 12, true)         // new keyword prevent overwriting of data
const userTwo = new User("chaiAurCode", 11, false)   // here if new is not written then UserTwo data is overwritten on UserOne
console.log(userOne);
console.log(userOne.constructor());        // reflects itsself
console.log(userTwo);


// function of new keyword :-
//S-1 It create a new Object
//S-2 Constructor function is called because of new keyword
//S-3 all the arguments are injected in the function with the hek of this keyword
//S-4 function is ready
 