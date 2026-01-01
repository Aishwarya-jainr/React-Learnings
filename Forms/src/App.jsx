import React, { useState } from 'react'

const App = () => {
  const [fullname,setfullname] = useState("")
  const [city,setcity] = useState("Indore")
  const [gender,setgender] = useState("Male")
  const [accept,setaccept] = useState(true)
  const SubmitHandler = (e) =>{
    e.preventDefault();
    const user ={
      fullname,
      city,
      gender,
      accept
    }
    console.log(user)
  }

  return (
    <div>
      <h1>Forms in React</h1>
      <form onSubmit={SubmitHandler}>
        {/*This is to have two way path [said as Two Way Binding]--> To join form elements with react*/}
        <input onChange={(e)=>setfullname(e.target.value)}   
        type="text" 
        value={fullname} 
        placeholder='Name'/>
        <br />
        <br />
        <select onChange={(e)=>setcity(e.target.value)} value="city">
          <option value="Bhopal">Bhopal</option>
          <option value="Indore">Indore</option>
          <option value="Gwalior">Gwalior</option>
        </select>
        <div>
          <label htmlFor="">
            <input 
            checked = {gender === "Male" && true} 
            value="Male" 
            onChange={(e)=> setgender(e.target.value) } 
            type="radio" />
            Male
          </label>
          <label htmlFor="">
            <input 
            checked = {gender === "Female" && true} 
            value="Female" 
            onChange={(e)=> setgender(e.target.value) } 
            type="radio" />
            Female
          </label>
        </div>
        <br />
        <br />
        <label htmlFor="">
          <input 
          checked = {accept}
          onChange={()=>setaccept(!accept)}
          type="checkbox" />
          Accept
        </label>
        <br />
        <br />
        <button >Submit</button>
      </form>
    </div>
  )
}

export default App
