
import React, { useState } from 'react';
import Layout from './components/Layout';
import Marketplace from './components/Marketplace';
import Scanner from './components/Scanner';
import ThesisViewer from './components/ThesisViewer';
import { AppTab } from './types';

const DashboardPlaceholder = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
    <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-3xl">
      <i className="fas fa-user-circle"></i>
    </div>
    <div className="space-y-2">
      <h3 className="text-2xl font-bold text-slate-800">欢迎回来，环保卫士</h3>
      <p className="text-slate-500">累计减少碳排放: <span className="text-emerald-600 font-bold">124.5 kg</span></p>
    </div>
    <div className="grid grid-cols-2 gap-4 w-full max-w-md mt-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <span className="block text-2xl font-bold text-slate-800">12</span>
        <span className="text-xs text-slate-500 uppercase tracking-wider">已发布项目</span>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <span className="block text-2xl font-bold text-slate-800">450</span>
        <span className="text-xs text-slate-500 uppercase tracking-wider">环保积分</span>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.MARKETPLACE);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.MARKETPLACE:
        return <Marketplace />;
      case AppTab.AI_SCANNER:
        return <Scanner />;
      case AppTab.DASHBOARD:
        return <DashboardPlaceholder />;
      case AppTab.THESIS_DOC:
        return <ThesisViewer />;
      default:
        return <Marketplace />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="animate-in fade-in duration-500">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
