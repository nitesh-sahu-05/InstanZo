require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const AuthRoutes = require('./routes/auth.route');
const FoodRouter = require('./routes/food.routes');
const foodPartnerRouter = require('./routes/food-partner.routes');

const cors = require('cors');


const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

//routes
app.use('/api/auth',AuthRoutes)
app.use('/api/food',FoodRouter)
app.use('/api/food-partner',foodPartnerRouter)

module.exports = app;