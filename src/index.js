import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CartProvider } from './store/cartContext';

import App from './App';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>
);
