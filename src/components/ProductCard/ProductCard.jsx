import { Button, Card } from 'antd'
const { Meta } = Card;
import styles from './ProductCard.module.sass'

export const ProductCard = ({ productInfo: { title, images, id } }) => {

  const randomImage = images[Math.floor(Math.random() * images.length)]
  const handleClick = (id, title) => {
    console.log(`id: ${id}, title: ${title}`)
  }

  return (
    <Card
      className={styles.card}

      cover={
        <img
          draggable={false}
          alt={title}
          src={randomImage}
        />
      }

    >
      <Meta title={title} />
      <Button className={styles.btn} type="primary" onClick={() => handleClick(id, title)}>Buy now</Button>
    </Card>
  )
}
