import { Button } from "antd";
import { useEffect, useState } from "react";
export const List = () => {

  const [inputValue, setInputValue] = useState('');

  const [list, setList] = useState([])

  const handleAddList = () => {
    if (!inputValue.trim()) return;
    setList((prev) => [...prev, inputValue]);
    setInputValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAddList()
  }

  useEffect(() => {
    console.log('mounting')
  }, [])
  useEffect(() => {
    console.log('update')
  }, [list])
  useEffect(() => {
    return () => {
      console.log('unmounting')
    }
  }, [list])

  return (
    <div>
      <div>
        <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={handleKeyDown} type="text" />
        <Button onClick={handleAddList}>add</Button>
      </div>

      <ul>
        {
          list?.map((el, i) => <li key={i + el}>{el}</li>)
        }
      </ul>
    </div>
  )
}
