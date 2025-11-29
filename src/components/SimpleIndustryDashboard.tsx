import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Page, User } from '../App';

interface SimpleIndustryDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  user: User | null;
}

export function SimpleIndustryDashboard({ onNavigate, onLogout, user }: SimpleIndustryDashboardProps) {
  const [activeSection, setActiveSection] = useState('overview');
  const [industryData, setIndustryData] = useState<any>(null);

  useEffect(() => {
    console.log('🏭 Industry Dashboard Loading...');
    console.log('👤 User data:', user);
    
    // Create demo industry data based on user email
    const demoData = {
      companyName: user?.email?.includes('coal') ? 'Coal Power Industries Ltd' : 'Demo Steel Industries Pvt Ltd',
      sector: user?.email?.includes('coal') ? 'Energy' : 'Manufacturing',
      location: user?.email?.includes('coal') ? 'Mumbai, Maharashtra' : 'New Delhi, Delhi',
      email: user?.email || 'demo@industry.com',
      
      // Credits
      generatedCredits: user?.email?.includes('coal') ? 800 : 3500,
      soldCredits: user?.email?.includes('coal') ? 200 : 1850,
      purchasedCredits: user?.email?.includes('coal') ? 3800 : 400,
      retiredCredits: user?.email?.includes('coal') ? 600 : 800,
      availableCredits: user?.email?.includes('coal') ? -2800 : 1250,
      
      // Positive & Negative Impact
      positiveCredits: {
        co2Reduction: user?.email?.includes('coal') ? 1200 : 4500,
        renewableEnergy: user?.email?.includes('coal') ? 300 : 2800,
        greenProjects: user?.email?.includes('coal') ? 500 : 3200,
        total: user?.email?.includes('coal') ? 2000 : 10500
      },
      negativeCredits: {
        emissions: user?.email?.includes('coal') ? 12400 : 5400,
        pollutionFootprint: user?.email?.includes('coal') ? 2400 : 800,
        total: user?.email?.includes('coal') ? 14800 : 6200
      },
      netImpact: user?.email?.includes('coal') ? -12800 : 4300,
      
      // Financials
      profitFromCredits: user?.email?.includes('coal') ? 240000 : 2220000,
      lossFromPenalties: user?.email?.includes('coal') ? 1680000 : 120000,
      netProfit: user?.email?.includes('coal') ? -1440000 : 2100000,
      tradingRevenue: user?.email?.includes('coal') ? 300000 : 1500000,
      
      // Partner Companies
      partners: [
        { name: 'Green Verify Solutions', type: 'Verification', status: 'Active' },
        { name: 'Carbon Trading Hub', type: 'Trading Partner', status: 'Active' },
        { name: 'EcoAudit India', type: 'Compliance', status: 'Active' }
      ],
      
      // Projects
      projects: [
        { name: user?.email?.includes('coal') ? 'Solar Installation' : 'Heat Recovery', credits: user?.email?.includes('coal') ? 400 : 1200, status: 'Active' },
        { name: user?.email?.includes('coal') ? 'Emission Control' : 'Green Manufacturing', credits: user?.email?.includes('coal') ? 300 : 800, status: 'In Progress' }
      ]
    };
    
    setIndustryData(demoData);
    console.log('✅ Industry data set:', demoData);
  }, [user]);

  if (!industryData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  const creditStatus = industryData.availableCredits >= 0 ? 'positive' : 'negative';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                🏭 {industryData.companyName}
              </h1>
              <p className="text-gray-600">{industryData.sector} • {industryData.location}</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className={creditStatus === 'positive' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                {creditStatus === 'positive' ? 'Credit Positive' : 'Credit Negative'}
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
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Navigation */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-white p-1 rounded-lg border">
            {['overview', 'credits', 'impact', 'financials', 'partners', 'projects'].map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`px-6 py-2 rounded-md transition-all ${
                  activeSection === section 
                    ? 'bg-green-600 text-white' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Section */}
        {activeSection === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={creditStatus === 'positive' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Available Credits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${creditStatus === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                  {industryData.availableCredits > 0 ? '+' : ''}{industryData.availableCredits.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 mt-1">Carbon Credits</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Net Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${industryData.netImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {industryData.netImpact > 0 ? '+' : ''}{industryData.netImpact.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 mt-1">Environmental Impact</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${industryData.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{Math.abs(industryData.netProfit).toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 mt-1">{industryData.netProfit >= 0 ? 'Profit' : 'Loss'}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">
                  {industryData.projects.length}
                </div>
                <p className="text-sm text-gray-600 mt-1">Green Projects</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Credits Section */}
        {activeSection === 'credits' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Carbon Credits Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span>✅ Generated Credits</span>
                    <span className="font-bold text-green-600">{industryData.generatedCredits.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span>💰 Sold Credits</span>
                    <span className="font-bold text-blue-600">{industryData.soldCredits.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span>🛒 Purchased Credits</span>
                    <span className="font-bold text-orange-600">{industryData.purchasedCredits.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span>❌ Retired Credits</span>
                    <span className="font-bold text-red-600">{industryData.retiredCredits.toLocaleString()}</span>
                  </div>
                  <div className={`flex justify-between items-center p-4 rounded-lg border-2 ${
                    creditStatus === 'positive' ? 'bg-green-100 border-green-300' : 'bg-red-100 border-red-300'
                  }`}>
                    <span className="font-medium">Available Balance</span>
                    <span className={`font-bold text-xl ${creditStatus === 'positive' ? 'text-green-700' : 'text-red-700'}`}>
                      {industryData.availableCredits > 0 ? '+' : ''}{industryData.availableCredits.toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Trading Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Button className="h-16 flex flex-col">
                    <span className="text-2xl mb-1">🛒</span>
                    <span className="text-sm">Buy Credits</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col">
                    <span className="text-2xl mb-1">💰</span>
                    <span className="text-sm">Sell Credits</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col">
                    <span className="text-2xl mb-1">🌍</span>
                    <span className="text-sm">Marketplace</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col">
                    <span className="text-2xl mb-1">📊</span>
                    <span className="text-sm">Analytics</span>
                  </Button>
                </div>
                
                <div className="p-4 bg-gray-100 rounded-lg">
                  <h4 className="font-medium mb-2">Market Value</h4>
                  <div className="text-2xl font-bold text-gray-800">
                    ₹{(Math.abs(industryData.availableCredits) * 1200).toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-600">@ ₹1,200 per credit</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Impact Section */}
        {activeSection === 'impact' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">🌱 Positive Environmental Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">CO₂ Reduction</p>
                      <p className="text-sm text-gray-600">Direct emission cuts</p>
                    </div>
                    <span className="text-xl font-bold text-green-600">
                      {industryData.positiveCredits.co2Reduction.toLocaleString()} tCO₂
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">Renewable Energy</p>
                      <p className="text-sm text-gray-600">Clean energy adoption</p>
                    </div>
                    <span className="text-xl font-bold text-green-600">
                      {industryData.positiveCredits.renewableEnergy.toLocaleString()} credits
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium">Green Projects</p>
                      <p className="text-sm text-gray-600">Sustainability initiatives</p>
                    </div>
                    <span className="text-xl font-bold text-green-600">
                      {industryData.positiveCredits.greenProjects.toLocaleString()} credits
                    </span>
                  </div>
                  
                  <div className="p-4 bg-green-100 rounded-lg border-2 border-green-300">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-700">
                        +{industryData.positiveCredits.total.toLocaleString()}
                      </div>
                      <p className="text-green-600">Total Positive Impact</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">🏭 Environmental Footprint</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <div>
                      <p className="font-medium">Total Emissions</p>
                      <p className="text-sm text-gray-600">All scope emissions</p>
                    </div>
                    <span className="text-xl font-bold text-red-600">
                      {industryData.negativeCredits.emissions.toLocaleString()} tCO₂
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <div>
                      <p className="font-medium">Pollution Footprint</p>
                      <p className="text-sm text-gray-600">Other environmental impact</p>
                    </div>
                    <span className="text-xl font-bold text-red-600">
                      {industryData.negativeCredits.pollutionFootprint.toLocaleString()} units
                    </span>
                  </div>
                  
                  <div className="p-4 bg-red-100 rounded-lg border-2 border-red-300">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-700">
                        -{industryData.negativeCredits.total.toLocaleString()}
                      </div>
                      <p className="text-red-600">Total Environmental Debt</p>
                    </div>
                  </div>
                  
                  <div className={`p-4 rounded-lg border-2 ${
                    industryData.netImpact >= 0 
                      ? 'bg-green-100 border-green-300' 
                      : 'bg-red-100 border-red-300'
                  }`}>
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${
                        industryData.netImpact >= 0 ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {industryData.netImpact > 0 ? '+' : ''}{industryData.netImpact.toLocaleString()}
                      </div>
                      <p className={industryData.netImpact >= 0 ? 'text-green-600' : 'text-red-600'}>
                        Net Environmental Impact
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Financials Section */}
        {activeSection === 'financials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">💰 Credit Profits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  ₹{industryData.profitFromCredits.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 mt-1">From selling carbon credits</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">📉 Penalties & Losses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  ₹{industryData.lossFromPenalties.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 mt-1">Compliance costs & penalties</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className={industryData.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {industryData.netProfit >= 0 ? '📈 Net Profit' : '📉 Net Loss'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${industryData.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{Math.abs(industryData.netProfit).toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 mt-1">Overall carbon trading P&L</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-blue-600">🔄 Trading Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  ₹{industryData.tradingRevenue.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600 mt-1">From carbon credit trading</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Partners Section */}
        {activeSection === 'partners' && (
          <Card>
            <CardHeader>
              <CardTitle>🤝 Partner Companies & Collaborations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {industryData.partners.map((partner: any, index: number) => (
                  <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{partner.name}</h3>
                      <Badge className="bg-green-100 text-green-800">{partner.status}</Badge>
                    </div>
                    <p className="text-gray-600 text-sm">{partner.type}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Projects Section */}
        {activeSection === 'projects' && (
          <Card>
            <CardHeader>
              <CardTitle>🚀 Green Projects & Initiatives</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {industryData.projects.map((project: any, index: number) => (
                  <div key={index} className="p-6 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-lg">{project.name}</h3>
                      <Badge className={project.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                        {project.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Credits Generated:</span>
                        <span className="font-medium">{project.credits.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: project.status === 'Active' ? '75%' : '45%' }}></div>
                      </div>
                      <p className="text-sm text-gray-600">Progress: {project.status === 'Active' ? '75%' : '45%'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
