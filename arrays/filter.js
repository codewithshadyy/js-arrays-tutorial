

// const me = "kipkoech"

// const vowel = me.split("").filter(m => "aeiou".includes(m)).join("")

// console.log(vowel)

const users =  [
    {
        name:'lucky', age:45
    },
    {
        name:'james',age: 15
    },
    {
        name:"blake", age:21
    }
]




const person = {
    name:"mike", age:30
}

users.push(person)


const age = users.forEach((user)=> {
    if(user.age > 20){
        console.log(user.name)
    }
})


const vowel = users.forEach((user) => {
    if(user.name.includes("m")){
        console.log(user.name)
    }
})