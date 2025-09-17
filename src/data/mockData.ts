import { Conversation, Product, User, AutomatedFlow } from '../types';

export const mockUser: User = {
  userId: 'user-1',
  name: 'Sarah Johnson',
  email: 'sarah@example.com',
  socialProfiles: [
    { platform: 'instagram', username: '@sarahjstyle', connected: true },
    { platform: 'whatsapp', username: '+1234567890', connected: true },
    { platform: 'messenger', username: 'Sarah Johnson', connected: false },
    { platform: 'x', username: '@sarahj_style', connected: true }
  ],
  subscriptionTier: 'pro'
};

export const mockConversations: Conversation[] = [
  {
    conversationId: 'conv-1',
    userId: 'user-1',
    channel: 'instagram',
    customerName: 'Emma Wilson',
    customerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    status: 'active',
    lastActivity: new Date(Date.now() - 300000), // 5 minutes ago
    unreadCount: 2,
    messages: [
      {
        messageId: 'msg-1',
        conversationId: 'conv-1',
        senderType: 'customer',
        content: 'Hi! I love your vintage collection. Do you have that blue dress in size M?',
        timestamp: new Date(Date.now() - 600000),
        type: 'text'
      },
      {
        messageId: 'msg-2',
        conversationId: 'conv-1',
        senderType: 'user',
        content: 'Hi Emma! Thank you so much! Yes, I do have the vintage blue dress in size M. Let me share it with you.',
        timestamp: new Date(Date.now() - 450000),
        type: 'text'
      },
      {
        messageId: 'msg-3',
        conversationId: 'conv-1',
        senderType: 'customer',
        content: 'Perfect! What\'s the price?',
        timestamp: new Date(Date.now() - 300000),
        type: 'text'
      }
    ]
  },
  {
    conversationId: 'conv-2',
    userId: 'user-1',
    channel: 'whatsapp',
    customerName: 'Michael Chen',
    customerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    status: 'pending',
    lastActivity: new Date(Date.now() - 3600000), // 1 hour ago
    unreadCount: 1,
    messages: [
      {
        messageId: 'msg-4',
        conversationId: 'conv-2',
        senderType: 'customer',
        content: 'Hey! Saw your story about the handmade jewelry. Do you ship internationally?',
        timestamp: new Date(Date.now() - 3600000),
        type: 'text'
      }
    ]
  },
  {
    conversationId: 'conv-3',
    userId: 'user-1',
    channel: 'x',
    customerName: 'Lisa Rodriguez',
    customerAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b765?w=100&h=100&fit=crop&crop=face',
    status: 'resolved',
    lastActivity: new Date(Date.now() - 86400000), // 1 day ago
    unreadCount: 0,
    messages: [
      {
        messageId: 'msg-5',
        conversationId: 'conv-3',
        senderType: 'customer',
        content: 'Love your sustainable fashion line! When is the next collection dropping?',
        timestamp: new Date(Date.now() - 90000000),
        type: 'text'
      },
      {
        messageId: 'msg-6',
        conversationId: 'conv-3',
        senderType: 'user',
        content: 'Thank you Lisa! Our spring collection launches next month. I\'ll DM you the preview link!',
        timestamp: new Date(Date.now() - 86400000),
        type: 'text'
      }
    ]
  }
];

export const mockProducts: Product[] = [
  {
    productId: 'prod-1',
    userId: 'user-1',
    name: 'Vintage Blue Dress',
    description: 'Beautiful vintage-inspired blue dress with delicate lace details. Perfect for special occasions.',
    price: 89.99,
    imageURL: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop',
    inventory: 5,
    category: 'Dresses'
  },
  {
    productId: 'prod-2',
    userId: 'user-1',
    name: 'Handmade Silver Necklace',
    description: 'Elegant handmade silver necklace with natural gemstone pendant.',
    price: 45.00,
    imageURL: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop',
    inventory: 12,
    category: 'Jewelry'
  },
  {
    productId: 'prod-3',
    userId: 'user-1',
    name: 'Sustainable Cotton Tote',
    description: 'Eco-friendly cotton tote bag with unique printed design.',
    price: 25.00,
    imageURL: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    inventory: 20,
    category: 'Accessories'
  },
  {
    productId: 'prod-4',
    userId: 'user-1',
    name: 'Artisan Ceramic Mug',
    description: 'Hand-thrown ceramic mug with beautiful glaze finish.',
    price: 32.00,
    imageURL: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop',
    inventory: 8,
    category: 'Home'
  }
];

export const mockAutomatedFlows: AutomatedFlow[] = [
  {
    flowId: 'flow-1',
    name: 'Welcome Message',
    trigger: 'new_conversation',
    responses: [
      'Hi there! 👋 Welcome to my shop! I\'m excited to help you find something special.',
      'Feel free to browse my latest collection or ask me any questions!'
    ],
    isActive: true
  },
  {
    flowId: 'flow-2',
    name: 'Shipping Info',
    trigger: 'keyword:shipping',
    responses: [
      'Great question! I offer both domestic and international shipping.',
      'Domestic orders usually arrive within 3-5 business days, international orders take 7-14 days.',
      'Free shipping on orders over $75! 📦'
    ],
    isActive: true
  },
  {
    flowId: 'flow-3',
    name: 'Return Policy',
    trigger: 'keyword:return',
    responses: [
      'I want you to love your purchase! 💕',
      'You can return items within 30 days for a full refund.',
      'Just make sure items are in original condition with tags attached.'
    ],
    isActive: true
  }
];