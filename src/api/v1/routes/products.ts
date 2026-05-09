import { Router } from 'express'
import * as ProductController from '../controllers/products'

const router = Router()

router.post('/', ProductController.createProduct)

router.post('/seed', ProductController.createManyProducts)

router.get('/stream', ProductController.streamProducts)

router.get('/stats', ProductController.getProductsStats)

router.get('/', ProductController.getAllProducts)

router.get('/:id', ProductController.getProductById)

router.put('/:id', ProductController.updateProduct)

router.put('/category/:category', ProductController.updateManyProducts)

router.put('/:id/replace', ProductController.replaceProduct)

router.delete('/:id', ProductController.deleteProduct)

router.delete('/category/:category', ProductController.deleteManyProducts)

export default router
