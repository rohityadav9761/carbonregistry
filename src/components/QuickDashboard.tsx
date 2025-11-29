import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Page, User } from '../App';

interface QuickDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  user: User | null;
}

export function QuickDashboard({ onNavigate, onLogout, user }: QuickDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Create dynamic data based on user
  const getDashboardData = () => {
    const isCoal = user?.email?.includes('coal') || false;
    
    return {
      company: isCoal ? 'Coal Power Ltd' : 'Green Steel Industries',
      sector: isCoal ? 'Energy' : 'Manufacturing',
      location: isCoal ? 'Mumbai' : 'Delhi',
      
      // Credits
      available: isCoal ? -2800 : 1250,
      generated: isCoal ? 800 : 3500,
      sold: isCoal ? 200 : 1850,
      purchased: isCoal ? 3800 : 400,
      retired: isCoal ? 600 : 800,
      
      // Impact
      positive: isCoal ? 2000 : 10500,
      negative: isCoal ? 14800 : 6200,
      netImpact: isCoal ? -12800 : 4300,
      
      // Financial
      profit: isCoal ? 240000 : 2220000,
      loss: isCoal ? 1680000 : 120000,
      netProfit: isCoal ? -1440000 : 2100000,
      
      // Projects
      projects: isCoal ? 2 : 3,
      partners: 3
    };
  };

  const data = getDashboardData();
  const isPositive = data.available >= 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">🏭 {data.company}</h1>
            <p className="text-gray-600">{data.sector} • {data.location}</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge className={isPositive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
              {isPositive ? '✅ Credit Positive' : '❌ Credit Negative'}
            </Badge>
            <Button variant="outline" onClick={() => onNavigate('landing')}>🏠 Home</Button>
            <Button variant="ghost" onClick={onLogout}>🚪 Logout</Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Tabs */}
        <div className="flex space-x-2 mb-6 bg-white p-1 rounded-lg border">
          {['overview', 'credits', 'impact', 'financials', 'projects'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-md transition-all capitalize ${
                activeTab === tab 
                  ? 'bg-green-600 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className={isPositive ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
              <CardHeader><CardTitle className="text-sm">Available Credits</CardTitle></CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {data.available > 0 ? '+' : ''}{data.available.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Carbon Credits</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader><CardTitle className="text-sm">Net Impact</CardTitle></CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${data.netImpact >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {data.netImpact > 0 ? '+' : ''}{data.netImpact.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Environmental Score</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader><CardTitle className="text-sm">Net P&L</CardTitle></CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold ${data.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{Math.abs(data.netProfit).toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">{data.netProfit >= 0 ? 'Profit' : 'Loss'}</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader><CardTitle className="text-sm">Active Projects</CardTitle></CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600">{data.projects}</div>
                <p className="text-sm text-gray-600">Green Initiatives</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Credits */}
        {activeTab === 'credits' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle>Credit Breakdown</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between p-3 bg-green-50 rounded-lg">
                    <span>✅ Generated</span>
                    <span className="font-bold text-green-600">{data.generated.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-blue-50 rounded-lg">
                    <span>💰 Sold</span>
                    <span className="font-bold text-blue-600">{data.sold.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-orange-50 rounded-lg">
                    <span>🛒 Purchased</span>
                    <span className="font-bold text-orange-600">{data.purchased.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-3 bg-red-50 rounded-lg">
                    <span>❌ Retired</span>
                    <span className="font-bold text-red-600">{data.retired.toLocaleString()}</span>
                  </div>
                  <div className={`flex justify-between p-4 rounded-lg border-2 ${
                    isPositive ? 'bg-green-100 border-green-300' : 'bg-red-100 border-red-300'
                  }`}>
                    <span className="font-medium">💼 Available</span>
                    <span className={`font-bold text-xl ${isPositive ? 'text-green-700' : 'text-red-700'}`}>
                      {data.available > 0 ? '+' : ''}{data.available.toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader><CardTitle>Trading Actions</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Button className="h-16 flex flex-col">
                    <span className="text-2xl mb-1">🛒</span>
                    <span>Buy Credits</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col">
                    <span className="text-2xl mb-1">💰</span>
                    <span>Sell Credits</span>
                  </Button>
                </div>
                <div className="p-4 bg-gray-100 rounded-lg text-center">
                  <h4 className="font-medium mb-2">Market Value</h4>
                  <div className="text-2xl font-bold">
                    ₹{(Math.abs(data.available) * 1200).toLocaleString()}
                  </div>
                  <p className="text-sm text-gray-600">@ ₹1,200 per credit</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Impact */}
        {activeTab === 'impact' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">🌱 Positive Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center p-6">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    +{data.positive.toLocaleString()}
                  </div>
                  <p className="text-green-700">Total Positive Credits</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>🌍 CO₂ Reduction</span>
                      <span>{Math.floor(data.positive * 0.6).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>⚡ Renewable Energy</span>
                      <span>{Math.floor(data.positive * 0.3).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>🌿 Green Projects</span>
                      <span>{Math.floor(data.positive * 0.1).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">🏭 Environmental Debt</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center p-6">
                  <div className="text-4xl font-bold text-red-600 mb-2">
                    -{data.negative.toLocaleString()}
                  </div>
                  <p className="text-red-700">Total Negative Impact</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>💨 Total Emissions</span>
                      <span>{Math.floor(data.negative * 0.8).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>🏭 Pollution</span>
                      <span>{Math.floor(data.negative * 0.2).toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className={`mt-6 p-4 rounded-lg border-2 ${
                    data.netImpact >= 0 
                      ? 'bg-green-100 border-green-300' 
                      : 'bg-red-100 border-red-300'
                  }`}>
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${
                        data.netImpact >= 0 ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {data.netImpact > 0 ? '+' : ''}{data.netImpact.toLocaleString()}
                      </div>
                      <p className={data.netImpact >= 0 ? 'text-green-600' : 'text-red-600'}>
                        Net Environmental Impact
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Financials */}
        {activeTab === 'financials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader><CardTitle className="text-green-600">💰 Revenue</CardTitle></CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  ₹{data.profit.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Credit Sales</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader><CardTitle className="text-red-600">📉 Costs</CardTitle></CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  ₹{data.loss.toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Penalties & Purchases</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className={data.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {data.netProfit >= 0 ? '📈 Profit' : '📉 Loss'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${data.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{Math.abs(data.netProfit).toLocaleString()}
                </div>
                <p className="text-sm text-gray-600">Net P&L</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader><CardTitle className="text-blue-600">💹 ROI</CardTitle></CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {data.netProfit >= 0 ? '+' : '-'}{Math.abs(Math.round((data.netProfit/data.loss) * 100))}%
                </div>
                <p className="text-sm text-gray-600">Return on Investment</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Projects */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader><CardTitle>🌞 Solar Installation</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Credits:</span>
                    <span className="font-bold">{Math.floor(data.generated * 0.4).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full w-3/4"></div>
                  </div>
                  <p className="text-sm text-gray-600">Progress: 75%</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader><CardTitle>♻️ Waste Management</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge className="bg-yellow-100 text-yellow-800">In Progress</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Credits:</span>
                    <span className="font-bold">{Math.floor(data.generated * 0.3).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full w-1/2"></div>
                  </div>
                  <p className="text-sm text-gray-600">Progress: 50%</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader><CardTitle>🌿 Green Manufacturing</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge className="bg-blue-100 text-blue-800">Planning</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Expected Credits:</span>
                    <span className="font-bold">{Math.floor(data.generated * 0.3).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full w-1/4"></div>
                  </div>
                  <p className="text-sm text-gray-600">Progress: 25%</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
