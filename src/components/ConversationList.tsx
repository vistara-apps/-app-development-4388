import React from 'react';
import { Conversation } from '../types';
import { clsx } from 'clsx';
import { Instagram, MessageCircle, Phone, Twitter } from 'lucide-react';

interface ConversationListProps {
  conversations: Conversation[];
  activeConversation: Conversation | null;
  onSelectConversation: (conversation: Conversation) => void;
}

const getChannelIcon = (channel: string) => {
  switch (channel) {
    case 'instagram':
      return Instagram;
    case 'whatsapp':
      return Phone;
    case 'messenger':
      return MessageCircle;
    case 'x':
      return Twitter;
    default:
      return MessageCircle;
  }
};

const getChannelColor = (channel: string) => {
  switch (channel) {
    case 'instagram':
      return 'text-pink-500';
    case 'whatsapp':
      return 'text-green-500';
    case 'messenger':
      return 'text-blue-500';
    case 'x':
      return 'text-gray-800';
    default:
      return 'text-gray-500';
  }
};

const formatTime = (date: Date) => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 60) {
    return `${minutes}m ago`;
  } else if (hours < 24) {
    return `${hours}h ago`;
  } else {
    return `${days}d ago`;
  }
};

export const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  activeConversation,
  onSelectConversation,
}) => {
  const sortedConversations = [...conversations].sort(
    (a, b) => b.lastActivity.getTime() - a.lastActivity.getTime()
  );

  return (
    <div className="w-80 bg-surface border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Conversations</h2>
        <p className="text-sm text-gray-500">
          {conversations.filter(c => c.unreadCount > 0).length} unread
        </p>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        {sortedConversations.map((conversation) => {
          const Icon = getChannelIcon(conversation.channel);
          const lastMessage = conversation.messages[conversation.messages.length - 1];
          
          return (
            <div
              key={conversation.conversationId}
              onClick={() => onSelectConversation(conversation)}
              className={clsx(
                'p-4 border-b border-gray-100 cursor-pointer transition-colors duration-200 hover:bg-gray-50',
                activeConversation?.conversationId === conversation.conversationId && 'bg-blue-50 border-blue-200'
              )}
            >
              <div className="flex items-start space-x-3">
                {/* Avatar */}
                <div className="relative">
                  <img
                    src={conversation.customerAvatar}
                    alt={conversation.customerName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <Icon className={clsx('w-4 h-4 absolute -bottom-1 -right-1', getChannelColor(conversation.channel))} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {conversation.customerName}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {formatTime(conversation.lastActivity)}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 truncate mt-1">
                    {lastMessage?.content || 'No messages yet'}
                  </p>
                  
                  <div className="flex items-center justify-between mt-2">
                    <span className={clsx(
                      'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
                      conversation.status === 'active' && 'bg-green-100 text-green-800',
                      conversation.status === 'pending' && 'bg-yellow-100 text-yellow-800',
                      conversation.status === 'resolved' && 'bg-gray-100 text-gray-800'
                    )}>
                      {conversation.status}
                    </span>
                    
                    {conversation.unreadCount > 0 && (
                      <span className="inline-flex items-center justify-center px-2 py-1 rounded-full text-xs font-medium bg-primary text-white">
                        {conversation.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};