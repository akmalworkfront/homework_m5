import data from '../db/data.json'
import { Card } from './Card/Card';

export const List = () => {
  const {info} = data;

  return (
    <>
      {
        info?.filter(el => el.active).map((el) => (
          <Card
            key={el.name}
            name={el.name}
            age={el.age}
            city={el.city}
            active={el.active}
            img={el.img}
          />
        ))
      }
    </>

  );
};
