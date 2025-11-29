import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Leaf, 
  LogOut, 
  TrendingUp, 
  Building, 
  Globe, 
  BarChart3,
  Plus,
  Eye,
  Settings,
  Bell,
  User,
  Award,
  TreePine,
  Calendar,
  MapPin,
  Target,
  Zap
} from 'lucide-react';
import { 
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Page, User as UserType } from '../App';
import { NotificationSettings } from './NotificationSettings';
import { ProjectRegistration } from './ProjectRegistration';
import { AdvancedAnalytics } from './AdvancedAnalytics';

interface DashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  user: UserType | null;
}

interface Project {
  _id: string;
  projectId: string;
  title: string;
  projectType: string;
  status: string;
  carbonCredits: {
    estimatedAnnual: number;
    generated: number;
    issued: number;
    traded: number;
    retired: number;
  };
  location: {
    state: string;
    district?: string;
  };
}

interface DashboardStats {
  totalProjects: number;
  totalCredits: number;
  tradedCredits: number;
  revenue: number;
  monthlyGrowth: number;
  todaysEmissions: number;
  carbonOffset: number;
}

interface ChartData {
  creditsTrend: Array<{
    month: string;
    generated: number;
    traded: number;
    retired: number;
  }>;
  projectsByType: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  stateWiseData: Array<{
    state: string;
    projects: number;
    credits: number;
  }>;
  emissionsReduction: Array<{
    month: string;
    baseline: number;
    current: number;
    target: number;
  }>;
}

