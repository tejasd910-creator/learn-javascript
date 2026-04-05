class User {
    constructor(username) {
        this.username = username
    }

    logMe() {
        console.log(`Username: ${this.username}`);
    }

    static createId() {
        return "123"
    }
}

const hitesh = new User('Hitesh')
// console.log(hitesh.createId());

class Teacher extends User {
    constructor(email, username) {
        super(username)
        this.email
    }
}

const iphone = new Teacher("iphone", "i@phone.com")
console.log(iphone.logMe());
console.log(iphone.createId());  // not access

