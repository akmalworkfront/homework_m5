import Input from "antd/es/input/Input"
import { useEffect, useState } from "react"
import { WeatherInfo } from "../WeatherInfo/WeatherInfo"
import styles from './SearchField.module.sass'
export const SearchField = () => {

  const [inputValue, setinputValue] = useState("")
  const [searchValue, setsearchValue] = useState("")

  useEffect(() => {
    const timeout = setTimeout(() => {
      setsearchValue(inputValue)
    }, 500);
    return () => clearTimeout(timeout);
  }, [inputValue])


  return (
    <>
      <Input
        className={styles.input_search}
        placeholder="Введите город" 
        onChange={(e) => setinputValue(e.target.value)} />
      <WeatherInfo searchValue={searchValue} />
    </>

  )
}