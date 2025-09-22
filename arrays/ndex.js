


const names = ["jack", "kevin", "baraka"]

//add names 
// we we push(), splice(), unshift()
names.push("shaddy")
console.log(names)
//add names using splice

names.splice(1, 0,"layla", "jacob")
console.log(names)


//deleting names 
//we use pop(), shift(), splice

names.splice(1, 2)
console.log(names)
names.pop()
console.log(names)
 names.shift()
 console.log(names)