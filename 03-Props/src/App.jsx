import React from 'react'
import Card from './Component/Card'
function App() {
  return (
    
    <div className='parent'>
      <Card user ='yash' age ={18} img = 'https://plus.unsplash.com/premium_photo-1744607693346-5d31a2a15733?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4MXx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user ='Sarthak' age ={20} img ='https://plus.unsplash.com/premium_photo-1755618594548-fd3eb142deee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3Nnx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user ='Aditya' age ={21} img ='https://images.unsplash.com/photo-1773243086564-a444f7d8a61b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4OXx8fGVufDB8fHx8fA%3D%3D'/>
    </div>
  
  )
}

export default App
