const FoodPartnerModel = require("../model/foodPartner.model");
const jwt = require("jsonwebtoken");
const UserModel = require("../model/user.model");

//FOOD PARTNER AUTH MIDDLEWARE
async function authFoodPartnerMiddleware(req,res,next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({message:"please login first"})
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const foodPartner = await FoodPartnerModel.findById(decoded.id)
        req.foodPartner = foodPartner;
        next()
    } catch (error) {
        return res.status(401).json({message:"invalid token"})
    }

}

//USER AUTH MIDDLEWARE
async function authUserMiddleware(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "please login first" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await UserModel.findById(decoded.id)
        req.user = user;
        next()
    } catch (error) {
        return res.status(401).json({ message: "invalid token" })
    }

}


module.exports = {authFoodPartnerMiddleware,authUserMiddleware};