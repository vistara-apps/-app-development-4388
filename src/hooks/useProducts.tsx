import { useState, useEffect } from 'react';
import { Product } from '../types';
import { mockProducts } from '../data/mockData';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
    }, 500);
  }, []);

  const getProduct = (productId: string) => {
    return products.find(p => p.productId === productId);
  };

  return {
    products,
    loading,
    getProduct
  };
};