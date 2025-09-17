import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ConversationList } from './components/ConversationList';
import { ChatWindow } from './components/ChatWindow';
import { ProductCatalog } from './components/ProductCatalog';
import { AutomationPanel } from './components/AutomationPanel';
import { Analytics } from './components/Analytics';
import { useConversations } from './hooks/useConversations';

function App() {
  const [activeTab, setActiveTab] = useState('conversations');
  const {
    conversations,
    activeConversation,
    loading,
    sendMessage,
    selectConversation
  } = useConversations();

  const renderMainContent = () => {
    switch (activeTab) {
      case 'conversations':
        return (
          <div className="flex flex-1 h-full">
            <ConversationList
              conversations={conversations}
              activeConversation={activeConversation}
              onSelectConversation={selectConversation}
            />
            <ChatWindow
              conversation={activeConversation}
              onSendMessage={sendMessage}
            />
          </div>
        );
      case 'products':
        return <ProductCatalog />;
      case 'automation':
        return <AutomationPanel />;
      case 'analytics':
        return <Analytics />;
      case 'customers':
        return (
          <div className="flex-1 flex items-center justify-center bg-background">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Customer Management</h3>
              <p className="text-gray-500">Customer relationship management features coming soon.</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="flex-1 flex items-center justify-center bg-background">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Settings</h3>
              <p className="text-gray-500">App configuration and integrations coming soon.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (loading && activeTab === 'conversations') {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-500">Loading ConvoCommerce Hub...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      {renderMainContent()}
    </div>
  );
}

export default App;