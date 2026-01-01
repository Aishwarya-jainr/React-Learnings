import React, { useState } from 'react'
import { useForm } from "react-hook-form";
import Wrapper from './Components /Wrapper';
import Create from './Components /Create';
import Read from './Components /Create';

const App = () => {
  const [name,setname] = useState()
  const [age,setage] = useState()

  return (
   <Wrapper>
    <Create name = {name} Age = {age}/>
    <Read name = {name} Age = {age}/>
   </Wrapper>
  )
}

export default App


// props(is object)7--> to share data from parent to child
// Componenets name in Pascal Case