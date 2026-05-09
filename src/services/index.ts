import { Collection, ObjectId } from 'mongodb'
import { Product } from '../interfaces/product'
import { generateProducts } from '../utils/generateProducts'
import { getDB } from '../index'
import { CategoryType } from '../interfaces/category'

export class ProductService {
  private collection(): Collection<Product> {
    return getDB().collection<Product>('products')
  }

  async createOne(data: Product) {
    const result = await this.collection().insertOne(data)

    return {
      _id: result.insertedId,
      ...data,
    }
  }

  async createMany(count: number) {
    const products = generateProducts(count)

    const result = await this.collection().insertMany(products)

    return {
      insertedCount: result.insertedCount,
      insertedIds: result.insertedIds,
    }
  }

  async findAll(query: any = {}) {
    const filter: any = {}

    if (query.category) {
      filter.category = query.category
    }

    if (query.minPrice || query.maxPrice) {
      filter.price = {}
      if (query.minPrice) filter.price.$gte = Number(query.minPrice)
      if (query.maxPrice) filter.price.$lte = Number(query.maxPrice)
    }

    return this.collection()
      .find(filter, {
        projection: { name: 1, price: 1, category: 1, stock: 1 },
      })
      .toArray()
  }

  async findById(id: string) {
    return this.collection().findOne({
      _id: new ObjectId(id),
    })
  }

  async updateOne(id: string, data: Partial<Product>) {
    return this.collection().updateOne(
      { _id: new ObjectId(id) },
      { $set: data },
    )
  }

  updateMany(category: CategoryType, data: Partial<Product>) {
    return this.collection().updateMany({ category }, { $set: data })
  }

  async replaceOne(id: string, data: Product) {
    return this.collection().replaceOne({ _id: new ObjectId(id) }, data)
  }

  async deleteOne(id: string) {
    return this.collection().deleteOne({
      _id: new ObjectId(id),
    })
  }

  async deleteMany(category: CategoryType) {
    return this.collection().deleteMany({
      category,
    })
  }

  streamProducts(filter: any = {}) {
    return this.collection().find(filter, {
      projection: {
        name: 1,
        price: 1,
        category: 1,
        stock: 1,
      },
    })
  }

  async getProductsStats() {
    return this.collection()
      .aggregate([
        {
          $group: {
            _id: '$category',
            totalProducts: { $sum: 1 },
            avgPrice: { $avg: '$price' },
            totalStock: { $sum: '$stock' },
            maxPrice: { $max: '$price' },
            minPrice: { $min: '$price' },
          },
        },
        {
          $sort: { totalProducts: -1 },
        },
      ])
      .toArray()
  }
}
