import React from 'react'

const App = () => {
  //JS is written here 
  let info = "This is app component"
  return (
    //HTML is written here 
    <div>
      <div>
        <h1>Hello</h1>
        <h2>{info}</h2>  {/* The JS components can be accessed with {} braces rather then writing doncument selector  */}
      </div>
      <div>
        <h1>Guys</h1>
        <h2>{info}</h2>
      </div>
    </div>
  )
}

export default App
