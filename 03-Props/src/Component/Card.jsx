import React from 'react'

function Card(props) {

    console.log(props.user, props.age)
  return (
    <>
    <div className="parent">
      <div className='Card'>
        <img id='nature' src={props.img} alt="img" />
        <h1>{props.user} , {props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
        <button>View Profile</button>
      </div>
    </div>
    </>
  )
}

export default Card
