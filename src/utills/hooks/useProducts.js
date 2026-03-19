import { useState, useEffect } from 'react';
import { getProducts } from '../../services/fetch_products';

export default function useProduct() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function loadProducts() {
      try {
        const results = await getProducts();
        setProducts(results);
      } catch (err) {
        setError('Failed to load products due to error');
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);
  return { loading, error, products };
}
