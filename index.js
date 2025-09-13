require('dotenv').config

const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/rupam', (req, res) => {
  res.send('Hello Rupam!')
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
