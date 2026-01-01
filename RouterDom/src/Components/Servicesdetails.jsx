import React from 'react'
import { Outlet } from 'react-router-dom'

const Servicesdetails = () => {
  return (
    <div>
      <h1>Services Details</h1>
      <button>Go Back</button>
      <hr className='my-5 '/>
      <Outlet/>
    </div>
  )
}

export default Servicesdetails
