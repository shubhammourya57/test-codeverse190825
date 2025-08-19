import express from 'express';
const productRouter = express.Router()
import {createProduct,getProduct,getProductById,updateProduct,DeleteProduct} from '../controller/productController.js'
// • POST /products — Create product
// • GET /products — List all products
// • GET /products/:id — Get single product
// • PATCH /products/:id — Update product
// • DELETE /products/:id — Delete product

productRouter.post('/products',createProduct)
productRouter.get('/product',getProduct)
productRouter.get('/products:id' ,getProductById)
productRouter.patch('/products',updateProduct)
productRouter.delete('/products',DeleteProduct)

export default productRouter
