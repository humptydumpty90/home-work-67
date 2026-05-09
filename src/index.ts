import express from 'express'
import { MongoClient, Db } from 'mongodb'
import productRoutes from './api/v1/routes/products'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(express.json())

export const client = new MongoClient(process.env.DB_URI as string)

let db: Db

export const getDB = () => db

const PORT = process.env.PORT || 3000

client
  .connect()
  .then(() => {
    db = client.db('shop')

    console.log('MongoDB connected')

    app.use('/api/v1/products', productRoutes)

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((err) => {
    console.error('DB error:', err)
    process.exit(1)
  })
