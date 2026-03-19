import React from 'react';
import ProductList from './productList';
import Cart from './cart';

import '../style.css';

export default function ShopingPage() {
  return (
    <div className="content_conatiner">
      <ProductList />
      <Cart />
    </div>
  );
}
