import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { 
  BarChart3, TrendingUp, Download, Calendar, Target, DollarSign, 
  Globe, Users, Zap, TreePine, Building, ArrowUp, ArrowDown 
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

interface AdvancedAnalyticsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdvancedAnalytics({ isOpen, onClose }: AdvancedAnalyticsProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState('12months');
  const [selectedMetric, setSelectedMetric] = useState('credits');

  const timeRanges = [
    { value: '3months', label: 'Last 3 Months' },
    { value: '6months', label: 'Last 6 Months' },
    { value: '12months', label: 'Last 12 Months' },
    { value: '2years', label: 'Last 2 Years' },
  ];

  const creditsTrendData = [
    { month: 'Jan', generated: 850, traded: 320, retired: 180, revenue: 12400 },
    { month: 'Feb', generated: 920, traded: 380, retired: 220, revenue: 14800 },
    { month: 'Mar', generated: 1050, traded: 450, retired: 280, revenue: 17200 },
    { month: 'Apr', generated: 1180, traded: 520, retired: 320, revenue: 19800 },
    { month: 'May', generated: 1280, traded: 580, retired: 380, revenue: 22100 },
    { month: 'Jun', generated: 1420, traded: 650, retired: 420, revenue: 24700 },
    { month: 'Jul', generated: 1350, traded: 610, retired: 390, revenue: 23200 },
    { month: 'Aug', generated: 1480, traded: 680, retired: 440, revenue: 25900 },
    { month: 'Sep', generated: 1580, traded: 720, retired: 480, revenue: 27400 },
    { month: 'Oct', generated: 1620, traded: 740, retired: 500, revenue: 28200 },
    { month: 'Nov', generated: 1750, traded: 820, retired: 550, revenue: 31800 },
    { month: 'Dec', generated: 1850, traded: 890, retired: 600, revenue: 34500 },
  ];

  const projectTypeData = [
    { name: 'Renewable Energy', projects: 8, credits: 3200, revenue: 124000, color: '#22c55e' },
    { name: 'Forestry', projects: 5, credits: 2100, revenue: 86400, color: '#3b82f6' },
    { name: 'Agriculture', projects: 4, credits: 1800, revenue: 72600, color: '#f59e0b' },
    { name: 'Waste Management', projects: 3, credits: 1200, revenue: 48000, color: '#8b5cf6' },
    { name: 'Transportation', projects: 2, credits: 900, revenue: 36000, color: '#ef4444' },
  ];

  const statePerformanceData = [
    { state: 'Maharashtra', projects: 6, credits: 2450, efficiency: 95, revenue: 98000 },
    { state: 'Gujarat', projects: 4, credits: 1890, efficiency: 87, revenue: 75600 },
    { state: 'Rajasthan', projects: 5, credits: 1750, efficiency: 82, revenue: 70000 },
    { state: 'Karnataka', projects: 3, credits: 1450, efficiency: 89, revenue: 58000 },
    { state: 'Tamil Nadu', projects: 4, credits: 1680, efficiency: 91, revenue: 67200 },
  ];

  const kpiData = [
    { 
      title: 'Total Revenue', 
      value: '₹3.2Cr', 
      change: '+15.2%', 
      trend: 'up',
      icon: <DollarSign className="h-5 w-5" />,
      color: 'text-green-600'
    },
    { 
      title: 'Credits Generated', 
      value: '18,450', 
      change: '+8.7%', 
      trend: 'up',
      icon: <TreePine className="h-5 w-5" />,
      color: 'text-blue-600'
    },
    { 
      title: 'Credits Traded', 
      value: '7,890', 
      change: '+12.4%', 
      trend: 'up',
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'text-purple-600'
    },
    { 
      title: 'Project Efficiency', 
      value: '88.5%', 
      change: '+2.1%', 
      trend: 'up',
      icon: <Target className="h-5 w-5" />,
      color: 'text-orange-600'
    },
  ];

  const downloadReport = (reportType: string) => {
    alert(`📊 ${reportType} Report Generated!

🔄 Preparing your detailed analytics report...

📄 Report Contents:
• Comprehensive data analysis
• Charts and visualizations
• Performance metrics
• Recommendations
• Compliance information

📧 The report will be sent to your email address
📱 You can also access it from the Reports section

⏱️ Processing time: 2-3 minutes`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <BarChart3 className="h-6 w-6 mr-2 text-blue-600" />
            Advanced Analytics Dashboard
          </DialogTitle>
          <DialogDescription>
            Comprehensive analysis of your carbon credit portfolio and market performance
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Controls */}
          <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center space-x-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Time Range:</label>
                <select
                  className="ml-2 p-1 border border-gray-300 rounded"
                  value={selectedTimeRange}
                  onChange={(e) => setSelectedTimeRange(e.target.value)}
                >
                  {timeRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => downloadReport('Comprehensive Analytics')}>
                <Download className="h-4 w-4 mr-1" />
                Export Report
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiData.map((kpi, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{kpi.title}</p>
                      <p className="text-2xl font-bold">{kpi.value}</p>
                      <div className={`flex items-center text-sm ${kpi.color}`}>
                        {kpi.trend === 'up' ? (
                          <ArrowUp className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDown className="h-3 w-3 mr-1" />
                        )}
                        {kpi.change}
                      </div>
                    </div>
                    <div className={`p-2 rounded-lg bg-gray-100 ${kpi.color}`}>
                      {kpi.icon}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue & Credits Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                  Revenue & Credits Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={creditsTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="generated" stroke="#22c55e" strokeWidth={2} name="Credits Generated" />
                      <Line yAxisId="left" type="monotone" dataKey="traded" stroke="#3b82f6" strokeWidth={2} name="Credits Traded" />
                      <Bar yAxisId="right" dataKey="revenue" fill="#f59e0b" fillOpacity={0.3} name="Revenue (₹000)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Project Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="h-5 w-5 mr-2 text-blue-600" />
                  Project Performance by Type
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={projectTypeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="credits" fill="#22c55e" name="Credits" />
                      <Bar dataKey="projects" fill="#3b82f6" name="Projects" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* State Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2 text-purple-600" />
                State-wise Performance Analysis
              </CardTitle>
              <CardDescription>
                Performance metrics across different Indian states
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">State</th>
                      <th className="text-right p-2">Projects</th>
                      <th className="text-right p-2">Credits Generated</th>
                      <th className="text-right p-2">Efficiency</th>
                      <th className="text-right p-2">Revenue</th>
                      <th className="text-center p-2">Performance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {statePerformanceData.map((state, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="p-2 font-medium">{state.state}</td>
                        <td className="p-2 text-right">{state.projects}</td>
                        <td className="p-2 text-right">{state.credits.toLocaleString()}</td>
                        <td className="p-2 text-right">
                          <div className="flex items-center justify-end">
                            <div className={`w-2 h-2 rounded-full mr-2 ${
                              state.efficiency >= 90 ? 'bg-green-500' :
                              state.efficiency >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                            }`} />
                            {state.efficiency}%
                          </div>
                        </td>
                        <td className="p-2 text-right">₹{(state.revenue / 1000).toFixed(0)}K</td>
                        <td className="p-2 text-center">
                          <div className="flex justify-center">
                            {state.efficiency >= 90 ? '🟢' : state.efficiency >= 80 ? '🟡' : '🔴'}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Report Generation</CardTitle>
              <CardDescription>
                Generate detailed reports for specific analytics areas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button 
                  variant="outline" 
                  className="h-20 flex-col"
                  onClick={() => downloadReport('Revenue Analysis')}
                >
                  <DollarSign className="h-6 w-6 mb-2 text-green-600" />
                  Revenue Report
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col"
                  onClick={() => downloadReport('Project Performance')}
                >
                  <Target className="h-6 w-6 mb-2 text-blue-600" />
                  Performance Report
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col"
                  onClick={() => downloadReport('Market Analysis')}
                >
                  <TrendingUp className="h-6 w-6 mb-2 text-purple-600" />
                  Market Report
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col"
                  onClick={() => downloadReport('Compliance Report')}
                >
                  <Building className="h-6 w-6 mb-2 text-orange-600" />
                  Compliance Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button onClick={onClose}>Close Analytics</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
