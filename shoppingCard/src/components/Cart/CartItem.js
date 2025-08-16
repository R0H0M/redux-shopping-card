import classes from './CartItem.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { quantityReducer } from '../../store/reduxSite';

const CartItem = (props) => {
  const { id, title, quantity, total, price } = props.item;
  const dispatch = useDispatch()
  const count = useSelector(state => state.productQuantity.quantity)

  function handleIncrement() {
    dispatch(quantityReducer.increment(id))
  }
  function handleDecrement() {
    dispatch(quantityReducer.decrement(id))
  }

  if (count < 1) {
    return (
      <p>no Item</p>
    )
  }

  return (
    <li className={classes.item}>
      <header>
        <h3>{title}</h3>
        <div className={classes.price}>
          ${total.toFixed(2)}{' '}
          <span className={classes.itemprice}>(${price.toFixed(2)}/item)</span>
        </div>
      </header>
      <div className={classes.details}>
        <div className={classes.quantity}>
          x <span>{quantity}</span>
        </div>
        <div className={classes.actions}>
          <button onClick={handleDecrement}>-</button>
          <button onClick={handleIncrement}>+</button>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
