import mapperFind from "../mapper/findAll.js"
import mapperUpdate from "../mapper/updateProduct.js"
import mapperDelete from "../mapper/deleteProduct.js"
import mapperCreate from "../mapper/insertProduct.js"

//GET
function getAllProducts(req, res) {
    mapperFind.getAll().then(products => {
        res.render("home", { products })
    })
}

function getProduct(req, res) {
    const { id } = req.params
    mapperFind.getOne(id).then(product => {
        res.render("detail", { product })
    })
}

//UPDATE
function getUpdateProduct(req, res) {
    const { id } = req.params
    mapperFind.getOne(id).then(product => {
        res.render("editForm", { product })
    })
}

function postUpdateProduct(req, res) {
    const { id } = req.params
    const updatedProduct = req.body

    if (updatedProduct.sale == "on") {
        updatedProduct.sale = true
    } else {
        updatedProduct.sale = false
    }

    updatedProduct.size = {
        h: parseFloat(updatedProduct["h"]),
        w: parseFloat(updatedProduct["w"]),
        uom: updatedProduct["uom"]
    }

    mapperUpdate.updateProduct(id, updatedProduct).then(() => {
        res.redirect(`/detail/${id}`)
    })
}


//DELETE
function postDeleteProduct(req, res) {
    const { id } = req.params
    mapperDelete.deleteProduct(id).then(() => {
        res.redirect("/")
    })
}

//ADD
function getAddProduct(req, res) {
    res.render("addForm")
}
function postAddProduct(req, res) {
    const newProduct = req.body

    console.log(newProduct)
    if (newProduct.sale == "on") {
        newProduct.sale = true
    } else {
        newProduct.sale = false
    }

    newProduct.size = {
        h: parseFloat(newProduct["h"]),
        w: parseFloat(newProduct["w"]),
        uom: newProduct["uom"]
    }

    mapperCreate.addProduct(newProduct).then(() => {
        res.redirect("/")
    })
}

export default {
    getAllProducts,
    getProduct,
    getUpdateProduct,
    postUpdateProduct,
    postDeleteProduct,
    getAddProduct,
    postAddProduct
}