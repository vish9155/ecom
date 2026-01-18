import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from './Pages/Homepage'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import AboutPage from './Pages/AboutPage'
import ShopPage from './Pages/ShopPage'
import FeaturePage from './Pages/FeaturePage'
import ProductPage from './Pages/ProductPage'
import TestiminialPage from './Pages/TestiminialPage'
import ContactusPage from './Pages/ContactusPage'
import FaqPage from './Pages/FaqPage'
import ErrorPage from './Pages/404ErrorPage'
import Privacy from './Pages/Policies/Privacy'
import TermCondition from './Pages/Policies/TermCondition'
import SignupPage from './Pages/Users/SignupPage'
import LoginPage from './Pages/Users/LoginPage'
import ProfilePage from './Pages/Users/ProfilePage'
import CartPage from './Pages/CartPage'
import CheckouPage from './Pages/CheckouPage'
import AdminHome from './Pages/Admin/AdminHome'
import MainCategoryPage from './Pages/Admin/Category/MainCategoryPage'
import CreateMainCategoryPage from './Pages/Admin/Category/CreateMainCategoryPage'
import UpdateMainCategoryPage from './Pages/Admin/Category/UpdateMainCategoryPage'

import BrandPage from './Pages/Admin/Brand/BrandPage'
import CreateBrandPage from './Pages/Admin/Brand/CreateBrandPage'
import UpdateBrandPage from './Pages/Admin/Brand/UpdateBrandPage'

import AdminProductPage from './Pages/Admin/Product/ProductPage'
import CreateProductPage from './Pages/Admin/Product/CreateProductPage'
import UpdateProductPage from './Pages/Admin/Product/UpdateProductPage'


import SubCategoryPage from './Pages/Admin/SubCategory/SubCategoryPage'
import CreateSubCategoryPage from './Pages/Admin/SubCategory/CreateSubCategoryPage'
import UpdateSubCategoryPage from './Pages/Admin/SubCategory/UpdateSubCategoryPage'

import AdminFaqPage from './Pages/Admin/Faq/AdminFaqPage'
import CreateFaqPage from './Pages/Admin/Faq/CreateFaqPage'
import UpdateFaqPage from './Pages/Admin/Faq/UpdateFaqPage'

import AdminFeaturePage from './Pages/Admin/Feature/FeaturePage'
import CreateFeaturePage from './Pages/Admin/Feature/CreateFeaturePage'
import UpdateFeaturePage from './Pages/Admin/Feature/UpdateFeaturePage'

import SettingPage from './Pages/Admin/Setting/SettingPage'


export default function App() {
  return (
    <>

      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/shop' element={<ShopPage />} />
          <Route path='features' element={<FeaturePage />} />
          <Route path='product/:id' element={<ProductPage />} />
          <Route path='/testimonials' element={<TestiminialPage />} />
          <Route path='/contact' element={<ContactusPage />} />
          <Route path='/faq' element={<FaqPage />} />
          <Route path='/privacy-policies' element={<Privacy />} />
          <Route path='/term-condition' element={<TermCondition />} />
          <Route path='/*' element={<ErrorPage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/signup' element={<SignupPage />} />
          <Route path='/profile' element={<ProfilePage />} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/checkout' element={<CheckouPage />} />
          {/* Admin Routes */}
          <Route path='/admin' element={<AdminHome />} />
          <Route path='/admin/maincategory' element={<MainCategoryPage />} />
          <Route path='/admin/createmaincategory' element={<CreateMainCategoryPage />} />
          <Route path='/admin/updatemaincategory/:id' element={<UpdateMainCategoryPage />} />

          <Route path='/admin/brand' element={<BrandPage />} />
          <Route path='/admin/createbrand' element={<CreateBrandPage />} />
          <Route path='/admin/updatebrand/:id' element={<UpdateBrandPage />} />

           <Route path='/admin/subcategory' element={<SubCategoryPage />} />
          <Route path='/admin/createsubcategory' element={<CreateSubCategoryPage />} />
          <Route path='/admin/updatesubcategory/:id' element={<UpdateSubCategoryPage />} />

          <Route path='/admin/feature' element={<AdminFeaturePage />} />
          <Route path='/admin/createfeature' element={<CreateFeaturePage />} />
          <Route path='/admin/updatefeature/:id' element={<UpdateFeaturePage />} />

          <Route path='/admin/faq' element={<AdminFaqPage />} />
          <Route path='/admin/createfaq' element={<CreateFaqPage />} />
          <Route path='/admin/updatefaq/:id' element={<UpdateFaqPage />} />

            <Route path='/admin/product' element={<AdminProductPage />} />
          <Route path='/admin/createproduct' element={<CreateProductPage />} />
          <Route path='/admin/updateproduct/:id' element={<UpdateProductPage />} />

          <Route path='/admin/setting' element={<SettingPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}
