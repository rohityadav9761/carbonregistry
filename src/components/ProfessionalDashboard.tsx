import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Page, User } from '../App';
import { TradingPlatform } from './TradingPlatform';
import { BrowseRegistry } from './BrowseRegistry';
import { ProfileSettings } from './ProfileSettings';
import { RegisterProject } from './RegisterProject';
import { ViewAnalytics } from './ViewAnalytics';
import { BlockchainIntegration } from './BlockchainIntegration';
interface ProfessionalDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  user: User | null;
  onUpdateUser?: (user: User) => void;
}

export function ProfessionalDashboard({ onNavigate, onLogout, user, onUpdateUser }: ProfessionalDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [currentView, setCurrentView] = useState<
    'dashboard' | 'trading' | 'registry' | 'profile' | 'registerProject' | 'viewAnalytics' | 'blockchain'
  >('dashboard');
  const [currentUser, setCurrentUser] = useState(user);

  // Dynamic data based on user
  const getDashboardData = () => {
    const isCoal = user?.email?.includes('coal') || false;
    const isNegativeCredits = isCoal;
    
    return {
      company: isCoal ? 'Coal Energy Solutions Pvt Ltd' : 'Green Manufacturing Industries Ltd',
      sector: isCoal ? 'Energy Production' : 'Steel & Manufacturing',
      location: isCoal ? 'Mumbai, Maharashtra' : 'Delhi, NCR',
      regNumber: isCoal ? 'CIN: L40106MH2018PTC123456' : 'CIN: L27310DL2015PTC234567',
      
      // Credits Overview
      totalCredits: isCoal ? -2800 : 1850,
      generated: isCoal ? 800 : 4200,
      purchased: isCoal ? 3200 : 650,
      sold: isCoal ? 400 : 2300,
      retired: isCoal ? 1200 : 700,
      pending: isCoal ? 2200 : 0,
      
      // Environmental Impact
      co2Reduced: isCoal ? 1200 : 8500,
      co2Emitted: isCoal ? 18500 : 6800,
      netImpact: isCoal ? -17300 : 1700,
      waterSaved: isCoal ? 2500 : 12000,
      wasteReduced: isCoal ? 850 : 3200,
      
      // Financial Data
      revenue: isCoal ? 480000 : 3450000,
      costs: isCoal ? 2280000 : 975000,
      netProfit: isCoal ? -1800000 : 2475000,
      penalties: isCoal ? 850000 : 0,
      
      // Compliance
      complianceScore: isCoal ? 62 : 94,
      complianceStatus: isCoal ? 'Non-Compliant' : 'Excellent',
      lastAudit: isCoal ? '2024-08-15' : '2024-09-10',
      nextDeadline: isCoal ? '2024-10-30' : '2024-12-15',
      
      // Projects
      projects: [
        {
          name: isCoal ? 'Coal Plant Emission Control' : 'Solar Power Integration',
          status: isCoal ? 'Critical' : 'On Track',
          progress: isCoal ? 35 : 78,
          credits: isCoal ? 400 : 1500,
          cost: isCoal ? 12000000 : 8500000
        },
        {
          name: isCoal ? 'Waste Heat Recovery' : 'Energy Efficiency Upgrade',
          status: isCoal ? 'Delayed' : 'Completed',
          progress: isCoal ? 22 : 100,
          credits: isCoal ? 300 : 1200,
          cost: isCoal ? 8500000 : 6200000
        },
        {
          name: isCoal ? 'Air Quality Monitoring' : 'Green Manufacturing Process',
          status: isCoal ? 'Planning' : 'Active',
          progress: isCoal ? 10 : 60,
          credits: isCoal ? 100 : 800,
          cost: isCoal ? 5000000 : 4500000
        }
      ]
    };
  };

  const data = getDashboardData();
  const isNegativeCredits = data.totalCredits < 0;
  const isLowCompliance = data.complianceScore < 70;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'active': case 'on track': return 'bg-blue-100 text-blue-800';
      case 'delayed': case 'critical': return 'bg-red-100 text-red-800';
      case 'planning': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleTradingPlatform = () => {
    console.log('Trading Platform clicked');
    setCurrentView('trading');
  };
  const handleBrowseRegistry = () => {
    console.log('Browse Registry clicked');
    setCurrentView('registry');
  };
  const handleProfileSettings = () => {
    console.log('Profile Settings clicked');
    setCurrentView('profile');
  };
  const handleRegisterProject = () => {
    console.log('Register Project clicked');
    setCurrentView('registerProject');
  };
  const handleViewAnalytics = () => {
    console.log('View Analytics clicked');
    setCurrentView('viewAnalytics');
  };
  const handleBlockchain = () => {
    console.log('Blockchain Integration clicked');
    setCurrentView('blockchain');
  };
  const handleBackToDashboard = () => setCurrentView('dashboard');
  
  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    if (onUpdateUser) {
      onUpdateUser(updatedUser);
    }
  };

  // Handle different views
  if (currentView === 'trading') {
    return (
      <TradingPlatform 
        onNavigate={onNavigate}
        onBack={handleBackToDashboard}
        user={currentUser}
      />
    );
  }
  
  if (currentView === 'registry') {
    return (
      <BrowseRegistry 
        onNavigate={onNavigate}
        onBack={handleBackToDashboard}
        user={currentUser}
      />
    );
  }
  
  if (currentView === 'profile') {
    return (
      <ProfileSettings 
        onNavigate={onNavigate}
        onBack={handleBackToDashboard}
        user={currentUser}
        onUpdateUser={handleUpdateUser}
      />
    );
  }
  
  if (currentView === 'registerProject') {
    return (
      <RegisterProject 
        onNavigate={onNavigate}
        onBack={handleBackToDashboard}
        user={currentUser}
      />
    );
  }
  
  if (currentView === 'viewAnalytics') {
    return (
      <ViewAnalytics 
        onNavigate={onNavigate}
        onBack={handleBackToDashboard}
        user={currentUser}
      />
    );
  }
  
  if (currentView === 'blockchain') {
    return (
      <BlockchainIntegration 
        onBack={handleBackToDashboard}
        user={currentUser}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Company Info */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">🏭</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  🏭 {data.company}
                </h1>
                <p className="text-sm text-gray-600">{data.sector} • {data.location}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Carbon Credits: {data.totalCredits > 0 ? '+' : ''}{data.totalCredits.toLocaleString()} | Compliance: {data.complianceStatus === 'Excellent' || data.complianceStatus === 'Compliant' ? '✅' : '⚠️'} {data.complianceStatus}
                </p>
              </div>
            </div>

            {/* Status Indicators */}
            <div className="flex items-center space-x-3">
              <Badge className={isNegativeCredits ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}>
                {isNegativeCredits ? '🔴 Credit Deficit' : '🟢 Credit Positive'}
              </Badge>
              <Badge className={isLowCompliance ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}>
                {data.complianceStatus}
              </Badge>
              <Button variant="outline" onClick={() => onNavigate('landing')}>
                🏠 Home
              </Button>
              <Button variant="ghost" onClick={onLogout}>
                🚪 Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex space-x-2 bg-white p-1 rounded-xl shadow-sm border">
            {[
              { id: 'overview', label: '📊 Overview' },
              { id: 'credits', label: '💳 Carbon Credits' },
              { id: 'impact', label: '🌍 Environmental Impact' },
              { id: 'financials', label: '💰 Financials' },
              { id: 'compliance', label: '📋 Compliance' },
              { id: 'projects', label: '🚀 Projects' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Key Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className={`${isNegativeCredits ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Carbon Credits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${isNegativeCredits ? 'text-red-600' : 'text-green-600'}`}>
                    {data.totalCredits > 0 ? '+' : ''}{data.totalCredits.toLocaleString()}
                  </div>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm ${isNegativeCredits ? 'text-red-600' : 'text-green-600'}`}>
                      {isNegativeCredits ? '📉 Deficit' : '📈 Surplus'}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Compliance Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${isLowCompliance ? 'text-orange-600' : 'text-green-600'}`}>
                    {data.complianceScore}%
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${isLowCompliance ? 'bg-orange-500' : 'bg-green-500'}`}
                      style={{ width: `${data.complianceScore}%` }}
                    ></div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Net Environmental Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${data.netImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {data.netImpact > 0 ? '+' : ''}{data.netImpact.toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">tCO₂ equivalent</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Financial Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`text-3xl font-bold ${data.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{(Math.abs(data.netProfit) / 1000000).toFixed(1)}M
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{data.netProfit >= 0 ? 'Profit' : 'Loss'}</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button 
                    className="h-20 flex flex-col items-center justify-center space-y-1 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-medium shadow-lg rounded-lg transition-colors cursor-pointer" 
                    onClick={handleTradingPlatform}
                  >
                    <span className="text-2xl">💹</span>
                    <span className="text-sm text-center">Trading Platform</span>
                  </button>
                  
                  <button 
                    className="h-20 flex flex-col items-center justify-center space-y-1 border-2 border-gray-300 hover:border-green-500 hover:bg-green-50 rounded-lg font-medium transition-colors cursor-pointer" 
                    onClick={handleBrowseRegistry}
                  >
                    <span className="text-2xl">🗺️</span>
                    <span className="text-sm text-center">Browse Registry</span>
                  </button>
                  
                  <button 
                    className="h-20 flex flex-col items-center justify-center space-y-1 border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 rounded-lg font-medium transition-colors cursor-pointer" 
                    onClick={handleProfileSettings}
                  >
                    <span className="text-2xl">👤</span>
                    <span className="text-sm text-center">Profile Settings</span>
                  </button>
                  <button 
                    className="h-20 flex flex-col items-center justify-center space-y-1 border-2 border-gray-300 hover:border-purple-500 hover:bg-purple-50 rounded-lg font-medium transition-colors cursor-pointer" 
                    onClick={handleViewAnalytics}
                  >
                    <span className="text-2xl">📈</span>
                    <span className="text-sm text-center">View Analytics</span>
                  </button>
                </div>
                
                
                {/* Additional Quick Actions Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <button 
                    className="h-20 flex flex-col items-center justify-center space-y-1 border-2 border-gray-300 hover:border-green-500 hover:bg-green-50 rounded-lg font-medium transition-colors cursor-pointer" 
                    onClick={handleRegisterProject}
                  >
                    <span className="text-2xl">📝</span>
                    <span className="text-sm text-center">Register Project</span>
                  </button>
                  
                  <button 
                    className="h-20 flex flex-col items-center justify-center space-y-1 border-2 border-gray-300 hover:border-orange-500 hover:bg-orange-50 rounded-lg font-medium transition-colors cursor-pointer" 
                    onClick={() => {
                      // Generate and download a sample report
                      const reportData = {
                        company: data.company,
                        date: new Date().toLocaleDateString(),
                        totalCredits: data.totalCredits,
                        complianceScore: data.complianceScore,
                        netProfit: data.netProfit
                      };
                      const reportText = `Carbon Registry Report\n\nCompany: ${reportData.company}\nReport Date: ${reportData.date}\n\nCarbon Credits: ${reportData.totalCredits}\nCompliance Score: ${reportData.complianceScore}%\nNet Profit: ₹${Math.abs(reportData.netProfit).toLocaleString()}\n\nReport generated successfully! 📄`;
                      
                      // Create and download file
                      const blob = new Blob([reportText], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${data.company.replace(/\s+/g, '_')}_Report_${new Date().toISOString().split('T')[0]}.txt`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                  >
                    <span className="text-2xl">📄</span>
                    <span className="text-sm text-center">Generate Report</span>
                  </button>
                  
                  <button 
                    className="h-20 flex flex-col items-center justify-center space-y-1 border-2 border-gray-300 hover:border-yellow-500 hover:bg-yellow-50 rounded-lg font-medium transition-colors cursor-pointer" 
                    onClick={() => {
                      // Show notifications panel
                      const notifications = [
                        '🚨 Compliance deadline: 30 days remaining',
                        '💰 Credit price alert: Market up 15%',
                        'ℹ️ New regulation update available',
                        '🌱 Credits worth ₹500K expiring soon',
                        '📈 Trading opportunity: High demand detected'
                      ];
                      
                      alert('🔔 Active Notifications:\n\n' + notifications.join('\n\n') + '\n\n✅ All notifications reviewed!');
                    }}
                  >
                    <span className="text-2xl">🔔</span>
                    <span className="text-sm text-center">Notifications</span>
                  </button>
                  
                  <button 
                    className="h-20 flex flex-col items-center justify-center space-y-1 border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 rounded-lg font-medium transition-colors cursor-pointer" 
                    onClick={() => {
                      // Show support options
                      const supportOptions = [
                        '📞 Phone: 1800-CARBON-123 (24/7)',
                        '📧 Email: support@carbonregistry.gov.in',
                        '💬 Live Chat: Available 9 AM - 9 PM',
                        '📚 Knowledge Base: help.carbonregistry.gov.in',
                        '🌐 WhatsApp: +91-9876-543-210'
                      ];
                      
                      alert('💬 Support Center - We are here to help!\n\n' + supportOptions.join('\n\n') + '\n\n🚀 Average response time: 2 minutes');
                    }}
                  >
                    <span className="text-2xl">💬</span>
                    <span className="text-sm text-center">Support</span>
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Credits generated from Solar Project</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-green-600">+{Math.floor(data.generated * 0.3).toLocaleString()}</span>
                      <span className="text-sm text-gray-500">2 days ago</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span>Compliance audit completed</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-500">5 days ago</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Credits sold on marketplace</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-green-600">₹{(data.revenue / 1000).toLocaleString()}K</span>
                      <span className="text-sm text-gray-500">1 week ago</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Credits Tab */}
        {activeTab === 'credits' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Credit Breakdown */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Carbon Credits Portfolio</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-green-800">✅ Generated</span>
                        <span className="text-lg font-bold text-green-600">{data.generated.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-green-200 rounded-full h-1">
                        <div className="bg-green-500 h-1 rounded-full w-3/4"></div>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-blue-800">🛒 Purchased</span>
                        <span className="text-lg font-bold text-blue-600">{data.purchased.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-blue-200 rounded-full h-1">
                        <div className="bg-blue-500 h-1 rounded-full w-2/3"></div>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-purple-800">💰 Sold</span>
                        <span className="text-lg font-bold text-purple-600">{data.sold.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-1">
                        <div className="bg-purple-500 h-1 rounded-full w-1/2"></div>
                      </div>
                    </div>

                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-red-800">❌ Retired</span>
                        <span className="text-lg font-bold text-red-600">{data.retired.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-red-200 rounded-full h-1">
                        <div className="bg-red-500 h-1 rounded-full w-1/3"></div>
                      </div>
                    </div>
                  </div>

                  <div className={`mt-6 p-4 rounded-lg border-2 ${
                    isNegativeCredits ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'
                  }`}>
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${isNegativeCredits ? 'text-red-600' : 'text-green-600'}`}>
                        {data.totalCredits > 0 ? '+' : ''}{data.totalCredits.toLocaleString()}
                      </div>
                      <p className="text-sm text-gray-600">Net Available Credits</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Trading Panel */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Trading Center</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-800">₹1,250</div>
                      <p className="text-sm text-gray-600">Current Market Price</p>
                      <p className="text-xs text-green-600">↗ +2.5% from last week</p>
                    </div>

                    <Button className="w-full h-12">
                      🛒 Buy Credits
                    </Button>
                    <Button variant="outline" className="w-full h-12">
                      💰 Sell Credits
                    </Button>
                    <Button variant="outline" className="w-full h-12">
                      📊 Market Analysis
                    </Button>

                    <div className="pt-4 border-t">
                      <h4 className="font-medium mb-2">Portfolio Value</h4>
                      <div className="text-xl font-bold text-gray-800">
                        ₹{(Math.abs(data.totalCredits) * 1250).toLocaleString()}
                      </div>
                      <p className="text-sm text-gray-600">@ Current market rate</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Environmental Impact Tab */}
        {activeTab === 'impact' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-green-600">🌱 Positive Environmental Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600 mb-2">
                      {data.co2Reduced.toLocaleString()}
                    </div>
                    <p className="text-green-700">Tons CO₂ Reduced</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">💧</span>
                        </div>
                        <div>
                          <p className="font-medium">Water Conservation</p>
                          <p className="text-sm text-gray-600">{data.waterSaved.toLocaleString()} liters saved</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">+{Math.floor(data.waterSaved/10).toLocaleString()}</div>
                        <div className="text-xs text-gray-500">credits</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">♻️</span>
                        </div>
                        <div>
                          <p className="font-medium">Waste Reduction</p>
                          <p className="text-sm text-gray-600">{data.wasteReduced.toLocaleString()} tons processed</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-600">+{Math.floor(data.wasteReduced*2).toLocaleString()}</div>
                        <div className="text-xs text-gray-500">credits</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-red-600">🏭 Environmental Footprint</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-red-600 mb-2">
                      {data.co2Emitted.toLocaleString()}
                    </div>
                    <p className="text-red-700">Tons CO₂ Emitted</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">💨</span>
                        </div>
                        <div>
                          <p className="font-medium">Direct Emissions</p>
                          <p className="text-sm text-gray-600">Scope 1 & 2 emissions</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-red-600">{Math.floor(data.co2Emitted * 0.8).toLocaleString()}</div>
                        <div className="text-xs text-gray-500">tCO₂</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm">🏭</span>
                        </div>
                        <div>
                          <p className="font-medium">Indirect Emissions</p>
                          <p className="text-sm text-gray-600">Supply chain & transport</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-red-600">{Math.floor(data.co2Emitted * 0.2).toLocaleString()}</div>
                        <div className="text-xs text-gray-500">tCO₂</div>
                      </div>
                    </div>
                  </div>

                  <div className={`p-4 rounded-lg border-2 ${
                    data.netImpact >= 0 ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
                  }`}>
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${data.netImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {data.netImpact > 0 ? '+' : ''}{data.netImpact.toLocaleString()}
                      </div>
                      <p className={`text-sm ${data.netImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        Net Environmental Impact (tCO₂)
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Financials Tab */}
        {activeTab === 'financials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">💰 Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  ₹{(data.revenue / 1000000).toFixed(1)}M
                </div>
                <p className="text-sm text-gray-600 mt-1">Carbon credit sales</p>
                <div className="mt-2 flex items-center text-sm text-green-600">
                  <span>📈 +12.5% from last quarter</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">💸 Total Costs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  ₹{(data.costs / 1000000).toFixed(1)}M
                </div>
                <p className="text-sm text-gray-600 mt-1">Compliance & purchases</p>
                <div className="mt-2 flex items-center text-sm text-red-600">
                  <span>📉 +{data.penalties > 0 ? '8.2%' : '2.1%'} from last quarter</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">
                  {data.netProfit >= 0 ? '📈 Net Profit' : '📉 Net Loss'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${data.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{(Math.abs(data.netProfit) / 1000000).toFixed(1)}M
                </div>
                <p className="text-sm text-gray-600 mt-1">Overall P&L</p>
                <div className="mt-2 flex items-center text-sm">
                  <span className={data.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {data.netProfit >= 0 ? '📈' : '📉'} {Math.abs(Math.round((data.netProfit/data.revenue)*100))}% margin
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-gray-600">⚠️ Penalties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  ₹{(data.penalties / 1000000).toFixed(1)}M
                </div>
                <p className="text-sm text-gray-600 mt-1">Compliance penalties</p>
                <div className="mt-2 flex items-center text-sm text-red-600">
                  <span>{data.penalties > 0 ? '🚨 High penalty risk' : '✅ No penalties'}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Compliance Tab */}
        {activeTab === 'compliance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Compliance Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${isLowCompliance ? 'text-orange-600' : 'text-green-600'}`}>
                      {data.complianceScore}%
                    </div>
                    <p className="text-gray-600 mt-2">{data.complianceStatus}</p>
                    <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
                      <div 
                        className={`h-3 rounded-full ${isLowCompliance ? 'bg-orange-500' : 'bg-green-500'}`}
                        style={{ width: `${data.complianceScore}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Last Audit</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">
                      {new Date(data.lastAudit).toLocaleDateString('en-IN')}
                    </div>
                    <p className="text-gray-600 mt-2">Audit Date</p>
                    <Badge className={isLowCompliance ? 'bg-red-100 text-red-800 mt-4' : 'bg-green-100 text-green-800 mt-4'}>
                      {isLowCompliance ? '❌ Issues Found' : '✅ Passed'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">Next Deadline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">
                      {new Date(data.nextDeadline).toLocaleDateString('en-IN')}
                    </div>
                    <p className="text-gray-600 mt-2">Submission Due</p>
                    <p className="text-sm text-orange-600 mt-4">
                      🗓️ {Math.ceil((new Date(data.nextDeadline).getTime() - new Date().getTime()) / (1000 * 3600 * 24))} days remaining
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Compliance Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${data.complianceScore >= 80 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span>Emission Reporting</span>
                    </div>
                    <Badge className={data.complianceScore >= 80 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {data.complianceScore >= 80 ? 'Complete' : 'Pending'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${data.complianceScore >= 70 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span>Carbon Credit Verification</span>
                    </div>
                    <Badge className={data.complianceScore >= 70 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {data.complianceScore >= 70 ? 'Verified' : 'Under Review'}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${data.complianceScore >= 60 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span>Environmental Impact Assessment</span>
                    </div>
                    <Badge className={data.complianceScore >= 60 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                      {data.complianceScore >= 60 ? 'Approved' : 'Action Required'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {data.projects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">{project.name}</CardTitle>
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="font-semibold">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          project.progress >= 70 ? 'bg-green-500' : 
                          project.progress >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-lg font-bold text-green-600">{project.credits}</div>
                        <div className="text-xs text-gray-600">Credits</div>
                      </div>
                      <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="text-lg font-bold text-blue-600">₹{(project.cost/10000000).toFixed(1)}Cr</div>
                        <div className="text-xs text-gray-600">Investment</div>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full mt-4">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
