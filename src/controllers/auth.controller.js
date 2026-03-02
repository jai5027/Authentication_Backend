import userModel from '../model/model.Schema.js'
import jwt from 'jsonwebtoken'

async function registerUser(req, res){

    const { username, email, password } = req.body

    const isUserAlreadyExits = await userModel.findOne({
        email
    })

    if(isUserAlreadyExits){
        return res.status(409).json({
            msg: "user already registered" 
        })
    }

    const user = await userModel.create({
        username, email, password
    })

    const token = jwt.sign({
          id: user._id
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        msg: "user created",
        user
    })
}

export default registerUser