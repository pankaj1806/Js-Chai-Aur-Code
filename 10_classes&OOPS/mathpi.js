const descriptor = Object.getOwnPropertyDescriptor(Math,"PI")
// console.log(Math.PI)
// console.log(descriptor)

const user = {
    name : 'tansh',
    score : 250,
    isPlaying : true
}

console.log(Object.getOwnPropertyDescriptor(user,"name"))   //user ke andar name ki property dega


//control to change properties
Object.defineProperty(user,"name",{
    writable : false,
    enumerable : false
})

console.log(Object.getOwnPropertyDescriptor(user,"name"))

for (const [key,value] of Object.entries(user)) {
    console.log(key,value)    //not giving name field cause it is not iterable (enuemration false hai)
}

user.name = 'pankaj'
console.log(user.name)     //change bhi nahi hoga writable false hai
