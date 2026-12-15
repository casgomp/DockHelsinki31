const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('<h1>Hello Tits!</h1>')
})

const PORT = 8080

console.log("tits")

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
