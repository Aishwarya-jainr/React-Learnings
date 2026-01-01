import React from 'react'
import { Route , Routes } from 'react-router-dom'
import About from "../Components/About";
import Home from "../Components/Home";
import Product from "../Components/Product";
import Services from "../Components/Services";
import Servicesdetails from "../Components/Servicesdetails";
import Productdetails from "../Components/Productdetails";


const MainRoutes = () => {
  return (
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product" element={<Product/>} />
        <Route path="/product/details" element={<Productdetails/>} />
        <Route path="/product/desc/:name" element={<ProductDesc/>} />
        
        <Route path="/services" element={<Services/>}>
        <Route path="/services/details" element={<Servicesdetails/>} />
        </Route>
        
        <Route path="/about" element={<About/>} />
      </Routes>
  )
}

export default MainRoutes
