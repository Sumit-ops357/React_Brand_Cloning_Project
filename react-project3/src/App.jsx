import { useState } from 'react';

function App() {

  // let counter=15;

  let [counter, setCounter] = useState(15);

  const addValue =() => {
    
    if(counter===20)
    {
      alert("Counter value is already 20, cannot increase further");
      return;
    }

    setCounter(counter+1);
  }

  const removeValue =() => {

    if(counter===0)
    {
      alert("Counter value is already 0, cannot decrease further");
      return;
    }

    setCounter(counter-1);
  }

  return (
    <>
    <h1>Welcome to the React 3rd Project</h1>

    <h2>Counter Value: {counter}</h2>

    <button onClick={addValue}>Add value {counter}</button>
    <br />
    <button onClick={removeValue}>Remove value {counter}</button>
    </>
  )
}

export default App
