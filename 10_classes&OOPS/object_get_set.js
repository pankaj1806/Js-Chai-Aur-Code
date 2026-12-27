const User = {
    _email : 'tansh@gmail.com',
    _pass : "abc",

    get email(){
        return this._email.toUpperCase()
    },

    set email(value){
        this._email = value
    }

}

const person = Object.create(User)
console.log(person.email);