
// returning a list of users
const users = [
    {
        name: "alice", age:45
    },
    {
        name:"baraka", age:25
    },
    {
        name:"koech", age: 20
    }
]



const names = users.map(user => user.name)
console.log(names)



// multiplying numbers with certain number
const numbers = [2,3,4,5]

const multiply = numbers.map(number => number * 10)



// console.log(multiply)

// capitalizing the first word in an array
let words = ["hello", "koech"]
let capitalized = words.map(word => word[0].toUpperCase() + word.slice(1))
console.log(capitalized)