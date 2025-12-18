import { Card } from "antd"
import data from '../../db/data.json'
import styles from './WeatherList.module.sass'

const list = Object.entries(data).map(
  ([city, { temp, description, icon }]) => ({
    city,
    cityKey: city.toLowerCase(),
    temp,
    description,
    icon,
  })
);



export const WeatherList = ({ searchInput }) => {

  if (!searchInput) {
    return null;
  }

  const cityData = list.find(item => item.cityKey === searchInput);


  return (
    cityData ? ( <Card title={cityData.city}>
      <div className={styles.description}>
        <p>{cityData.temp}°</p>
        <p>{cityData.description}</p>
        <p>{cityData.icon}</p>
      </div>
    </Card>) : (<div>Нет данных</div>)
   
  )
}
