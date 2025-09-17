import React from 'react';
import { Message } from '../types';
import { clsx } from 'clsx';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from './ProductCard';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const { getProduct } = useProducts();
  const isUser = message.senderType === 'user';
  const product = message.productId ? getProduct(message.productId) : null;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={clsx('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div className={clsx('max-w-xs lg:max-w-md')}>
        {/* Message Content */}
        <div
          className={clsx(
            'px-4 py-2 rounded-lg shadow-sm',
            isUser
              ? 'bg-primary text-white rounded-br-sm'
              : 'bg-gray-100 text-gray-900 rounded-bl-sm'
          )}
        >
          <p className="text-sm leading-relaxed">{message.content}</p>
        </div>

        {/* Product Card */}
        {message.type === 'product' && product && (
          <div className="mt-2">
            <ProductCard product={product} variant="small" />
          </div>
        )}

        {/* Timestamp */}
        <p
          className={clsx(
            'text-xs text-gray-500 mt-1',
            isUser ? 'text-right' : 'text-left'
          )}
        >
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
};