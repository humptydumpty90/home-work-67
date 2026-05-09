import { Request, Response } from 'express'
import { CategoryType } from '../../../interfaces/category'
import { ProductService } from '../../../services'

interface ParamsWithId {
  id: string
}

const productService = new ProductService()

export const createProduct = async (req: Request, res: Response) => {
  try {
    const result = await productService.createOne(req.body)
    res.status(201).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error })
  }
}

export const createManyProducts = async (req: Request, res: Response) => {
  try {
    const { count } = req.body

    const result = await productService.createMany(count)
    res.status(201).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error creating products', error })
  }
}

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const result = await productService.findAll(req.query)
    res.status(200).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error })
  }
}

export const getProductById = async (
  req: Request<ParamsWithId>,
  res: Response,
) => {
  try {
    const result = await productService.findById(req.params.id)

    if (!result) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.status(200).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product', error })
  }
}

export const updateProduct = async (
  req: Request<ParamsWithId>,
  res: Response,
) => {
  try {
    const result = await productService.updateOne(req.params.id, req.body)
    res.status(200).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error updating product', error })
  }
}

export const updateManyProducts = async (req: Request, res: Response) => {
  try {
    const { category } = req.params

    const result = await productService.updateMany(
      category as CategoryType,
      req.body,
    )
    res.status(200).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error updating products', error })
  }
}

export const replaceProduct = async (
  req: Request<ParamsWithId>,
  res: Response,
) => {
  try {
    const result = await productService.replaceOne(req.params.id, req.body)
    res.status(200).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error replacing product', error })
  }
}

export const deleteProduct = async (
  req: Request<ParamsWithId>,
  res: Response,
) => {
  try {
    const result = await productService.deleteOne(req.params.id)
    res.status(200).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error })
  }
}

export const deleteManyProducts = async (req: Request, res: Response) => {
  try {
    const { category } = req.params

    const result = await productService.deleteMany(category as CategoryType)
    res.status(200).json(result)
  } catch (error) {
    res.status(500).json({ message: 'Error deleting products', error })
  }
}

export const streamProducts = async (req: Request, res: Response) => {
  try {
    const filter: any = {}

    if (req.query.category) {
      filter.category = req.query.category
    }

    const cursor = productService.streamProducts(filter)

    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Transfer-Encoding', 'chunked')

    for await (const doc of cursor) {
      res.write(JSON.stringify(doc))
    }

    res.end()
  } catch (error) {
    res.status(500).json({ message: 'Cursor error', error })
  }
}

export const getProductsStats = async (req: Request, res: Response) => {
  try {
    const result = await productService.getProductsStats()

    res.status(200).json({
      categories: result.length,
      data: result,
    })
  } catch (error) {
    res.status(500).json({ message: 'Error getting stats', error })
  }
}
