import { Input } from "antd";
import styles from "./SearchField.module.sass";
import { useEffect, useState } from "react";
import { WeatherList } from "../WeatherList/WeatherList";

export const SearchField = () => {
  const [inputValue, setInputValue] = useState("");
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    const time = setTimeout(() => {
      setSearchInput(inputValue);
    }, 500);

    return () => clearTimeout(time);
  }, [inputValue]);

  const handleChange = (e) => {
    const value = e.target.value.trim().toLowerCase();
    setInputValue(value); 
  };

  return (
    <>
      <WeatherList searchInput={searchInput} />
      <Input
        placeholder="Введите название города"
        className={styles.input_search}
        onChange={handleChange}
      />
    </>
  );
};
