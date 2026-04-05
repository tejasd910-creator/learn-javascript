//class base dgetter and setter
//getter and setter always comes together
class User {
    constructor(email, password) {
        this.email = email;
        this.password = password
    }

    get email(){                   // always return 
        return this._email.toUpperCase()
    }

    set email(value){              // never return
        return this._email = value
    }

    // get password(){
    //     return this._password.toUpperCase()       // always use underscore to avoid race between get/set and constructor that kon kaam karega
    // }

    get password(){
        return `${this._password}hitesh`       // this is how you can add values such tha no one can see
    }

    set password(value){
        this._password = value                    // same as above reason
    }
}
const hitesh = new User("h@hitesh.com", "123")
console.log(hitesh.password);
console.log(hitesh.email);


