import {useState} from 'react'
import useCounter from '../hooks/useCounter'

function Counter12() {
    const {count,increment,decrement,reset}=useCounter(0);
  return (
    <div>
      <h2>without Custom Hooks</h2>
      <p>Count: {count}</p>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>

      <button onClick={reset}>reset</button>

    </div>
  );
};

export default Counter12;
