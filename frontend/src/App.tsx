// src/App.tsx
import { useEffect, useState } from 'react';
import { Navbar, type TabType } from './components/Navbar/Navbar';
import { HomePage } from './modules/home/HomePage';
import { ChatPage } from './modules/chat/ChatPage';
import { CalendarPage } from './modules/calendar/CalendarPage';
import { PaymentsPage } from './modules/payments/PaymentsPage';
import { LoginPage } from './modules/login/LoginPage';
import { ClientsPage } from './modules/clients/ClientsPage'; 
import { NetworkView } from './modules/network/NetworkView';
import './App.css';

const AUTH_STORAGE_KEY = 'isp_support_authenticated';
const TAB_STORAGE_KEY = 'isp_support_active_tab';

const getStoredTab = (): TabType => {
  const storedTab = localStorage.getItem(TAB_STORAGE_KEY);
  const validTabs: TabType[] = ['home', 'chat', 'clients', 'calendar', 'payments', 'network'];
  return storedTab && validTabs.includes(storedTab as TabType)
    ? (storedTab as TabType)
    : 'home';
};

export const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem(AUTH_STORAGE_KEY) === 'true'
  );
  const [activeTab, setActiveTab] = useState<TabType>(() => getStoredTab());

  useEffect(() => {
    localStorage.setItem(TAB_STORAGE_KEY, activeTab);
  }, [activeTab]);

  if (!isAuthenticated) {
    return (
      <LoginPage
        onLoginSuccess={() => {
          localStorage.setItem(AUTH_STORAGE_KEY, 'true');
          setIsAuthenticated(true);
        }}
      />
    );
  }

  return (
    <div className="app-container">
      <Navbar 
        activeTab={activeTab as TabType} 
        onTabChange={setActiveTab} 
        onLogout={() => {
          localStorage.removeItem(AUTH_STORAGE_KEY);
          localStorage.removeItem(TAB_STORAGE_KEY);
          localStorage.removeItem('isp_support_selected_customer');
          setActiveTab('home');
          setIsAuthenticated(false);
        }} 
      />

      <main className="app-viewport">
        {activeTab === 'home' && <HomePage onNavigate={(tab) => setActiveTab(tab as any)} />}
        {activeTab === 'chat' && <ChatPage />}
        {activeTab === 'clients' && <ClientsPage />} 
        {activeTab === 'calendar' && <CalendarPage />}
        {activeTab === 'payments' && <PaymentsPage />}
        {activeTab === 'network' && <NetworkView />}
      </main>
    </div>
  );
};

export default App;