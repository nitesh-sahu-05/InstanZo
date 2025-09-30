const FoodPartnerModel = require("../model/foodPartner.model");
const foodModel = require("../model/food.model");

async function getFoodPartnerByID(req,res) {
    const foodPartnerId = req.params.id;
    const foodPartner = await FoodPartnerModel.findById(foodPartnerId);
    const foodItems = await foodModel.find({foodPartnerId: foodPartnerId});
    if(!foodPartner) {
        return res.status(404).json({message: "Food Partner not found"});
    }

    res.status(200).json({
        message: "Food Partner found", 
        foodPartner:{
            ...foodPartner.toObject(),
            foodItems: foodItems
        }
    });
}

module.exports = {getFoodPartnerByID};