import productSchema from '../model/productModel.js'


export const createProduct = async(req,res,next)=>{
    try {
        const {name, description, price, stock, images, category} = req.body

        const productData = await productSchema.create({
            name, description, price, stock, images, category
        })
 return res.status(200).json({data:productData})

    } catch (error) {
        console.log(error)
    }
}
export const getProduct = async(req,res,next)=>{
    try {
        const productData = await productSchema.find()
          if (!productData) {
            return res.status(404).json({ error: 'Product not found or cannot be updated.' });
        }else{
            return res.status(200).json({data:"updated sucessfully",productData})
        }
    } catch (error) {
        console.log(error)
    }
}
export const getProductById = async(req,res,next)=>{
    try {
        const id = req.query.id
        const productData = await productSchema.findById({_id:id})
    } catch (error) {
        console.log(error)
    }
}
export const DeleteProduct = async(req,res,next)=>{
    try {
        const id = req.query
        const productData = await productSchema.deleteOne({_id:id})
    } catch (error) {
        console.log(error)
    }
}
export const updateProduct = async(req,res,next)=>{
    try {

        const {id,name, description, price, stock, images, category} = req.body
       const product = await productModel.findByIdAndUpdate(
            id,
            {    
                name:productName,
                description: description,
                images:images,
              price:price,
                stock: stock,
              category:category
            },
            { new: true }
        );

        if (!product) {
            return res.status(404).json({ error: 'Product not found or cannot be updated.' });
        }else{
            return res.status(200).json({data:"updated sucessfully",product})
        }
    } catch (error) {
        console.log(error)
    }
}