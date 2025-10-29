import product from './product';

function Price() {
  return <p style={{ color: 'green', fontWeight: 'bold' }}>{product.price}</p>;
}

export default Price;
