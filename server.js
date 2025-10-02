import express from "express"
import router from "./router/index.js"
import path from "node:path";
import session from "express-session"
import MongoStore from "connect-mongo";
import dotenv from "dotenv"

dotenv.config();

const __dirname = import.meta.dirname
const publicPath = path.join(__dirname, "public")

const app = express()

const port = process.env.APP_PORT
const hostname = process.env.APP_HOST
const mongoSessionUrl = process.env.MONGO_SESSION_URL
const secret = process.env.APP_SECRET

app.use(session({
    name: "session",
    secret: secret,
    resave: true,
    saveUninitialized: true,
    store: MongoStore.create({ mongoUrl: mongoSessionUrl })
}))

app.use(express.static(publicPath))
app.use(express.urlencoded({ extended: false }))

app.set("view engine", "pug")
app.use(router)

app.listen(port, () => {
    console.log(`Running at http://${hostname}:${port}`)
})