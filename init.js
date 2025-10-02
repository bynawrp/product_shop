import productModel from "./models/product.model.js";
import products from "./data/product.js";

import userModel from "./models/user.model.js";
import users from "./data/user.js";

(async function seed() {

	await productModel.deleteMany({})
	await productModel.insertMany(products)
	console.log("Products created")

	await userModel.deleteMany({})
	await userModel.insertMany(users)
	console.log("Users created")

	process.exit(0)
})()