

const play = "play"

const result = play.split(" ").sort(() => Math.random() - 0.5).join("")
console.log(result)