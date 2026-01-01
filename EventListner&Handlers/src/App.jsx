import React from 'react'
import { useState } from 'react';

const App = () => {
  // const clickhandler = () =>{
  //   alert("Click");
  // };
  // const clickParamhandler = (msg) =>{
  //   alert(msg);
  // };

  const [username,setusername] = useState("Aishwarya Jain")  /*1st arg will only read the value & 2nd arg will set the value*/
  const [count,setcount] = userState(0)
  const clickhandler = ()=>{
    setusername("Sakshi Jain")
  }
  console.log(username);
  

  // const wrapper = () => clickParamhandler("Info") 
  return (
    // <div>
    //   <h1>Start with React</h1>
    //   {/* -->Non-Parametric func is passed like this  */}
    //   <button onClick={clickhandler}>Click</button> 
    //   {/* -->Parametric is passed like this */}
    //   <button onClick = {() => clickParamhandler("Info")}>Paran Click</button> 
    // </div>

    <div>
      {/* use state hook --> is the variable of react as if we put normal js var(which is func component) then their will be no changes on ui but using this it will change in react componenets  */}
      <h1>UseState Hook</h1> 
      <h2>{username}</h2>
      <button onClick={clickhandler}>Change Name</button>
      <button>Count{count+1}</button>
    </div>

  
  )
}

export default App

// func compone 
// react component - use state 
// array,object destructuring 
