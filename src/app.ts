import express from 'express'
import productRoutes from './api/v1/routes/products'

const app = express()
app.use(express.json())

app.use('/api/v1/products', productRoutes)

app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

export default app
