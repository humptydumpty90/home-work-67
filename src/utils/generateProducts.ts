import { CategoryType } from '../interfaces/category'
import { Product } from '../interfaces/product'

export const generateProducts = (count: number): Product[] => {
  const categories = [
    CategoryType.Electronics,
    CategoryType.Food,
    CategoryType.Clothes,
    CategoryType.Books,
    CategoryType.Sports,
  ] as const

  const products: Product[] = []

  for (let i = 1; i <= count; i++) {
    const randomPrice = Math.floor(Math.random() * 1000) + 10
    const randomStock = Math.floor(Math.random() * 50)

    const category = categories[i % categories.length]

    products.push({
      name: `Product ${i}`,
      price: randomPrice,
      category: category as CategoryType,
      stock: randomStock,
      tags: [`tag${i}`, category as CategoryType, 'sale'],
    })
  }

  return products
}
