import React from 'react'

function App() {

const user = {
  user:"yash",
  age:18
}

// localStorage.setItem('name',"yash")
// const name = localStorage.getItem('name')
// console.log(name);


// localStorage.setItem('user',JSON.stringify(user))
// const a = localStorage.getItem('user')
// console.log(a);
// console.log(typeof(a));

// const USER = JSON.parse(localStorage.getItem('user'))
// console.log(USER)


localStorage.removeItem('user')
localStorage.clear()

  return (
    <div>
      App
    </div>
  )
}

export default App
