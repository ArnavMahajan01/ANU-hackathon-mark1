import React, { useState } from 'react';
import { Sidebar } from './components/sidebar';
import { DashboardHeader } from './components/dashboard-header';
import { TenderBiddingAssistant } from './components/tender-bidding-assistant';
import { FinancialOverview } from './components/financial-overview';
import { OperationsTracker } from './components/operations-tracker';
import { GrowthOpportunities } from './components/growth-opportunities';
import { WhatIfSimulator } from './components/what-if-simulator';

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderMainContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardHome />;
      case 'tenders':
        return <TenderBiddingAssistant />;
      case 'finance':
        return <FinancialOverview />;
      case 'operations':
        return <OperationsTracker />;
      case 'growth':
        return <GrowthOpportunities />;
      case 'simulator':
        return <WhatIfSimulator />;
      default:
        return <DashboardHome />;
    }
  };

  const DashboardHome = () => (
    <div className="space-y-6">
      {/* Hero Section - Tender Bidding Assistant */}
      <div className="bg-gradient-to-r from-primary via-primary/90 to-primary/80 rounded-lg p-8 text-primary-foreground">
        <div className="max-w-4xl">
          <h1 className="text-4xl mb-4">AI-Powered Tender Bidding Assistant</h1>
          <p className="text-xl mb-6 opacity-90">
            Automatically discover, analyze, and bid on relevant tenders. Our AI scans thousands of opportunities daily and drafts winning proposals for you.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveSection('tenders')}
              className="bg-white text-primary px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              View Active Tenders
            </button>
            <button className="border border-white/30 text-white px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              Configure Preferences
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-2xl mb-2">12</h3>
          <p className="text-muted-foreground">Active Tender Matches</p>
          <p className="text-sm text-green-600 mt-1">+3 from last week</p>
        </div>
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-2xl mb-2">₹2.4M</h3>
          <p className="text-muted-foreground">Potential Contract Value</p>
          <p className="text-sm text-blue-600 mt-1">Across 8 opportunities</p>
        </div>
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-2xl mb-2">85%</h3>
          <p className="text-muted-foreground">Success Rate</p>
          <p className="text-sm text-green-600 mt-1">Above industry average</p>
        </div>
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-2xl mb-2">18 days</h3>
          <p className="text-muted-foreground">Avg. Runway Left</p>
          <p className="text-sm text-orange-600 mt-1">Consider funding</p>
        </div>
      </div>

      {/* Main Features Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TenderBiddingAssistant compact />
        <FinancialOverview compact />
        <OperationsTracker compact />
        <GrowthOpportunities compact />
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        
        <main className="flex-1 overflow-y-auto p-6">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
}