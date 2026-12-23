
const express = require('express')
const cors = require('cors')
require('dotenv').config()
const db = require('./db')
const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Welcome to MONZELLE Backend Server!')
})

app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'MONZELLE server is running!'
  })
})
app.get('/api/products', async (req, res) => {
  try {
    const [products] = await db.query('SELECT * FROM products')
    res.json(products)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: 'Error fetching products'
    })
  }
})
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`MONZELLE server running on port ${PORT}`)
})
