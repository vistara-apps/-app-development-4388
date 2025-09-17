import React, { useState, useRef, useEffect } from 'react';
import { Conversation, Message, Product } from '../types';
import { MessageBubble } from './MessageBubble';
import { ProductCard } from './ProductCard';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Send, Paperclip, Package, Zap } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

interface ChatWindowProps {
  conversation: Conversation | null;
  onSendMessage: (conversationId: string, content: string, type?: 'text' | 'product', productId?: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  conversation,
  onSendMessage,
}) => {
  const [message, setMessage] = useState('');
  const [showProducts, setShowProducts] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { products } = useProducts();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && conversation) {
      onSendMessage(conversation.conversationId, message.trim());
      setMessage('');
    }
  };

  const handleSendProduct = (product: Product) => {
    if (conversation) {
      onSendMessage(
        conversation.conversationId,
        `Check out this ${product.name} - $${product.price}`,
        'product',
        product.productId
      );
      setShowProducts(false);
    }
  };

  const handleQuickReply = (reply: string) => {
    if (conversation) {
      onSendMessage(conversation.conversationId, reply);
    }
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
          <p className="text-gray-500">Choose a conversation from the list to start chatting with your customers.</p>
        </div>
      </div>
    );
  }

  const quickReplies = [
    "Thanks for your interest! 😊",
    "Let me check on that for you.",
    "That's available! Would you like to purchase it?",
    "I'll send you the details right away."
  ];

  return (
    <div className="flex-1 flex flex-col bg-surface">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-surface">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={conversation.customerAvatar}
              alt={conversation.customerName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{conversation.customerName}</h3>
              <p className="text-sm text-gray-500 capitalize">{conversation.channel} • {conversation.status}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {conversation.messages.map((msg) => (
          <MessageBubble key={msg.messageId} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies */}
      <div className="px-6 py-2 border-t border-gray-100">
        <div className="flex flex-wrap gap-2">
          {quickReplies.map((reply, index) => (
            <button
              key={index}
              onClick={() => handleQuickReply(reply)}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors duration-200"
            >
              {reply}
            </button>
          ))}
        </div>
      </div>

      {/* Product Picker */}
      {showProducts && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-gray-900">Share a Product</h4>
            <button
              onClick={() => setShowProducts(false)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
            {products.slice(0, 4).map((product) => (
              <div
                key={product.productId}
                onClick={() => handleSendProduct(product)}
                className="cursor-pointer"
              >
                <ProductCard product={product} variant="small" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className="px-6 py-4 border-t border-gray-200 bg-surface">
        <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
          <div className="flex-1">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="resize-none"
            />
          </div>
          <div className="flex space-x-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowProducts(!showProducts)}
              className="p-2"
            >
              <Package className="w-4 h-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="p-2"
            >
              <Zap className="w-4 h-4" />
            </Button>
            <Button type="submit" size="sm" className="p-2">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};