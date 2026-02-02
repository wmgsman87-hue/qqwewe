import logo from './logo.svg';
import './App.css';

import UseComponent from './components/UserComponents'
import Count from './components/Counter'


import  { useState } from 'react';


function App() {

  const [count,setCount] = useState(0);
  const handleClick = () => setCount(count + 1);


  return (
    <div className="App">
      <h1>Redux toolkit</h1>

      <UseComponent />
      <hr />
      <Count />
      <button onClick={handleClick}>Click</button>
      <h1>{count}</h1>
    </div>
  );
}

export default App;
