import productModel from "../models/product.model.js";

async function updateProduct(id, updatedProduct) {
	await productModel.updateOne({ _id: id }, { $set: updatedProduct })
	const product = await productModel.findOne({ _id: id })
	console.log(product)
}

export default {
	updateProduct
}
