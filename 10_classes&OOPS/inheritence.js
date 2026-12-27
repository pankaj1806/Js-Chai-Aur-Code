class User{
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`)
    }
}

class Teacher extends User{
    constructor(username,email,pass){
        super(username)     //refers to the super class(to extend)
        this.email = email
        this.pass = pass
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`)
    }

}

const tansh = new Teacher('tansh','tansh@google.com',123)
tansh.addCourse()

const pankaj = new User('pankaj')
tansh.logMe()    //inherits from parent class
pankaj.logMe()

console.log(tansh === pankaj)      //false

console.log(tansh instanceof User)
console.log(tansh instanceof Teacher)

console.log(pankaj instanceof User)
console.log(pankaj instanceof Teacher)