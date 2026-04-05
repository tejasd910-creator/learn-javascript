const user = {
    username: "hitesh",
    price: 999,

    welcomemessage: function () {
        console.log(`${this.username}, welcome to website`);
        console.log(this);                     // here this refer to the object in which it is declared
    }
}

// user.welcomemessage()
// user.username = "sam"
// user.welcomemessage()

console.log(this);               // here output is {}(i.e. empty object asthere is no globally declared object present)

// in browser console windpw console.log(this) give windows as global object which is actually a global object in that case

// function chai(){
//     let username = " histesh"
//     console.log(this.username);               // not defined
// }

// chai()

// const chai = function chai() {
//     let username = " histesh"
//     console.log(this.username);               // still not defined
// }

const chai = () => {                           // declaretion an arrow function
    let username = " histesh"
    console.log(this.username);               // still not defined ( this behave same in all casesl)
}
// chai()

//() => {}      // this is the syntax of arrow function

// const addTwo = (num1, num2) => {               // basic method
//     return num1 +num2                          // if cuvey braces ae used then return statement must
// }

// const addTwo = (num1, num2) => num1 +num2                 // no neeed to write return 
                                                             // this synatx used in react more
// const addTwo = (num1, num2) => ( num1 +num2 )  // better approach for single line function

const addTwo = (num1, num2) => ({username: "hitesh"}) // for object declarecation parentheses is must

console.log(addTwo(3, 4));


// const myArray = [2,5,6,7,8,9]

// myArray.forEach()                          // discussed later