import Card from '../UI/Card';
import classes from './Cart.module.css';
import CartItem from './CartItem';
import { useSelector } from 'react-redux';

const Cart = (props) => {

  const appear = useSelector(state => state.cartToggle.show)
  const shoppingCardItems = useSelector(state => state.productQuantity.items)

  return (
    <>
      {appear && <Card className={classes.cart}>
        <h2>Your Shopping Cart</h2>
        <ul>
          {shoppingCardItems.map(item => {
            const totalPrice = item.price * item.quantity
            return <CartItem item={{ id: item.id, title: item.title, quantity: item.quantity, price: item.price, total: totalPrice }}
            title
            
            />
          })}
          {/* <CartItem
            item={{ title: 'Test Item 1', quantity, total, price }}
          /> */}
        </ul>
      </Card>}
    </>
  );
};

export default Cart;
