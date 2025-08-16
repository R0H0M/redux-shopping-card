import classes from './CartButton.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { cartReducer } from '../../store/reduxSite';

const CartButton = (props) => {

  const items = useSelector((state) => state.productQuantity.items)
  const appear = useSelector(state => state.cartToggle.show)
  const dispatch = useDispatch()
  const count = items.length

  function handleClick() {
    if(appear) {
      dispatch(cartReducer.disappear())
    } else {
      dispatch(cartReducer.show())
    }
  }

  return (
    <button className={classes.button} onClick={handleClick}>
      <span>My Cart </span>
      <span className={classes.badge}>{count}</span>
    </button>
  );
};

export default CartButton;
