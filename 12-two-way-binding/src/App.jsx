import React from 'react'
import { useState } from 'react';

function App() {
  const [title, settitle] = useState('')

  const submitHandler = (e) =>{
    e.preventDefault()
    console.log("Form submited by",title);
    settitle("")
  }

  return (
    <div>

      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input 
        type="text" 
        placeholder='Enter your name'
        onChange={(e)=>{
          settitle(e.target.value);
        }}

        value={title}
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
