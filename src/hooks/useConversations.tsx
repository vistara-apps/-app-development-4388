import { useState, useEffect } from 'react';
import { Conversation, Message } from '../types';
import { mockConversations } from '../data/mockData';

export const useConversations = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setConversations(mockConversations);
      setLoading(false);
    }, 1000);
  }, []);

  const sendMessage = (conversationId: string, content: string, type: 'text' | 'product' = 'text', productId?: string) => {
    const newMessage: Message = {
      messageId: `msg-${Date.now()}`,
      conversationId,
      senderType: 'user',
      content,
      timestamp: new Date(),
      type,
      productId
    };

    setConversations(prev => 
      prev.map(conv => 
        conv.conversationId === conversationId
          ? { 
              ...conv, 
              messages: [...conv.messages, newMessage],
              lastActivity: new Date()
            }
          : conv
      )
    );

    if (activeConversation?.conversationId === conversationId) {
      setActiveConversation(prev => 
        prev ? {
          ...prev,
          messages: [...prev.messages, newMessage],
          lastActivity: new Date()
        } : null
      );
    }
  };

  const markAsRead = (conversationId: string) => {
    setConversations(prev =>
      prev.map(conv =>
        conv.conversationId === conversationId
          ? { ...conv, unreadCount: 0 }
          : conv
      )
    );
  };

  const selectConversation = (conversation: Conversation) => {
    setActiveConversation(conversation);
    markAsRead(conversation.conversationId);
  };

  return {
    conversations,
    activeConversation,
    loading,
    sendMessage,
    selectConversation,
    markAsRead
  };
};