import productModel from "../models/product.model.js";

async function addProduct(product) {
	await productModel.insertOne(product);
}

export default {
	addProduct
}