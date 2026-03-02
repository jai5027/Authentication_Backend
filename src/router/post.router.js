import express from 'express'
import jwt from 'jsonwebtoken'
const router = express.Router()

router.post('/create', (req, res) => {

    const token = req.cookies.token

    if(!token){
        res.status(401).json({
            msg: "unauthorized user"
        })
    }

    try {
    jwt.verify(token, process.env.JWT_SECRET)

     } catch (error) {
        return res.status(401).json({
            msg: "Token is invalid"
        })
    }

    res.status(201).json({
        msg: "post create successfully"
    })
})

export default router