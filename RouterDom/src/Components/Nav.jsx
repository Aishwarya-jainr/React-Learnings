import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex justify-center gap-x-10'>
      <NavLink 
      style={(e)=>(e.isActive?{fontWeight:900}:{})}
      className={(e)=>(e.isActive?"text-red-400" : "")}
      to="/">Home
      </NavLink>
      
      <NavLink 
      style={(e)=>(e.isActive?{fontWeight:900}:{})}
      className={(e)=>(e.isActive?"text-red-400" : "")}
      to="/product">Products
      </NavLink>
      
      <NavLink 
      style={(e)=>(e.isActive?{fontWeight:900}:{})}
      className={(e)=>(e.isActive?"text-red-400" : "")}
      to="/services">Services
      </NavLink>
      
      <NavLink 
      style={(e)=>(e.isActive?{fontWeight:900}:{})}
      className={(e)=>(e.isActive?"text-red-400" : "")}
      to="/about">About
      </NavLink>
      
      {/* <link to="/">Home</link>
      <Link to="/product">Product</Link>
      <Link to="/services">Services</Link>
      <Link to="/about">About</Link> */}
    </div>
  )
}

export default Nav;
