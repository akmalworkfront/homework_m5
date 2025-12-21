import { Row } from 'antd';
import styles from './ProductsList.module.sass'
import data from '../../db/data.json'
import { ProductCard } from '../ProductCard/ProductCard'

const { products } = data


export const ProductsList = () => {
  return (
    <div className={styles.productList}>
      
      {
        products?.map((el) => (

          el.active && <ProductCard key={el.id} productInfo={el} />

        ))
      }

    </div>

  )
}
