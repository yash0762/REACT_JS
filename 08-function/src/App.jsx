import { ChevronsLeftRightIcon, CloudCog, LogsIcon } from 'lucide-react';
import React from 'react'

function App() {

  function Clicked(){
    console.log("Button clicked");
  }

  // function Mouse(){
  //   console.log("Mouse enterd")
  // }

  // function Inputchanging(value){
  //   console.log(value)
  // }


  // function MouseMove(){
  //   console.log("Mouse Moving....");
  // }

  function whileScrolling(value){
   if(value>0){
    console.log("Up Scrolling");
   }else{
    console.log("down Scrolling");
    
   }
    
  }
  return (
    // <div>
    // <button onClick={Clicked}>click me</button> 
    // </div>

    // <div>
    //   <input onChange={function(elem){
    //     Inputchanging(elem.target.value)
    //   }} type="text" placeholder='Enter your name' />
    // </div>

    // <div>
    //   <div className="box" onMouseMove={(elem)=>{
    //     MouseMove(elem)
    //   }}>
    //   </div>
    // </div>

    <div onWheel={(elem)=>{whileScrolling(elem.deltaY)}}>
      <div className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
  )
}

export default App
