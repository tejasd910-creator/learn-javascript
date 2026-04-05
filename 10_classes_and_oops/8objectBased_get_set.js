//Object based get and set
const User = {
    _email: 'h@hc.com',           // _: convert propety to private
    _password: "abc",

    get email(){                  // get property from the location doesn't matter that property is private or not
        return this._email.toUpperCase()
    },

    set email(value){
        this._email = value
    }
}

const tea = Object.create(User)
console.log(tea.email);
