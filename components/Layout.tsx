
import React from 'react';
import { AppTab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: AppTab.MARKETPLACE, icon: 'fa-shopping-bag', label: '交易市场' },
    { id: AppTab.AI_SCANNER, icon: 'fa-camera-retro', label: '智能识别' },
    { id: AppTab.DASHBOARD, icon: 'fa-chart-pie', label: '个人中心' },
    { id: AppTab.THESIS_DOC, icon: 'fa-file-alt', label: '设计论述' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 glass-effect border-b border-emerald-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-emerald-500 text-white p-2 rounded-lg">
            <i className="fas fa-recycle text-xl"></i>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            EcoCycle Connect
          </h1>
        </div>
        <nav className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`transition-colors font-medium flex items-center space-x-2 ${
                activeTab === item.id ? 'text-emerald-600' : 'text-slate-500 hover:text-emerald-500'
              }`}
            >
              <i className={`fas ${item.icon}`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {children}
      </main>

      <footer className="md:hidden sticky bottom-0 z-50 bg-white border-t border-slate-100 flex justify-around py-3 px-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center space-y-1 ${
              activeTab === item.id ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <i className={`fas ${item.icon} text-lg`}></i>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </footer>
    </div>
  );
};

export default Layout;