export function Dashboard({ onNavigate, onLogout, user }: DashboardProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    totalCredits: 0,
    tradedCredits: 0,
    revenue: 0,
    monthlyGrowth: 0,
    todaysEmissions: 0,
    carbonOffset: 0
  });
  const [chartData, setChartData] = useState<ChartData>({
    creditsTrend: [],
    projectsByType: [],
    stateWiseData: [],
    emissionsReduction: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [showProjectDetails, setShowProjectDetails] = useState<string | null>(null);
  const [showNewProjectForm, setShowNewProjectForm] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  const [showProjectRegistration, setShowProjectRegistration] = useState(false);
  const [showAdvancedAnalytics, setShowAdvancedAnalytics] = useState(false);

  // Simulate API calls (replace with real API calls when backend routes are ready)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock data for demo
        setTimeout(() => {
          setProjects([
            {
              _id: '1',
              projectId: 'ICR-2024-001',
              title: 'Solar Farm Project - Rajasthan',
              projectType: 'Renewable Energy',
              status: 'Active',
              carbonCredits: {
                estimatedAnnual: 1250,
                generated: 980,
                issued: 850,
                traded: 200,
                retired: 50
              },
              location: {
                state: 'Rajasthan',
                district: 'Jodhpur'
              }
            },
            {
              _id: '2',
              projectId: 'ICR-2024-002',
              title: 'Forest Conservation - Kerala',
              projectType: 'Forestry',
              status: 'Under Review',
              carbonCredits: {
                estimatedAnnual: 850,
                generated: 1200,
                issued: 1100,
                traded: 300,
                retired: 100
              },
              location: {
                state: 'Kerala',
                district: 'Wayanad'
              }
            }
          ]);

          setStats({
            totalProjects: 4,
            totalCredits: 4200,
            tradedCredits: 650,
            revenue: 980000, // ₹9.8 Lakh
            monthlyGrowth: 23.5,
            todaysEmissions: 1247,
            carbonOffset: 8950
          });

          setChartData({
            creditsTrend: [
              { month: 'Jan', generated: 450, traded: 120, retired: 80 },
              { month: 'Feb', generated: 520, traded: 180, retired: 100 },
              { month: 'Mar', generated: 680, traded: 220, retired: 150 },
              { month: 'Apr', generated: 750, traded: 280, retired: 200 },
              { month: 'May', generated: 890, traded: 350, retired: 250 },
              { month: 'Jun', generated: 1050, traded: 420, retired: 300 }
            ],
            projectsByType: [
              { name: 'Renewable Energy', value: 35, color: '#22c55e' },
              { name: 'Forestry', value: 25, color: '#3b82f6' },
              { name: 'Agriculture', value: 20, color: '#f59e0b' },
              { name: 'Waste Management', value: 12, color: '#8b5cf6' },
              { name: 'Transportation', value: 8, color: '#ef4444' }
            ],
            stateWiseData: [
              { state: 'Rajasthan', projects: 12, credits: 1250 },
              { state: 'Kerala', projects: 8, credits: 980 },
              { state: 'Maharashtra', projects: 15, credits: 1450 },
              { state: 'Gujarat', projects: 10, credits: 1100 },
              { state: 'Karnataka', projects: 6, credits: 720 },
              { state: 'Tamil Nadu', projects: 9, credits: 890 }
            ],
            emissionsReduction: [
              { month: 'Jan', baseline: 1000, current: 850, target: 800 },
              { month: 'Feb', baseline: 1000, current: 820, target: 750 },
              { month: 'Mar', baseline: 1000, current: 780, target: 700 },
              { month: 'Apr', baseline: 1000, current: 750, target: 650 },
              { month: 'May', baseline: 1000, current: 700, target: 600 },
              { month: 'Jun', baseline: 1000, current: 650, target: 550 }
            ]
          });

          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Button click handlers
  const handleNewProject = () => {
    setShowProjectRegistration(true);
  };

  const handleViewDetails = (projectId: string) => {
    setShowProjectDetails(projectId);
    const project = projects.find(p => p._id === projectId);
    if (project) {
      alert(`📊 Project Details: ${project.title}\n\n🏢 Type: ${project.projectType}\n📍 Location: ${project.location.state}\n🎯 Status: ${project.status}\n\n🍃 Credits Generated: ${project.carbonCredits.generated}\n💰 Credits Traded: ${project.carbonCredits.traded}\n♾️ Credits Retired: ${project.carbonCredits.retired}`);
    }
  };

  const handleAnalytics = () => {
    setShowAdvancedAnalytics(true);
  };

  const handleTradingPlatform = () => {
    onNavigate('trading');
  };

  const handleBrowseRegistry = () => {
    onNavigate('browse');
  };

  const handleProfileSettings = () => {
    onNavigate('profile');
  };

  const handleNotifications = () => {
    setShowNotificationSettings(true);
  };

  const handleSettings = () => {
    alert('⚙️ System Settings\n\n📋 Options:\n• Dashboard Layout\n• Chart Preferences\n• Data Export Settings\n• Theme Selection\n• Language Settings\n• Integration Settings');
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      'Active': { color: 'bg-green-100 text-green-800 border-green-200', icon: '✅' },
      'Under Review': { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: '⏳' },
      'Verified': { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: '🔍' },
      'Pending': { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: '⏸️' }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig['Pending'];
    
    return (
      <Badge className={config.color}>
        {config.icon} {status}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 cursor-pointer hover:opacity-80" onClick={() => onNavigate('dashboard')}>
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-xl font-semibold text-primary">India Carbon Registry</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={handleNotifications}>
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSettings}>
              <Settings className="h-4 w-4" />
            </Button>
            
            {user && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                  {user.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="text-sm">
                  <div className="font-medium">{user.name || user.email}</div>
                  <div className="text-gray-500 capitalize">{user.role}</div>
                </div>
              </div>
            )}

            <Button variant="ghost" size="sm" onClick={onLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Welcome back, {user?.name || user?.email}! 👋
          </h1>
          <p className="text-muted-foreground">
            Here's an overview of your carbon registry activities
          </p>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Projects</p>
                  <p className="text-2xl font-bold text-primary">{stats.totalProjects}</p>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +{stats.monthlyGrowth}% this month
                  </p>
                </div>
                <Building className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Carbon Credits</p>
                  <p className="text-2xl font-bold text-primary">{stats.totalCredits.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground mt-1">Generated to date</p>
                </div>
                <TreePine className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Credits Traded</p>
                  <p className="text-2xl font-bold text-primary">{stats.tradedCredits}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {((stats.tradedCredits / stats.totalCredits) * 100).toFixed(1)}% of total
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Revenue</p>
                  <p className="text-2xl font-bold text-primary">₹{(stats.revenue / 100000).toFixed(1)}L</p>
                  <p className="text-xs text-muted-foreground mt-1">Total earnings</p>
                </div>
                <BarChart3 className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">CO₂ Offset</p>
                  <p className="text-2xl font-bold text-primary">{stats.carbonOffset.toLocaleString()}</p>
                  <p className="text-xs text-green-600 mt-1">Tonnes CO₂eq</p>
                </div>
                <Zap className="h-8 w-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Today's Impact</p>
                  <p className="text-2xl font-bold text-primary">{stats.todaysEmissions}</p>
                  <p className="text-xs text-green-600 mt-1">kg CO₂ saved today</p>
                </div>
                <Target className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Credits Trend Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                Carbon Credits Trend
              </CardTitle>
              <CardDescription>
                Monthly overview of credits generated, traded, and retired
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData.creditsTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="generated" 
                      stackId="1" 
                      stroke="#22c55e" 
                      fill="#22c55e" 
                      fillOpacity={0.8}
                      name="Generated"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="traded" 
                      stackId="1" 
                      stroke="#3b82f6" 
                      fill="#3b82f6" 
                      fillOpacity={0.8}
                      name="Traded"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="retired" 
                      stackId="1" 
                      stroke="#8b5cf6" 
                      fill="#8b5cf6" 
                      fillOpacity={0.8}
                      name="Retired"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Projects by Type Pie Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building className="h-5 w-5 mr-2 text-blue-600" />
                Projects by Type
              </CardTitle>
              <CardDescription>
                Distribution of projects across different categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData.projectsByType}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {chartData.projectsByType.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* State-wise Performance & Emissions Reduction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* State-wise Data */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-purple-600" />
                State-wise Performance
              </CardTitle>
              <CardDescription>
                Projects and credits generated across Indian states
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData.stateWiseData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="state" stroke="#666" fontSize={12} angle={-45} textAnchor="end" height={60} />
                    <YAxis yAxisId="left" stroke="#666" fontSize={12} />
                    <YAxis yAxisId="right" orientation="right" stroke="#666" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar yAxisId="left" dataKey="projects" fill="#3b82f6" name="Projects" />
                    <Bar yAxisId="right" dataKey="credits" fill="#22c55e" name="Credits" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Emissions Reduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-5 w-5 mr-2 text-green-600" />
                Emissions Reduction Progress
              </CardTitle>
              <CardDescription>
                Tracking progress against emission reduction targets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData.emissionsReduction}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="baseline" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Baseline Emissions"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="current" 
                      stroke="#f59e0b" 
                      strokeWidth={3}
                      name="Current Emissions"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="target" 
                      stroke="#22c55e" 
                      strokeWidth={2}
                      strokeDasharray="3 3"
                      name="Target Emissions"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Projects Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Your Projects</CardTitle>
                    <CardDescription>
                      Manage and track your carbon credit projects
                    </CardDescription>
                  </div>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={handleNewProject}>
                    <Plus className="h-4 w-4 mr-2" />
                    New Project
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {projects.length > 0 ? (
                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project._id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-primary">{project.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {project.projectId} • {project.location.state}
                            </p>
                          </div>
                          {getStatusBadge(project.status)}
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                          <div>
                            <span className="text-muted-foreground">Type:</span>
                            <p className="font-medium">{project.projectType}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Credits Issued:</span>
                            <p className="font-medium">{project.carbonCredits.issued}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Credits Traded:</span>
                            <p className="font-medium">{project.carbonCredits.traded}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-end mt-3 space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewDetails(project._id)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold text-primary mb-2">No projects yet</h3>
                    <p className="text-muted-foreground mb-4">Get started by registering your first carbon project</p>
                    <Button className="bg-green-600 hover:bg-green-700" onClick={handleNewProject}>
                      <Plus className="h-4 w-4 mr-2" />
                      Register First Project
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks and shortcuts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={handleNewProject}>
                  <Plus className="h-4 w-4 mr-2" />
                  Register New Project
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handleAnalytics}>
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handleTradingPlatform}>
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Trading Platform
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handleBrowseRegistry}>
                  <Globe className="h-4 w-4 mr-2" />
                  Browse Registry
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handleProfileSettings}>
                  <User className="h-4 w-4 mr-2" />
                  Profile Settings
                </Button>
              </CardContent>
            </Card>

            {/* Achievements Section */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2 text-yellow-600" />
                  Achievements
                </CardTitle>
                <CardDescription>
                  Your sustainability milestones
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* Achievement 1 */}
                <div className="flex items-center p-2 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-2xl mr-3">🌱</div>
                  <div>
                    <h4 className="text-sm font-semibold text-green-800">Green Pioneer</h4>
                    <p className="text-xs text-green-600">Registered first project</p>
                  </div>
                </div>

                {/* Achievement 2 */}
                <div className="flex items-center p-2 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-2xl mr-3">🏆</div>
                  <div>
                    <h4 className="text-sm font-semibold text-blue-800">Credit Generator</h4>
                    <p className="text-xs text-blue-600">Generated 1000+ credits</p>
                  </div>
                </div>

                {/* Achievement 3 */}
                <div className="flex items-center p-2 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-2xl mr-3">💰</div>
                  <div>
                    <h4 className="text-sm font-semibold text-purple-800">Market Trader</h4>
                    <p className="text-xs text-purple-600">Completed 10+ trades</p>
                  </div>
                </div>

                {/* Achievement 4 */}
                <div className="flex items-center p-2 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="text-2xl mr-3">🌍</div>
                  <div>
                    <h4 className="text-sm font-semibold text-orange-800">Climate Champion</h4>
                    <p className="text-xs text-orange-600">8000+ tonnes CO₂ offset</p>
                  </div>
                </div>

                {/* Achievement 5 */}
                <div className="flex items-center p-2 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="text-2xl mr-3">⭐</div>
                  <div>
                    <h4 className="text-sm font-semibold text-yellow-800">Top Performer</h4>
                    <p className="text-xs text-yellow-600">90%+ project efficiency</p>
                  </div>
                </div>

                {/* Progress Achievement (Locked) */}
                <div className="flex items-center p-2 bg-gray-50 rounded-lg border border-gray-200 opacity-60">
                  <div className="text-2xl mr-3">🔒</div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">Carbon Neutral</h4>
                    <p className="text-xs text-gray-600">Offset 50,000+ tonnes CO₂</p>
                    <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                      <div className="bg-green-600 h-1 rounded-full" style={{width: '18%'}}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex justify-center">
          <Button
            variant="outline"
            onClick={() => onNavigate('landing')}
            className="mr-4"
          >
            ← Back to Home
          </Button>
        </div>
      </div>

      {/* Notification Settings Dialog */}
      <NotificationSettings 
        isOpen={showNotificationSettings} 
        onClose={() => setShowNotificationSettings(false)} 
      />

      {/* Project Registration Dialog */}
      <ProjectRegistration 
        isOpen={showProjectRegistration} 
        onClose={() => setShowProjectRegistration(false)} 
      />

      {/* Advanced Analytics Dialog */}
      <AdvancedAnalytics 
        isOpen={showAdvancedAnalytics} 
        onClose={() => setShowAdvancedAnalytics(false)} 
      />
    </div>
  );
}
