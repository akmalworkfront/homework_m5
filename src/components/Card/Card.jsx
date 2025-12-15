import { Card as CardAntd } from "antd"
import styles from './Card.module.sass'

export const Card = ({ name, age, city, active, img }) => {

  return (
    <>
      <CardAntd className={styles.card} title={name}>
        <p>age: {age}</p>
        <p>city: {city}</p>
        <p>active: {active}</p>
        <p>img: {img}</p>
      </CardAntd>
    </>
  )
}
