import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Page, User } from '../App';

interface ViewAnalyticsProps {
  onNavigate: (page: Page) => void;
  onBack: () => void;
  user: User | null;
}

export function ViewAnalytics({ onNavigate, onBack, user }: ViewAnalyticsProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('1M');

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalProjects: 1247,
      activeCredits: 2.4,
      totalValue: 289.5,
      monthlyGrowth: 12.5,
      avgPrice: 1220,
      marketCap: 3.2,
      tradingVolume: 85000,
      priceChange: 2.5
    },
    
    projectDistribution: [
      { type: 'Renewable Energy', count: 561, percentage: 45, color: 'bg-green-500' },
      { type: 'Forestry', count: 374, percentage: 30, color: 'bg-blue-500' },
      { type: 'Energy Efficiency', count: 187, percentage: 15, color: 'bg-yellow-500' },
      { type: 'Waste Management', count: 125, percentage: 10, color: 'bg-purple-500' }
    ],
    
    regionalData: [
      { state: 'Rajasthan', projects: 234, credits: 456000, value: 55.1 },
      { state: 'Gujarat', projects: 198, credits: 378000, value: 46.2 },
      { state: 'Maharashtra', projects: 156, credits: 289000, value: 35.8 },
      { state: 'Tamil Nadu', projects: 143, credits: 267000, value: 32.1 },
      { state: 'Karnataka', projects: 134, credits: 234000, value: 28.9 },
      { state: 'Others', projects: 382, credits: 776000, value: 91.4 }
    ],
    
    marketTrends: {
      prices: [
        { month: 'Jan', price: 1150, volume: 67000 },
        { month: 'Feb', price: 1180, volume: 72000 },
        { month: 'Mar', price: 1165, volume: 69000 },
        { month: 'Apr', price: 1190, volume: 74000 },
        { month: 'May', price: 1205, volume: 78000 },
        { month: 'Jun', price: 1195, volume: 76000 },
        { month: 'Jul', price: 1210, volume: 81000 },
        { month: 'Aug', price: 1225, volume: 83000 },
        { month: 'Sep', price: 1220, volume: 85000 }
      ]
    },
    
    performanceMetrics: {
      registrationTime: { avg: 23, trend: -12 },
      verificationRate: { rate: 89, trend: 5 },
      tradingSuccess: { rate: 94, trend: 8 },
      userSatisfaction: { score: 4.6, trend: 12 }
    },
    
    complianceStats: {
      compliant: 1156,
      nonCompliant: 91,
      underReview: 78,
      expired: 45
    },
    
    topProjects: [
      { name: 'Rajasthan Solar Mega Park', credits: 156000, value: 19.1, growth: 25 },
      { name: 'Gujarat Wind Farm Cluster', credits: 134000, value: 16.4, growth: 18 },
      { name: 'MP Reforestation Initiative', credits: 89000, value: 10.8, growth: 32 },
      { name: 'Karnataka Biogas Network', credits: 67000, value: 8.2, growth: 15 }
    ]
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? '📈' : '📉';
  };

  const getChangeColor = (change: number) => {
    return change >= 0 ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={onBack}>← Back</Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">📊 Analytics Dashboard</h1>
              <p className="text-gray-600">Comprehensive analytics and insights</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Time Range:</span>
              <select 
                className="p-2 border rounded-md text-sm"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <option value="7D">7 Days</option>
                <option value="1M">1 Month</option>
                <option value="3M">3 Months</option>
                <option value="1Y">1 Year</option>
              </select>
            </div>
            <Button variant="outline">
              📥 Export Data
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Tabs */}
        <div className="flex space-x-2 mb-6 bg-white p-1 rounded-lg border">
          {[
            { id: 'overview', label: '📊 Overview' },
            { id: 'projects', label: '🌱 Projects' },
            { id: 'market', label: '💹 Market' },
            { id: 'regional', label: '🗺️ Regional' },
            { id: 'performance', label: '📈 Performance' },
            { id: 'compliance', label: '✅ Compliance' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">{analyticsData.overview.totalProjects.toLocaleString()}</div>
                  <div className="flex items-center mt-1">
                    <span className={`text-sm ${getChangeColor(analyticsData.overview.monthlyGrowth)}`}>
                      {getChangeIcon(analyticsData.overview.monthlyGrowth)} +{analyticsData.overview.monthlyGrowth}% this month
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Active Credits</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">{analyticsData.overview.activeCredits}M</div>
                  <p className="text-sm text-gray-600 mt-1">Million credits in circulation</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Market Value</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">₹{analyticsData.overview.totalValue}Cr</div>
                  <p className="text-sm text-gray-600 mt-1">Total value of active credits</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Average Price</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-900">₹{analyticsData.overview.avgPrice}</div>
                  <div className="flex items-center mt-1">
                    <span className={`text-sm ${getChangeColor(analyticsData.overview.priceChange)}`}>
                      {getChangeIcon(analyticsData.overview.priceChange)} +{analyticsData.overview.priceChange}% today
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>📈 Market Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Market Cap:</span>
                      <span className="font-semibold">₹{analyticsData.overview.marketCap}Cr</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Daily Volume:</span>
                      <span className="font-semibold">{analyticsData.overview.tradingVolume.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active Traders:</span>
                      <span className="font-semibold">2,847</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>🌍 Environmental Impact</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">CO₂ Avoided:</span>
                      <span className="font-semibold text-green-600">4.8M tCO₂</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Trees Planted:</span>
                      <span className="font-semibold text-green-600">2.3M trees</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Clean Energy:</span>
                      <span className="font-semibold text-green-600">1,200 MW</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>⚡ System Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">System Status:</span>
                      <Badge className="bg-green-100 text-green-800">✅ Online</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Uptime:</span>
                      <span className="font-semibold">99.8%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Response Time:</span>
                      <span className="font-semibold">125ms</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            {/* Project Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>🌱 Project Distribution by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.projectDistribution.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded ${item.color}`}></div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium">{item.type}</span>
                          <span className="text-sm text-gray-600">{item.count} projects</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percentage}%` }}></div>
                        </div>
                      </div>
                      <span className="font-semibold text-lg">{item.percentage}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Projects */}
            <Card>
              <CardHeader>
                <CardTitle>🏆 Top Performing Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.topProjects.map((project, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold">{project.name}</h3>
                        <p className="text-sm text-gray-600">{project.credits.toLocaleString()} credits</p>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">₹{project.value}Cr</div>
                        <div className="text-sm text-green-600">+{project.growth}% growth</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Market Tab */}
        {activeTab === 'market' && (
          <div className="space-y-6">
            {/* Price Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>💹 Price Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center text-gray-600">
                    <div className="text-4xl mb-2">📈</div>
                    <p>Price chart visualization would go here</p>
                    <p className="text-sm">Showing price trends over {timeRange}</p>
                  </div>
                </div>
                
                {/* Price Data */}
                <div className="grid grid-cols-3 gap-4">
                  {analyticsData.marketTrends.prices.slice(-3).map((data, index) => (
                    <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-600">{data.month}</div>
                      <div className="text-lg font-bold">₹{data.price}</div>
                      <div className="text-xs text-gray-500">{data.volume.toLocaleString()} vol</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Trading Volume */}
            <Card>
              <CardHeader>
                <CardTitle>📊 Trading Volume Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Volume by Month</h3>
                    <div className="space-y-2">
                      {analyticsData.marketTrends.prices.slice(-5).map((data, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm">{data.month}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-20 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full" 
                                style={{ width: `${(data.volume / 90000) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{data.volume.toLocaleString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Market Insights</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="font-medium text-green-800">🔥 High Demand</div>
                        <div className="text-sm text-green-700">Renewable energy credits seeing 25% increase</div>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="font-medium text-blue-800">📈 Price Stability</div>
                        <div className="text-sm text-blue-700">Market showing low volatility this quarter</div>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <div className="font-medium text-yellow-800">⚡ New Regulations</div>
                        <div className="text-sm text-yellow-700">Updated compliance rules effective next month</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Regional Tab */}
        {activeTab === 'regional' && (
          <Card>
            <CardHeader>
              <CardTitle>🗺️ Regional Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">State</th>
                      <th className="text-left p-3">Projects</th>
                      <th className="text-left p-3">Credits</th>
                      <th className="text-left p-3">Value (₹Cr)</th>
                      <th className="text-left p-3">Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analyticsData.regionalData.map((region, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium">{region.state}</td>
                        <td className="p-3">{region.projects}</td>
                        <td className="p-3">{region.credits.toLocaleString()}</td>
                        <td className="p-3">₹{region.value}</td>
                        <td className="p-3">
                          <div className="flex items-center space-x-2">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-500 h-2 rounded-full" 
                                style={{ width: `${(region.projects / 234) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm">{((region.projects / 1247) * 100).toFixed(1)}%</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Performance Tab */}
        {activeTab === 'performance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(analyticsData.performanceMetrics).map(([key, metric]) => (
              <Card key={key}>
                <CardHeader>
                  <CardTitle className="capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900 mb-2">
                      {'rate' in metric || 'score' in metric ? 
                        ('rate' in metric ? `${metric.rate}%` : `${metric.score}/5`) :
                        `${metric.avg} days`
                      }
                    </div>
                    <div className={`text-sm ${getChangeColor(metric.trend)}`}>
                      {getChangeIcon(metric.trend)} {Math.abs(metric.trend)}% vs last month
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Compliance Tab */}
        {activeTab === 'compliance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="text-green-800">✅ Compliant</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">{analyticsData.complianceStats.compliant}</div>
                  <p className="text-sm text-green-700">Projects in good standing</p>
                </CardContent>
              </Card>

              <Card className="border-red-200 bg-red-50">
                <CardHeader>
                  <CardTitle className="text-red-800">❌ Non-Compliant</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600">{analyticsData.complianceStats.nonCompliant}</div>
                  <p className="text-sm text-red-700">Projects requiring attention</p>
                </CardContent>
              </Card>

              <Card className="border-yellow-200 bg-yellow-50">
                <CardHeader>
                  <CardTitle className="text-yellow-800">⏳ Under Review</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-600">{analyticsData.complianceStats.underReview}</div>
                  <p className="text-sm text-yellow-700">Projects being reviewed</p>
                </CardContent>
              </Card>

              <Card className="border-gray-200 bg-gray-50">
                <CardHeader>
                  <CardTitle className="text-gray-800">⚠️ Expired</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-gray-600">{analyticsData.complianceStats.expired}</div>
                  <p className="text-sm text-gray-700">Expired registrations</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>📊 Compliance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-green-600">
                    {((analyticsData.complianceStats.compliant / 
                       (analyticsData.complianceStats.compliant + 
                        analyticsData.complianceStats.nonCompliant + 
                        analyticsData.complianceStats.underReview + 
                        analyticsData.complianceStats.expired)) * 100).toFixed(1)}%
                  </div>
                  <p className="text-gray-600">Overall Compliance Rate</p>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-medium text-green-800 mb-2">✅ Compliant Projects</h3>
                    <p className="text-sm text-green-700">Projects meeting all regulatory requirements and maintaining good standing.</p>
                  </div>
                  
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h3 className="font-medium text-red-800 mb-2">❌ Non-Compliant Projects</h3>
                    <p className="text-sm text-red-700">Projects requiring immediate attention to meet compliance standards.</p>
                  </div>
                  
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h3 className="font-medium text-yellow-800 mb-2">⏳ Under Review</h3>
                    <p className="text-sm text-yellow-700">Projects currently undergoing compliance verification process.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
