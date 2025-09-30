const express = require('express');
const { createFood, getFoodItem, likeFood, saveFood, getSaveFood } = require('../controller/food.controller');
const { authFoodPartnerMiddleware, authUserMiddleware } = require('../middlewares/auth.middleware');
const router = express.Router();
const multer = require('multer');
const upload = multer({storage:multer.memoryStorage()});


router.post('/', authFoodPartnerMiddleware, upload.single('video'), createFood);

router.get('/',authUserMiddleware,getFoodItem)

router.post('/like',authUserMiddleware,likeFood  )

router.post('/save',authUserMiddleware,saveFood)

router.get('/save',authUserMiddleware,getSaveFood)

module.exports = router;