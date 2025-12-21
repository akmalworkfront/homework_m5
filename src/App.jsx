import { Button } from "antd";
import { useState } from "react";
import { List } from "./components/List";

function App() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((prev) => prev + 1)
  }
 

  
  return (
    <div className="container">
      <div>
        <h2>{count}</h2>
        <Button onClick={handleClick}>add</Button>
      </div>
      <List />
    </div>
  )
}

export default App