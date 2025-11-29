import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Building2,
  TrendingUp,
  TrendingDown,
  Award,
  AlertTriangle,
  CheckCircle,
  Factory,
  Leaf,
  BarChart3,
  Users,
  MapPin,
  Phone,
  Mail,
  FileText,
  Calendar,
  Target,
  Activity,
  DollarSign,
  Globe,
  Settings,
  LogOut,
  Plus,
  Download,
  Upload
} from 'lucide-react';
import { Page, User } from '../App';

interface IndustryDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  user: User | null;
}

interface EmissionData {
  year: number;
  totalEmissions: number;
  scope1: number;
  scope2: number;
  scope3: number;
  reportedAt: Date;
}

interface IndustryUser {
  _id: string;
  companyName: string;
  companyType: string;
  industry: string;
  registrationNumber: string;
  gstNumber: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  contactPerson: {
    name: string;
    designation: string;
    email: string;
    phone: string;
  };
  isVerified: boolean;
  isActive: boolean;
  complianceStatus: string;
  carbonCredits: number;
  emissionData: EmissionData[];
  lastLogin: Date;
  createdAt: Date;
}

export function IndustryDashboard({ onNavigate, onLogout, user }: IndustryDashboardProps) {
  const [industryData, setIndustryData] = useState<IndustryUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchIndustryData();
  }, []);

  const fetchIndustryData = async () => {
    try {
      console.log('🔍 Fetching industry data...');
      const token = localStorage.getItem('token');
      console.log('🔑 Token found:', token ? 'Yes' : 'No');
      
      if (!token) {
        console.error('❌ No token found, redirecting to login');
        onNavigate('industry-login');
        return;
      }
      
      const response = await fetch('http://localhost:5000/api/industry-auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('📡 API Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Industry data received:', data);
        setIndustryData(data.data.user);
      } else {
        console.error('❌ Failed to fetch industry data, status:', response.status);
        const errorData = await response.text();
        console.error('❌ Error response:', errorData);
        
        // If unauthorized, redirect to login
        if (response.status === 401) {
          localStorage.removeItem('token');
          onNavigate('industry-login');
        }
      }
    } catch (error) {
      console.error('💥 Error fetching industry data:', error);
      // Fallback: use user data from props if available
      if (user && user.userType === 'industry') {
        console.log('🔄 Using fallback user data from props');
        setIndustryData(user as any);
      }
    } finally {
      setLoading(false);
    }
  };

  const getComplianceColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'compliant': return 'bg-green-100 text-green-800 border-green-200';
      case 'non-compliant': return 'bg-red-100 text-red-800 border-red-200';
      case 'under review': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCreditStatus = (credits: number) => {
    if (credits > 0) {
      return { 
        icon: TrendingUp, 
        color: 'text-green-600', 
        bgColor: 'bg-green-50',
        status: 'Positive Balance',
        description: 'You have carbon credits available'
      };
    } else if (credits < 0) {
      return { 
        icon: TrendingDown, 
        color: 'text-red-600', 
        bgColor: 'bg-red-50',
        status: 'Negative Balance',
        description: 'You need to purchase carbon credits'
      };
    } else {
      return { 
        icon: Activity, 
        color: 'text-yellow-600', 
        bgColor: 'bg-yellow-50',
        status: 'Zero Balance',
        description: 'No carbon credits or debt'
      };
    }
  };

  const calculateComplianceScore = (data: IndustryUser) => {
    let score = 0;
    if (data.isVerified) score += 25;
    if (data.complianceStatus === 'Compliant') score += 35;
    if (data.carbonCredits >= 0) score += 20;
    if (data.emissionData.length > 0) score += 20;
    return score;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!industryData) {
    // Try to use user data from props as fallback
    if (user && (user.userType === 'industry' || user.companyName)) {
      console.log('🔄 Using user data from props as fallback');
      const fallbackData = {
        _id: user._id || user.id || 'fallback-id',
        companyName: user.companyName || (user.name + ' Industries'),
        companyType: user.companyType || 'Manufacturing',
        industry: user.industry || 'General Industry',
        email: user.email,
        carbonCredits: user.carbonCredits || 1000,
        complianceStatus: user.complianceStatus || 'Compliant',
        isVerified: true,
        isActive: true,
        emissionData: [{
          year: 2024,
          totalEmissions: 5000,
          scope1: 3000,
          scope2: 1500,
          scope3: 500,
          reportedAt: new Date()
        }],
        address: {
          street: '123 Business District',
          city: 'New Delhi', 
          state: 'Delhi',
          pincode: '110001',
          country: 'India'
        },
        contactPerson: {
          name: user.name || 'Contact Person',
          designation: 'Manager',
          email: user.email,
          phone: '9876543210'
        },
        registrationNumber: 'REG123456789',
        gstNumber: '07AAAAA0000A1Z5',
        phone: '9876543210',
        lastLogin: new Date(),
        createdAt: new Date()
      };
      
      // Set the fallback data and continue with dashboard
      setIndustryData(fallbackData);
      setLoading(false);
    } else {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <p className="text-gray-600">Failed to load industry data</p>
            <Button onClick={() => window.location.reload()} className="mt-4">
              Retry
            </Button>
            <Button onClick={() => onNavigate('industry-login')} variant="outline" className="mt-2 ml-2">
              Back to Login
            </Button>
          </div>
        </div>
      );
    }
  }

  const creditStatus = getCreditStatus(industryData.carbonCredits);
  const complianceScore = calculateComplianceScore(industryData);
  const currentYear = new Date().getFullYear();
  const latestEmission = industryData.emissionData.find(e => e.year === currentYear) || 
                        industryData.emissionData[industryData.emissionData.length - 1];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="bg-green-600 p-2 rounded-lg">
                <Factory className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  {industryData.companyName}
                </h1>
                <p className="text-sm text-gray-500">
                  {industryData.industry} • {industryData.address.city}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Badge className={getComplianceColor(industryData.complianceStatus)}>
                {industryData.complianceStatus}
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Carbon Credits */}
          <Card className={`${creditStatus.bgColor} border-2`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Carbon Credits</CardTitle>
              <creditStatus.icon className={`h-4 w-4 ${creditStatus.color}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${creditStatus.color}`}>
                {industryData.carbonCredits > 0 ? '+' : ''}{industryData.carbonCredits.toLocaleString()}
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {creditStatus.description}
              </p>
            </CardContent>
          </Card>

          {/* Total Emissions */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Emissions</CardTitle>
              <BarChart3 className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {latestEmission ? `${latestEmission.totalEmissions.toLocaleString()} tCO₂` : 'No Data'}
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {latestEmission ? `Year ${latestEmission.year}` : 'Report emissions'}
              </p>
            </CardContent>
          </Card>

          {/* Compliance Score */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
              <Award className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{complianceScore}%</div>
              <Progress value={complianceScore} className="mt-2" />
              <p className="text-xs text-gray-600 mt-1">
                {complianceScore >= 80 ? 'Excellent' : complianceScore >= 60 ? 'Good' : 'Needs Improvement'}
              </p>
            </CardContent>
          </Card>

          {/* Account Status */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Account Status</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {industryData.isVerified ? 'Verified' : 'Unverified'}
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Member since {new Date(industryData.createdAt).getFullYear()}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Information Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="credits">Credits</TabsTrigger>
            <TabsTrigger value="impact">Impact</TabsTrigger>
            <TabsTrigger value="financials">Financials</TabsTrigger>
            <TabsTrigger value="partners">Partners</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="company">Company</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium">Account Verified</p>
                      <p className="text-xs text-gray-500">Company registration validated</p>
                    </div>
                  </div>
                  
                  {latestEmission && (
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium">Emissions Reported</p>
                        <p className="text-xs text-gray-500">
                          {latestEmission.totalEmissions.toLocaleString()} tCO₂ for {latestEmission.year}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                    <Calendar className="h-5 w-5 text-yellow-600" />
                    <div>
                      <p className="text-sm font-medium">Last Login</p>
                      <p className="text-xs text-gray-500">
                        {new Date(industryData.lastLogin).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                  <Button className="h-20 flex-col space-y-2">
                    <Upload className="h-6 w-6" />
                    <span className="text-sm">Report Emissions</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <DollarSign className="h-6 w-6" />
                    <span className="text-sm">Buy Credits</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <Download className="h-6 w-6" />
                    <span className="text-sm">Download Report</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col space-y-2">
                    <Target className="h-6 w-6" />
                    <span className="text-sm">Set Targets</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Emissions Tab */}
          <TabsContent value="emissions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Emission Data History
                </CardTitle>
                <CardDescription>
                  Your reported greenhouse gas emissions by scope and year
                </CardDescription>
              </CardHeader>
              <CardContent>
                {industryData.emissionData.length > 0 ? (
                  <div className="space-y-4">
                    {industryData.emissionData.map((emission, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg font-semibold">Year {emission.year}</h3>
                            <p className="text-sm text-gray-500">
                              Reported on {new Date(emission.reportedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-orange-600">
                              {emission.totalEmissions.toLocaleString()} tCO₂
                            </div>
                            <p className="text-sm text-gray-500">Total Emissions</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center p-3 bg-red-50 rounded-lg">
                            <div className="text-lg font-semibold text-red-600">
                              {emission.scope1.toLocaleString()}
                            </div>
                            <p className="text-xs text-gray-600">Scope 1 (Direct)</p>
                          </div>
                          <div className="text-center p-3 bg-yellow-50 rounded-lg">
                            <div className="text-lg font-semibold text-yellow-600">
                              {emission.scope2.toLocaleString()}
                            </div>
                            <p className="text-xs text-gray-600">Scope 2 (Energy)</p>
                          </div>
                          <div className="text-center p-3 bg-blue-50 rounded-lg">
                            <div className="text-lg font-semibold text-blue-600">
                              {emission.scope3.toLocaleString()}
                            </div>
                            <p className="text-xs text-gray-600">Scope 3 (Indirect)</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No emission data reported yet</p>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Report Your First Emissions
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Credits Tab */}
          <TabsContent value="credits" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Leaf className="h-5 w-5 mr-2" />
                    Carbon Credits Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">
                        {industryData.creditBreakdown?.generatedCredits?.toLocaleString() || '0'}
                      </div>
                      <p className="text-sm text-gray-600">✅ Generated Credits</p>
                    </div>
                    
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">
                        {industryData.creditBreakdown?.tradedCredits?.sold?.toLocaleString() || '0'}
                      </div>
                      <p className="text-sm text-gray-600">🔄 Traded (Sold)</p>
                    </div>
                    
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">
                        {industryData.creditBreakdown?.tradedCredits?.purchased?.toLocaleString() || '0'}
                      </div>
                      <p className="text-sm text-gray-600">🔄 Purchased</p>
                    </div>
                    
                    <div className="text-center p-4 bg-red-50 rounded-lg">
                      <div className="text-2xl font-bold text-red-600">
                        {industryData.creditBreakdown?.retiredCredits?.toLocaleString() || '0'}
                      </div>
                      <p className="text-sm text-gray-600">❌ Retired Credits</p>
                    </div>
                  </div>
                  
                  <div className={`text-center p-6 rounded-lg border-2 ${creditStatus.bgColor}`}>
                    <creditStatus.icon className={`h-8 w-8 mx-auto mb-2 ${creditStatus.color}`} />
                    <div className={`text-3xl font-bold ${creditStatus.color}`}>
                      {industryData.carbonCredits > 0 ? '+' : ''}{industryData.carbonCredits.toLocaleString()}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Available Balance</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Trading Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button className="h-16 flex-col space-y-2">
                      <Plus className="h-6 w-6" />
                      <span className="text-sm">Buy Credits</span>
                    </Button>
                    
                    <Button variant="outline" className="h-16 flex-col space-y-2">
                      <DollarSign className="h-6 w-6" />
                      <span className="text-sm">Sell Credits</span>
                    </Button>
                    
                    <Button variant="outline" className="h-16 flex-col space-y-2">
                      <Globe className="h-6 w-6" />
                      <span className="text-sm">Marketplace</span>
                    </Button>
                    
                    <Button variant="outline" className="h-16 flex-col space-y-2">
                      <BarChart3 className="h-6 w-6" />
                      <span className="text-sm">Price Analytics</span>
                    </Button>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Market Value</h4>
                    <div className="text-2xl font-bold text-gray-800">
                      ₹{(Math.abs(industryData.carbonCredits) * 1200).toLocaleString()}
                    </div>
                    <p className="text-sm text-gray-600">@ ₹1,200 per credit</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Impact Tracking Tab */}
          <TabsContent value="impact" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-green-600">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    🌱 Positive Impact
                  </CardTitle>
                  <CardDescription>Environmental improvements and contributions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <div>
                        <p className="font-medium">CO₂ Reduction</p>
                        <p className="text-sm text-gray-600">Direct emission reductions</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {industryData.impactTracking?.positiveCredits?.co2Reduction?.toLocaleString() || '0'}
                        </div>
                        <p className="text-xs text-gray-500">tCO₂</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <div>
                        <p className="font-medium">Renewable Adoption</p>
                        <p className="text-sm text-gray-600">Clean energy implementation</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {industryData.impactTracking?.positiveCredits?.renewableAdoption?.toLocaleString() || '0'}
                        </div>
                        <p className="text-xs text-gray-500">credits</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <div>
                        <p className="font-medium">Green Projects</p>
                        <p className="text-sm text-gray-600">Sustainability initiatives</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          {industryData.impactTracking?.positiveCredits?.greenProjects?.toLocaleString() || '0'}
                        </div>
                        <p className="text-xs text-gray-500">credits</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-green-100 rounded-lg border-2 border-green-200">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-700">
                        +{industryData.impactTracking?.positiveCredits?.total?.toLocaleString() || '0'}
                      </div>
                      <p className="text-sm text-green-600">Total Positive Impact</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-red-600">
                    <TrendingDown className="h-5 w-5 mr-2" />
                    🏭 Environmental Footprint
                  </CardTitle>
                  <CardDescription>Emissions and negative environmental impact</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <div>
                        <p className="font-medium">Total Emissions</p>
                        <p className="text-sm text-gray-600">Direct + indirect emissions</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-600">
                          {industryData.impactTracking?.negativeCredits?.emissions?.toLocaleString() || '0'}
                        </div>
                        <p className="text-xs text-gray-500">tCO₂</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <div>
                        <p className="font-medium">Pollution Footprint</p>
                        <p className="text-sm text-gray-600">Other environmental impacts</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-red-600">
                          {industryData.impactTracking?.negativeCredits?.pollutionFootprint?.toLocaleString() || '0'}
                        </div>
                        <p className="text-xs text-gray-500">impact units</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-red-100 rounded-lg border-2 border-red-200">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-700">
                        -{industryData.impactTracking?.negativeCredits?.total?.toLocaleString() || '0'}
                      </div>
                      <p className="text-sm text-red-600">Total Environmental Debt</p>
                    </div>
                  </div>
                  
                  <div className={`p-4 rounded-lg border-2 ${
                    (industryData.impactTracking?.netImpact || 0) >= 0 
                      ? 'bg-green-100 border-green-200' 
                      : 'bg-red-100 border-red-200'
                  }`}>
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${
                        (industryData.impactTracking?.netImpact || 0) >= 0 
                          ? 'text-green-700' 
                          : 'text-red-700'
                      }`}>
                        {(industryData.impactTracking?.netImpact || 0) > 0 ? '+' : ''}
                        {industryData.impactTracking?.netImpact?.toLocaleString() || '0'}
                      </div>
                      <p className={`text-sm ${
                        (industryData.impactTracking?.netImpact || 0) >= 0 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        Net Environmental Impact
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Company Info Tab */}
          <TabsContent value="company" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building2 className="h-5 w-5 mr-2" />
                    Company Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Company Name</label>
                    <p className="text-lg font-semibold">{industryData.companyName}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Type</label>
                      <p>{industryData.companyType}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Industry</label>
                      <p>{industryData.industry}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Registration No.</label>
                      <p className="font-mono text-sm">{industryData.registrationNumber}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">GST Number</label>
                      <p className="font-mono text-sm">{industryData.gstNumber}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Primary Contact</label>
                    <p className="text-lg font-semibold">{industryData.contactPerson.name}</p>
                    <p className="text-sm text-gray-600">{industryData.contactPerson.designation}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <p>{industryData.contactPerson.email}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <p>{industryData.contactPerson.phone}</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                    <div>
                      <p>{industryData.address.street}</p>
                      <p>{industryData.address.city}, {industryData.address.state} {industryData.address.pincode}</p>
                      <p>{industryData.address.country}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Reports & Documentation
                </CardTitle>
                <CardDescription>
                  Download compliance reports and certificates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-16 justify-start space-x-3">
                    <Download className="h-6 w-6" />
                    <div className="text-left">
                      <p className="font-medium">Annual Report</p>
                      <p className="text-xs text-gray-500">Full year emissions & compliance</p>
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="h-16 justify-start space-x-3">
                    <Award className="h-6 w-6" />
                    <div className="text-left">
                      <p className="font-medium">Certificates</p>
                      <p className="text-xs text-gray-500">Compliance certificates</p>
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="h-16 justify-start space-x-3">
                    <BarChart3 className="h-6 w-6" />
                    <div className="text-left">
                      <p className="font-medium">Emission Summary</p>
                      <p className="text-xs text-gray-500">Detailed emission breakdown</p>
                    </div>
                  </Button>
                  
                  <Button variant="outline" className="h-16 justify-start space-x-3">
                    <Leaf className="h-6 w-6" />
                    <div className="text-left">
                      <p className="font-medium">Carbon Credits</p>
                      <p className="text-xs text-gray-500">Credits transaction history</p>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
