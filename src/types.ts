export interface User {
  userId: string;
  name: string;
  email: string;
  socialProfiles: SocialProfile[];
  subscriptionTier: 'free' | 'pro' | 'business';
}

export interface SocialProfile {
  platform: 'instagram' | 'whatsapp' | 'messenger' | 'x';
  username: string;
  connected: boolean;
}

export interface Conversation {
  conversationId: string;
  userId: string;
  channel: 'instagram' | 'whatsapp' | 'messenger' | 'x';
  customerName: string;
  customerAvatar: string;
  messages: Message[];
  status: 'active' | 'pending' | 'resolved';
  lastActivity: Date;
  unreadCount: number;
}

export interface Message {
  messageId: string;
  conversationId: string;
  senderType: 'user' | 'customer';
  content: string;
  timestamp: Date;
  type: 'text' | 'product' | 'payment';
  productId?: string;
}

export interface Product {
  productId: string;
  userId: string;
  name: string;
  description: string;
  price: number;
  imageURL: string;
  inventory: number;
  category: string;
}

export interface Order {
  orderId: string;
  conversationId: string;
  userId: string;
  productId: string;
  quantity: number;
  totalAmount: number;
  paymentStatus: 'pending' | 'completed' | 'failed';
  timestamp: Date;
}

export interface AutomatedFlow {
  flowId: string;
  name: string;
  trigger: string;
  responses: string[];
  isActive: boolean;
}