import express from 'express'
import dotenv from 'dotenv'
import connectDB from './src/db/db.js'
import router from './src/router/auth.router.js'
import cookieParser from 'cookie-parser'
import postrouter from './src/router/post.router.js'

dotenv.config()
connectDB()
const app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", router)
app.use('/api/post', postrouter)

app.listen(4000, () => {
    console.log(4000);
    
})