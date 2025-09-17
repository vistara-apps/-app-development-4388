import React from 'react';
import { Product } from '../types';
import { clsx } from 'clsx';
import { Button } from './ui/Button';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  variant?: 'small' | 'large';
  showActions?: boolean;
  onBuyNow?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'large',
  showActions = false,
  onBuyNow,
}) => {
  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow(product);
    } else {
      // Simulate checkout process
      alert(`Initiating checkout for ${product.name} - $${product.price}`);
    }
  };

  return (
    <div
      className={clsx(
        'bg-surface rounded-lg shadow-card overflow-hidden border border-gray-200 hover:shadow-md transition-shadow duration-200',
        variant === 'small' ? 'max-w-xs' : 'max-w-sm'
      )}
    >
      {/* Product Image */}
      <div className={clsx('relative', variant === 'small' ? 'h-32' : 'h-48')}>
        <img
          src={product.imageURL}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.inventory < 5 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Low Stock
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className={clsx('p-3', variant === 'large' && 'p-4')}>
        <div className="mb-2">
          <h3
            className={clsx(
              'font-semibold text-gray-900 line-clamp-2',
              variant === 'small' ? 'text-sm' : 'text-base'
            )}
          >
            {product.name}
          </h3>
          <p
            className={clsx(
              'text-gray-600 line-clamp-2 mt-1',
              variant === 'small' ? 'text-xs' : 'text-sm'
            )}
          >
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span
              className={clsx(
                'font-bold text-primary',
                variant === 'small' ? 'text-lg' : 'text-xl'
              )}
            >
              ${product.price}
            </span>
            <p className="text-xs text-gray-500">{product.inventory} in stock</p>
          </div>

          {showActions && (
            <Button
              size={variant === 'small' ? 'sm' : 'md'}
              onClick={handleBuyNow}
              className="ml-2"
            >
              <ShoppingCart className="w-4 h-4 mr-1" />
              Buy Now
            </Button>
          )}
        </div>

        {!showActions && variant === 'small' && (
          <Button
            size="sm"
            onClick={handleBuyNow}
            className="w-full mt-2"
          >
            Buy Now - ${product.price}
          </Button>
        )}
      </div>
    </div>
  );
};