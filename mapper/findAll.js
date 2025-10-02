import productModel from "../models/product.model.js";

async function getAll() {
	const products = await productModel.find({})
	return products
}

async function getOne(id) {
	const product = await productModel.findOne({ _id: id })
	return product
}

export default {
	getAll,
	getOne
}