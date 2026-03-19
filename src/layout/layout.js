import React from 'react';
import Header from './header';
import Footer from './footer';
import ShopingPage from '../modules/shopingPage';

import '../style.css';

export default function Layout() {
  return (
    <div>
      <Header heading={'My Shoping Site'} />
      <ShopingPage />
      <Footer />
    </div>
  );
}
