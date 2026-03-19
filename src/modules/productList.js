import React from 'react';
import useProducts from '../utills/hooks/useProducts';

import '../style.css';

export default function ProductList() {
  const { loading, error, products } = useProducts();
  console.log(products);
  return (
    <>
      {loading ? (
        <h1>Loading</h1>
      ) : error ? (
        <h1>{error}</h1>
      ) : (
        <div className="product_list_container">
          {products.map((product) => (
            <div className="product_container">
              <img width="100" height="100" src={product.thumbnail} />
              <h3>{product.title}</h3>
              <h4>Price - {product.price}</h4>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
