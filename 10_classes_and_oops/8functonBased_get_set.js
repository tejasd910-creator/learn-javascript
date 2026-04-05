//function based getter and setter
function User(email, password) {
    this._email = email
    this._password = password

    Object.defineProperty(this, 'email', {
        get: function () {
            return this._email.toUpperCase()
        },
        set: function (value) {
            this.email = value
        }
    })
}

const chai =  new User("chia@chai.com", "chia")
console.log(chai.email);
