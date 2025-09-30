const UserModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const FoodPartnerModel = require("../model/foodPartner.model");


//register user controller
async function registerUser(req, res) {
    const { fullName, email, password } = req.body;
    
    //check is user already exist
    const isUserExist = await UserModel.findOne({email})
    if (isUserExist) {
        return res.status(400).json({ message: "User already exists" });
    }

    //hash password
    const hashedPassword = await bcrypt.hash(password,10);
    //create new user
    const user = await UserModel.create({
        fullName,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id,
    },process.env.JWT_SECRET)

    res.cookie("token", token )
    
    res.status(201).json({ message: "User registered successfully", 
        user:{
            _id: user._id,
            fullName: user.fullName,
            email: user.email
        }
     });
}

//login controller
async function loginUser(req,res) {
    const {email,password} = req.body

    //check user already exist
    const user = await UserModel.findOne({email})
    if (!user) {
        return res.status(400).json({message:"invalid email or password"})
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
        res.status(400).json({message:"invalid email or password"})
    }

    const token = jwt.sign({
        id : user._id
    },process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message:"user loggedin successfully",
        user:{
            _id:user._id,
            fullName:user.fullName,
            email:user.email
        }
    })
}

//logout controller
function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({message:"user logged out successfully"})

}


//register food partner controller
async function registerFoodPartner(req, res) {
    try {
        console.log("registerFoodPartner req.body:", req.body);

        const { name, email, password, contactName, phone, address } = req.body;

        // basic validation
        const required = ['name', 'email', 'password', 'phone'];
        const missing = required.filter(key => !req.body || !req.body[key]);
        if (missing.length) {
            return res.status(400).json({ message: "Missing required fields", missing });
        }

        //check is foodPartner already exist
        const isFoodPartnerExist = await FoodPartnerModel.findOne({ email });
        if (isFoodPartnerExist) {
            return res.status(400).json({ message: "Food partner already exists" });
        }

        //hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        //create new food partner
        const foodPartner = await FoodPartnerModel.create({
            name,
            email,
            password: hashedPassword,
            contactName,
            phone,
            address
        });

        const token = jwt.sign({
            id: foodPartner._id,
        }, process.env.JWT_SECRET);

        res.cookie("token", token);

        res.status(201).json({
            message: "Food partner registered successfully",
            foodPartner: {
                _id: foodPartner._id,
                name: foodPartner.name,
                email: foodPartner.email,
                contactName: foodPartner.contactName,
                phone: foodPartner.phone,
                address: foodPartner.address
            }
        });
    } catch (err) {
        console.error("registerFoodPartner error:", err);
        // if Mongoose validation still occurs, forward readable messages
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: "Validation failed", errors: err.errors });
        }
        res.status(500).json({ message: "Internal server error" });
    }
}

//login foodPartner controller

async function loginFoodPartner(req,res) {
    const {email,password} = req.body;
    const isFoodPartnerExist = await FoodPartnerModel.findOne({email})
    if (!isFoodPartnerExist) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordMatch = await bcrypt.compare(password, isFoodPartnerExist.password);
    if (!isPasswordMatch) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({
        id: isFoodPartnerExist._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "Food partner logged in successfully",
        foodPartner: {
            _id: isFoodPartnerExist._id,
            name: isFoodPartnerExist.name,
            email: isFoodPartnerExist.email
        }
    })
}

//logout food Partner controller
function logoutFoodPartner(req,res) {
    res.clearCookie("token");
    res.status(200).json({message:"food partner logged out successfully"})

}


module.exports={registerUser,loginUser,logoutUser,registerFoodPartner,loginFoodPartner,logoutFoodPartner}