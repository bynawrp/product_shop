function getLogin(req, res) {
    res.render("login", { error: null })
}

function postLogin(req, res) {
}

function logout(req, res) {
    req.session.destroy()
    res.redirect("/")
}

export default {
    getLogin,
    postLogin,
    logout
}