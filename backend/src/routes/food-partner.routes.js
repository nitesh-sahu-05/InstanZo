const express = require('express');
const { getFoodPartnerByID } = require('../controller/food-partner.controller');
const { authUserMiddleware } = require('../middlewares/auth.middleware');


const router = express.Router();

router.get('/:id',authUserMiddleware,getFoodPartnerByID);

module.exports = router;