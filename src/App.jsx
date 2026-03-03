import React, { useState } from 'react'

const App = () => {
  const [count,setCount] = useState(0);
  function increase(){
    setCount(count+1);
  }
  function decrease(){
    setCount(count-1);
  }
  return (
    <>
      <div>
        <h2>Curent count is : {count}</h2>
        <div className="btn">
          <button onClick={increase}>Go Up!</button>
          <button onClick={decrease}>Go Down!</button>
        </div>
      </div>

    </>
  )
}

export default App
