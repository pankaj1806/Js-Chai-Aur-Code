class User{
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`)
    }

    static createId(){      //static keyword isko access krne se rok deta h
        return `123`
    }

}

const tansh = new User("tansh")
// console.log(tansh.createId())      //Gives error cause funtion is static


class Teacher extends User{
    constructor(username,email){
        super(username)
        this.email = email
    }
}

const pankaj = new Teacher('pankaj','pankaj@google.com')
console.log(pankaj.createId())      //not allowed to child also