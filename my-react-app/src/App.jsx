import {useState} from "react";
function App() {
  const [count,setCount]=useState(0);
  

  return(
    <div>
     <button onClick={()=>setCount(count+1)}>Click me</button>
    <h1>{count}</h1>
    <button onClick={()=>setCount(count-1)}>Decrement </button>
    </div>
  ); 
} 
export default App;
