import React from 'react'
import { useState } from 'react';

function App() {
  // const [num, setnum] = useState(20)
  
  // function changeNum(){
  //   setnum(num+1)
  // }
  const [num, setfirst] = useState(0)   

  function inc(){
    setfirst(num+1)
  }

  function dec(){
    setfirst(num-1)
  }

  function jumpby5(){
    setfirst(num+5)
  }
  return (
    // <div>
    //   <h1>The value of num is {num}</h1>
    //   <button onClick={changeNum}>click me</button>
    // </div>


    <div className='box'>
      <h1>{num}</h1>
      <button onClick={inc}>Increase</button>
      <button onClick={dec}>Decrease</button>
      <button onClick={jumpby5}>jumpby5</button>
      
    </div>
  )
}

export default App
