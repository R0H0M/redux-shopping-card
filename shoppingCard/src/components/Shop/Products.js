import ProductItem from './ProductItem';
import classes from './Products.module.css';
import PRODUCTS from '../../PRODUCTS';

const Products = (props) => {
  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      <ul>
        {PRODUCTS.map(product => 
          <li key={product.id}>
            <ProductItem item={product}/>
          </li>
        )}
        {/* <ProductItem
          title='Test'
          price={6}
          description='This is a first product - amazing!'
        /> */}
      </ul>
    </section>
  );
};

export default Products;
