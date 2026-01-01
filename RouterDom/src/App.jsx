// import React from 'react'
// import { Route, Routes } from 'react-router-dom'
// import Home from '../Components/Home'
// import Product from '../Components/Product'
// import Services from '../Components/Services'
// import About from '../Components/About'
import Nav from './Components/Nav'
import MainRoutes from './Routes/MainRoutes'

const App = () => {
  return (
    <div className='w-screen h-screen bg-gray-700 text-white p-7'>
      <Nav/>
      <MainRoutes/>
      {/* <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product" element={<Product/>} />
        <Route path="/services" element={<Services/>} />
        <Route path="/about" element={<About/>} />
      </Routes> */}
    </div>
  )
}

export default App
 