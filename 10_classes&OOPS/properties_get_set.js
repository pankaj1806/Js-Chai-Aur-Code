//old methods to define getters and setters

function Users(email,pass){
    this._email = email
    this.pass = pass 

    Object.defineProperty(this,'email',{
        get: function(){
            return this._email.toUpperCase()
        },

        set : function(value){
            this._email = value
        }
    })

}
const user = new Users('pankaj@gmail.com','abc')
console.log(user.email)