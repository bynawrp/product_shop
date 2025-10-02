import productModel from "../models/product.model.js";


async function deleteProduct(id) {
	await productModel.deleteOne({ _id: id })
}

export default {
	deleteProduct
}