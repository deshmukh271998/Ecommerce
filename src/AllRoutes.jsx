import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Men from './Pages/Men'
import Login from './Auth/Login'
import Navbar from './Components/Navbars'
import ProductDetailPage from './Pages/ProductDetailPage'
import Home from './Pages/Home'
import Cart from './Pages/Cart'



function AllRoutes() {
    return (
        <>


            <Routes>

                <Route path='/' element={<Login />}></Route>

                  <Route path='/cart' element={<Cart />}></Route>

                <Route path='/home' element={<Home />}></Route>

                <Route path="/men/:id" element={<ProductDetailPage />} />

                <Route path="/men" element={<Men />}></Route>



            </Routes>


        </>
    )
}

export default AllRoutes