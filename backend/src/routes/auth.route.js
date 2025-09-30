const express = require('express');
const { registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner } = require('../controller/auth.controller');

const routes = express.Router();


//user auth APIs
routes.post('/user/register',registerUser)
routes.post('/user/login',loginUser)
routes.get('/user/logout',logoutUser)

//Food Partner auth APIs
routes.post('/food-partner/register',registerFoodPartner)
routes.post('/food-partner/login',loginFoodPartner)
routes.get('/food-partner/logout',logoutFoodPartner)


module.exports = routes;