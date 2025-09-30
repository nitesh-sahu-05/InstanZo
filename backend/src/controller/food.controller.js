const foodModel = require("../model/food.model");
const Like = require("../model/likes.model");
const saveModel = require("../model/save.model");
const UserModel = require("../model/user.model");
const { link } = require("../routes/food.routes");
const { uploadFile } = require("../services/storage.service");
const {v4:uuid} = require("uuid")

async function createFood(req, res) {
    
    const uploadFileResult = await uploadFile(req.file.buffer,uuid());

    const foodItem = await foodModel.create({
        foodPartnerId: req.foodPartner._id,
        name: req.body.name,
        description: req.body.description,
        video: uploadFileResult.url,
        foodPartner: req.foodPartner._id
        
    })

    res.status(201).json({ message: "Food created successfully", food:foodItem    });
}


async function getFoodItem(req,res) {
    const foodItem = await foodModel.find({})
    res.status(200).json({message:"food item fetched successfully",foodItem} );
}

async function likeFood(req,res) {
    const {foodId} = req.body;
    const user  = req.user

    const isAlreadyLike = await Like.findOne({
        user : user._id,
        food : foodId
    })

    if (isAlreadyLike) {
        await Like.deleteOne({
            user : user._id,
            food : foodId
        })

        await foodModel.findByIdAndUpdate(foodId,{
        $inc : {likeCount : -1}
    })
        return res.status(200).json({message:"unlike successful"})
    } 

    
    
    const like = await Like.create({
        user : user._id,
        food : foodId
    })

    await foodModel.findByIdAndUpdate(foodId,{
        $inc : {likeCount : 1}
    })

    res.status(200).json({message:"food liked successfully",like})
}


async function saveFood(req,res) {
        const {foodId} = req.body;
        const user = req.user

        const isAlreadySaved = await saveModel.findOne({
            usre : user._id,
            food : foodId
        })
        if (isAlreadySaved) {
            await saveModel.deleteOne({
                user : user._id,
                food : foodId
            })

            await foodModel.findByIdAndUpdate(foodId,{
        $inc : {savesCount : -1}
            })

            return res.status(200).json({message:"unSaves successfull"})
        }

        const save = await saveModel.create({
            user : user._id,
            food : foodId
        })
            await foodModel.findByIdAndUpdate(foodId,{
                $inc : {savesCount : 1}
            })
        res.status(200).json({message:"food saves successfully",save})
}


async function getSaveFood(req,res) {
    const user = req.user

    const savedFoods = await saveModel.find({user : user._id}).populate('food')

    if (!savedFoods || savedFoods.length===0) {
        res.status(404).json({message:"no save food found"})
    }

    res.status(200).json({
        message:"saves food retrieve successfully",
        savedFoods
    })
}

module.exports = { createFood,getFoodItem,likeFood,saveFood,getSaveFood };