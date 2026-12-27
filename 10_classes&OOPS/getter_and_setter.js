class User{
    constructor(email,password){
        this.email = email
        this.password = password
    }

    //Agar getter define krdiya to setter bhi define krna pdega

    get password(){
        return `${this._password}pankaj`
    }

    set password(value){
        this._password = value
    }

    get email(){
        return this._email.toUpperCase()
    }

    set email(value){
        this._email = value
    }

}

const tansh = new User('tansh@gmail.com','abc')
console.log(tansh.password)
console.log(tansh.email)