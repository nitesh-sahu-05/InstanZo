import React from 'react'
import { Route, Routes } from 'react-router-dom'
import UserRegister from '../pages/UserRegister'
import UserLogin from '../pages/UserLogin'
import FoodPartnerRegister from '../pages/FoodPartnerRegister'
import FoodPartnerLogin from '../pages/FoodPartnerLogin'
import RegisterChoice from '../pages/RegisterChoice'  // added
import Home from '../pages/general/Home'
import CreateFood from '../pages/food-partner/CreateFood'
import Profile from '../pages/food-partner/Profile'
import Saved from '../pages/general/Saved'
const AppRouter = () => {
  return (
    <Routes>
      <Route path='/' element={<RegisterChoice />} />             new root chooser
      <Route path='/user/register' element={<UserRegister />} />
      <Route path='/user/login' element={<UserLogin />} />
      <Route path='/food-partner/register' element={<FoodPartnerRegister />} />
      <Route path='/food-partner/login' element={<FoodPartnerLogin />} />
      <Route path='/home' element={<Home />} />
      <Route path='/create-food' element={<CreateFood />} />
      <Route path='/food-partner/:id' element={<Profile />} />
      <Route path='/saved' element={<Saved/>} />
    </Routes>
  )
}

export default AppRouter
