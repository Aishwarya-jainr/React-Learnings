import React from 'react'
import { useNavigate } from 'react-router-dom'

const Services = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Services</h1>
      <button
      onClick={() => navigate("/services/details")}
      className="bg-white px-4 py-2 rounded text-black">
        View more details
        </button>
    </div>
  )
}

export default Services
