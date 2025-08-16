import { useDispatch } from 'react-redux';
import Card from '../UI/Card';
import classes from './ProductItem.module.css';
import { quantityReducer } from '../../store/reduxSite';

const ProductItem = ({ item }) => {
  const { id, title, price, description } = item;
  const dispatch = useDispatch()

  function handleAddToCard() {
    dispatch(quantityReducer.addItem({ id, title, price }))
  }

  return (
    <li className={classes.item}>
      <Card>
        <header>
          <h3>{title}</h3>
          <div className={classes.price}>${price.toFixed(2)}</div>
        </header>
        <p>{description}</p>
        <div className={classes.actions}>
          <button onClick={handleAddToCard}>Add to Cart</button>
        </div>
      </Card>
    </li>
  );
};

export default ProductItem;
