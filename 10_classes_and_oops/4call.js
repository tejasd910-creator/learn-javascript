function SetUsername(username){
    //complex DB calls
    this.username = username
    console.log("called");
}

function createUser(username, email, password){
    SetUsername.call(this, username);                    // here to save username this need to called inside call function(call() = current execution context ko next function mai pass on kar detahai if nested this hoto global mai se call karta hai)

    this.email = email
    this.password = password

}

const chai = new createUser("chai", "chai@gmail.com", "123")
console.log(chai);

