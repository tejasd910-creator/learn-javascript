class User {
    constructor(username) {
        this.username = username;
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}

class Teacher extends User {
    constructor(username, email, password) {
        super(username);
        this.email = email;
        this.password = password
    }

    addCourse(){
        console.log(`A new course is added by ${this.username}`);
    }
}

const chai = new Teacher("chai", "chai@gmail.com", "1223")
chai.logMe()

const masalaChai = new User("masalachai")
//masalaChai.addCourse()          // can't access by masalaChai since teacher extends usr not user extend teacher
masalaChai.logMe()

// console.log(chai instanceof User);      // true
// console.log(chai instanceof Teacher);   // true
// console.log(chai == masalaChai);        // false
// console.log(chai == User);              // false
// console.log(chai == Teacher);           // false
