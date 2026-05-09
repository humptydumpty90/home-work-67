import { CategoryType } from './category'

export interface Product {
  name: string
  price: number
  category: CategoryType
  stock: number
  tags: string[]
}
