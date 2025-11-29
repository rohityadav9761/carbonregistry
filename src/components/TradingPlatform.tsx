import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Page, User } from '../App';

interface TradingPlatformProps {
  onNavigate: (page: Page) => void;
  onBack: () => void;
  user: User | null;
}

export function TradingPlatform({ onNavigate, onBack, user }: TradingPlatformProps) {
  const [activeTab, setActiveTab] = useState('marketplace');
  const [buyQuantity, setBuyQuantity] = useState('100');
  const [sellQuantity, setSellQuantity] = useState('50');
  const [selectedCredit, setSelectedCredit] = useState<any>(null);

  // Mock market data
  const marketCredits = [
    {
      id: 1,
      projectName: 'Rajasthan Solar Park Phase III',
      location: 'Rajasthan',
      type: 'Renewable Energy',
      price: 1250,
      available: 15000,
      vintage: '2024',
      verifier: 'Gold Standard',
      seller: 'Adani Green Energy',
      rating: 'AAA',
      co2Reduction: '25,000 tCO₂'
    },
    {
      id: 2,
      projectName: 'Karnataka Wind Farm Project',
      location: 'Karnataka',
      type: 'Wind Energy',
      price: 1180,
      available: 8500,
      vintage: '2023',
      verifier: 'VCS',
      seller: 'Suzlon Energy',
      rating: 'AA+',
      co2Reduction: '18,500 tCO₂'
    },
    {
      id: 3,
      projectName: 'Odisha Reforestation Initiative',
      location: 'Odisha',
      type: 'Forestry',
      price: 980,
      available: 12000,
      vintage: '2024',
      verifier: 'CDM',
      seller: 'Green India Foundation',
      rating: 'AA',
      co2Reduction: '32,000 tCO₂'
    },
    {
      id: 4,
      projectName: 'Tamil Nadu Biogas Project',
      location: 'Tamil Nadu',
      type: 'Waste Management',
      price: 1350,
      available: 6800,
      vintage: '2024',
      verifier: 'Gold Standard',
      seller: 'Bio-Energy Corp',
      rating: 'AAA',
      co2Reduction: '15,200 tCO₂'
    }
  ];

  const myListings = [
    {
      id: 5,
      projectName: 'My Solar Installation Credits',
      type: 'Renewable Energy',
      price: 1200,
      quantity: 500,
      status: 'Active',
      listedDate: '2024-09-10'
    },
    {
      id: 6,
      projectName: 'Energy Efficiency Credits',
      type: 'Energy Efficiency',
      price: 1100,
      quantity: 300,
      status: 'Pending',
      listedDate: '2024-09-15'
    }
  ];

  const tradeHistory = [
    {
      id: 1,
      type: 'Buy',
      project: 'Gujarat Solar Farm',
      quantity: 200,
      price: 1220,
      date: '2024-09-12',
      status: 'Completed'
    },
    {
      id: 2,
      type: 'Sell',
      project: 'Wind Energy Credits',
      quantity: 150,
      price: 1180,
      date: '2024-09-08',
      status: 'Completed'
    },
    {
      id: 3,
      type: 'Buy',
      project: 'Forestry Credits',
      quantity: 100,
      price: 950,
      date: '2024-09-05',
      status: 'Completed'
    }
  ];

  const handleBuy = (credit: any) => {
    const total = parseInt(buyQuantity) * credit.price;
    if (confirm(`Confirm Purchase:\n\nProject: ${credit.projectName}\nQuantity: ${buyQuantity} credits\nPrice: ₹${credit.price} per credit\nTotal: ₹${total.toLocaleString()}\n\nProceed with purchase?`)) {
      alert(`✅ Purchase Successful!\n\n${buyQuantity} credits from ${credit.projectName}\nTotal Amount: ₹${total.toLocaleString()}\n\nTransaction ID: TXN${Date.now()}\nCredits will be transferred to your account within 24 hours.`);
      setBuyQuantity('100');
    }
  };

  const handleSell = () => {
    const price = 1150; // Current market price
    const total = parseInt(sellQuantity) * price;
    if (confirm(`List Credits for Sale:\n\nQuantity: ${sellQuantity} credits\nPrice: Rs.${price} per credit\nTotal Value: Rs.${total.toLocaleString()}\n\nList these credits?`)) {
      alert(`✅ Credits Listed Successfully!\n\n${sellQuantity} credits listed for sale\nPrice: Rs.${price} per credit\n\nListing ID: LST${Date.now()}\nCredits are now available in the marketplace.`);
      setSellQuantity('50');
    }
  };

  const handleViewAnalytics = () => {
    alert('📊 Trading Analytics\n\n📈 Performance Metrics:\n• Total Trades: 47\n• Success Rate: 94%\n• Average Profit: Rs.15,200\n• Best Month: September 2024\n\n💹 Market Analysis:\n• Current Trend: Bullish\n• Price Volatility: Low\n• Volume: High\n• Recommendation: BUY');
  };

  const handleTradingHistory = () => {
    setActiveTab('history');
  };

  const handleMarketTrends = () => {
    alert('💹 Market Trends\n\n📈 Current Market:\n• Price: Rs.1,220 (+2.5%)\n• Volume: 15,400 credits\n• Trend: Upward\n• Support Level: Rs.1,180\n\n🔍 Weekly Forecast:\n• Expected Range: Rs.1,200 - Rs.1,280\n• Major Events: Climate Summit\n• Recommendation: HOLD/BUY');
  };

  const handleSettings = () => {
    alert('⚙️ Trading Settings\n\n📊 Available Options:\n• Auto-Trading Rules\n• Price Alerts\n• Risk Management\n• API Integration\n• Notification Preferences\n• Trading Limits\n\n🔍 Use the main Profile Settings to configure these options.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={onBack}>← Back</Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">💹 Carbon Credit Trading Platform</h1>
              <p className="text-gray-600">Buy, sell, and trade verified carbon credits</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-600">Current Market Price</div>
              <div className="text-xl font-bold text-green-600">₹1,220</div>
              <div className="text-xs text-green-600">↗ +2.5% today</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Tabs */}
        <div className="flex space-x-2 mb-6 bg-white p-1 rounded-lg border">
          {[
            { id: 'marketplace', label: '🛒 Marketplace' },
            { id: 'sell', label: '💰 Sell Credits' },
            { id: 'portfolio', label: '📊 My Portfolio' },
            { id: 'history', label: '📈 Trade History' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Marketplace Tab */}
        {activeTab === 'marketplace' && (
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>⚡ Quick Actions</CardTitle>
                <p className="text-sm text-gray-600">Common tasks and shortcuts</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button className="h-16 flex flex-col justify-center" onClick={handleViewAnalytics}>
                    <span className="text-xl mb-1">📊</span>
                    <span className="text-sm">View Analytics</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleTradingHistory}>
                    <span className="text-xl mb-1">📋</span>
                    <span className="text-sm">Trading History</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleMarketTrends}>
                    <span className="text-xl mb-1">💹</span>
                    <span className="text-sm">Market Trends</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleSettings}>
                    <span className="text-xl mb-1">⚙️</span>
                    <span className="text-sm">Settings</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Buy Panel */}
            <Card>
              <CardHeader>
                <CardTitle>🚀 Quick Buy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <Input
                    type="number"
                    placeholder="Quantity"
                    value={buyQuantity}
                    onChange={(e) => setBuyQuantity(e.target.value)}
                    className="w-32"
                  />
                  <span className="text-gray-600">credits at market price</span>
                  <div className="text-lg font-bold">Rs.{(parseInt(buyQuantity || '0') * 1220).toLocaleString()}</div>
                  <Button 
                    onClick={() => handleBuy({ projectName: 'Market Order', price: 1220 })}
                    disabled={!buyQuantity || parseInt(buyQuantity) <= 0}
                  >
                    Buy Now
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Available Credits */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {marketCredits.map((credit) => (
                <Card key={credit.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{credit.projectName}</CardTitle>
                        <p className="text-sm text-gray-600">{credit.location} • {credit.type}</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">{credit.rating}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-xl text-green-600">₹{credit.price}</span>
                        <span className="text-sm text-gray-600">per credit</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Available:</span>
                          <div className="font-semibold">{credit.available.toLocaleString()}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Vintage:</span>
                          <div className="font-semibold">{credit.vintage}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Verifier:</span>
                          <div className="font-semibold">{credit.verifier}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">CO₂ Impact:</span>
                          <div className="font-semibold text-green-600">{credit.co2Reduction}</div>
                        </div>
                      </div>
                      
                      <div className="pt-3 border-t">
                        <div className="flex items-center space-x-2 mb-3">
                          <Input
                            type="number"
                            placeholder="Qty"
                            value={buyQuantity}
                            onChange={(e) => setBuyQuantity(e.target.value)}
                            className="w-24 h-8"
                          />
                          <Button 
                            onClick={() => handleBuy(credit)}
                            className="h-8"
                            disabled={!buyQuantity || parseInt(buyQuantity) <= 0}
                          >
                            Buy
                          </Button>
                          <Button variant="outline" className="h-8" onClick={() => setSelectedCredit(credit)}>
                            Details
                          </Button>
                        </div>
                        <p className="text-xs text-gray-500">Seller: {credit.seller}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Sell Credits Tab */}
        {activeTab === 'sell' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>💰 Sell Your Credits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Quantity</label>
                      <Input
                        type="number"
                        placeholder="Number of credits"
                        value={sellQuantity}
                        onChange={(e) => setSellQuantity(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Price per Credit</label>
                      <Input
                        type="number"
                        placeholder="₹1150"
                        defaultValue="1150"
                      />
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span>Total Value:</span>
                      <span className="text-xl font-bold text-green-600">
                        ₹{(parseInt(sellQuantity || '0') * 1150).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      Platform fee (2%): ₹{((parseInt(sellQuantity || '0') * 1150) * 0.02).toLocaleString()}
                    </div>
                  </div>
                  
                  <Button 
                    onClick={handleSell}
                    className="w-full"
                    disabled={!sellQuantity || parseInt(sellQuantity) <= 0}
                  >
                    List Credits for Sale
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* My Active Listings */}
            <Card>
              <CardHeader>
                <CardTitle>📋 My Active Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myListings.map((listing) => (
                    <div key={listing.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{listing.projectName}</h3>
                          <p className="text-sm text-gray-600">{listing.type}</p>
                        </div>
                        <Badge className={
                          listing.status === 'Active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }>
                          {listing.status}
                        </Badge>
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Quantity:</span>
                          <div className="font-semibold">{listing.quantity}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Price:</span>
                          <div className="font-semibold">₹{listing.price}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Listed:</span>
                          <div className="font-semibold">{new Date(listing.listedDate).toLocaleDateString()}</div>
                        </div>
                      </div>
                      <div className="mt-3 flex space-x-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Remove</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Portfolio Tab */}
        {activeTab === 'portfolio' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>💼 Portfolio Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">2,450</div>
                    <div className="text-sm text-gray-600">Total Credits Owned</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">₹29.8L</div>
                    <div className="text-sm text-gray-600">Portfolio Value</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">+12.5%</div>
                    <div className="text-sm text-gray-600">30-day Performance</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>📊 Holdings Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-semibold">Renewable Energy Credits</div>
                      <div className="text-sm text-gray-600">1,200 credits • 49%</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">₹14.6L</div>
                      <div className="text-sm text-green-600">+8.2%</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-semibold">Forestry Credits</div>
                      <div className="text-sm text-gray-600">800 credits • 33%</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">₹9.8L</div>
                      <div className="text-sm text-green-600">+15.1%</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-semibold">Energy Efficiency Credits</div>
                      <div className="text-sm text-gray-600">450 credits • 18%</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">₹5.4L</div>
                      <div className="text-sm text-red-600">-2.1%</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Trade History Tab */}
        {activeTab === 'history' && (
          <Card>
            <CardHeader>
              <CardTitle>📈 Trade History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Type</th>
                      <th className="text-left p-3">Project</th>
                      <th className="text-left p-3">Quantity</th>
                      <th className="text-left p-3">Price</th>
                      <th className="text-left p-3">Total</th>
                      <th className="text-left p-3">Date</th>
                      <th className="text-left p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tradeHistory.map((trade) => (
                      <tr key={trade.id} className="border-b hover:bg-gray-50">
                        <td className="p-3">
                          <Badge className={
                            trade.type === 'Buy' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-100 text-blue-800'
                          }>
                            {trade.type === 'Buy' ? '🛒' : '💰'} {trade.type}
                          </Badge>
                        </td>
                        <td className="p-3 font-medium">{trade.project}</td>
                        <td className="p-3">{trade.quantity}</td>
                        <td className="p-3">₹{trade.price}</td>
                        <td className="p-3 font-semibold">₹{(trade.quantity * trade.price).toLocaleString()}</td>
                        <td className="p-3">{new Date(trade.date).toLocaleDateString()}</td>
                        <td className="p-3">
                          <Badge className="bg-green-100 text-green-800">✅ {trade.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
