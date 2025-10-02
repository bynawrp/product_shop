import db from "./index.js"

const productSchema = db.Schema({
	sale: Boolean,
	price: Number,
	society: String,
	qty: Number,
	size: {
		h: Number,
		w: Number,
		uom: String
	},
	year: Number
})

export default db.model("product", productSchema);