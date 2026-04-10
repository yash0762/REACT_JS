import React, { useState } from 'react'

function App() {

  // const [num, setfirst] = useState({user:"yash" , age: 18})
  // const whenClicked = () =>{
  //  const newNum = {...num}

  //   newNum.user = "jenish"
  //   newNum.age = 15

  //   setfirst(newNum)
  // }


  /*
  const [num, setnum] = useState([10,20,30,40])
  const whenClicked = () =>{
      const newNum = [...num]
      newNum.push(99)
      setnum(newNum)
  }
  */
  

/*  const [num, setnum] = useState({user:"Ridhi",age:15})

  const whenClicked =()=>{
    setnum(prev=>({...prev, age:20}))
  }
*/

const [num, setnum] = useState(0)

const whenClicked = ()=>{
  setnum(prev=>prev +1)
  setnum(prev=>prev +1)
  setnum(prev=>prev +1)
}

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={whenClicked}>Click</button>
    </div>
  )
}

export default App
