import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Page, User } from '../App';

interface BrowseRegistryProps {
  onNavigate: (page: Page) => void;
  onBack: () => void;
  user: User | null;
}

export function BrowseRegistry({ onNavigate, onBack, user }: BrowseRegistryProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  // Mock registry data
  const projects = [
    {
      id: 'VCS001',
      name: 'Rajasthan Solar Park Phase IV',
      type: 'Renewable Energy',
      subType: 'Solar',
      location: { state: 'Rajasthan', district: 'Jodhpur' },
      developer: 'Adani Green Energy Ltd',
      status: 'Verified',
      verifier: 'Gold Standard',
      vintage: 2024,
      totalCredits: 150000,
      availableCredits: 45000,
      price: 1250,
      co2Impact: 180000,
      description: 'Large-scale solar photovoltaic project generating clean electricity',
      images: ['solar1.jpg'],
      documents: ['PDD.pdf', 'Verification_Report.pdf'],
      registrationDate: '2024-03-15',
      validityPeriod: '2024-2031',
      methodology: 'ACM0002',
      sustainableDevelopmentGoals: ['SDG 7', 'SDG 13'],
      additionalBenefits: ['Job creation', 'Rural development', 'Energy security']
    },
    {
      id: 'CDM002',
      name: 'Tamil Nadu Wind Energy Project',
      type: 'Renewable Energy',
      subType: 'Wind',
      location: { state: 'Tamil Nadu', district: 'Coimbatore' },
      developer: 'Suzlon Energy Ltd',
      status: 'Active',
      verifier: 'VCS',
      vintage: 2023,
      totalCredits: 85000,
      availableCredits: 22000,
      price: 1180,
      co2Impact: 95000,
      description: 'Wind power generation project with modern turbines',
      images: ['wind1.jpg'],
      documents: ['PDD.pdf', 'Monitoring_Report.pdf'],
      registrationDate: '2023-11-20',
      validityPeriod: '2023-2030',
      methodology: 'ACM0002',
      sustainableDevelopmentGoals: ['SDG 7', 'SDG 8', 'SDG 13'],
      additionalBenefits: ['Clean energy', 'Local employment', 'Technology transfer']
    },
    {
      id: 'VCS003',
      name: 'Madhya Pradesh Reforestation Program',
      type: 'Forestry',
      subType: 'Afforestation',
      location: { state: 'Madhya Pradesh', district: 'Bhopal' },
      developer: 'Forest Department MP',
      status: 'Verified',
      verifier: 'CDM',
      vintage: 2024,
      totalCredits: 200000,
      availableCredits: 180000,
      price: 980,
      co2Impact: 350000,
      description: 'Large-scale afforestation and reforestation project',
      images: ['forest1.jpg'],
      documents: ['PDD.pdf', 'Baseline_Study.pdf'],
      registrationDate: '2024-01-10',
      validityPeriod: '2024-2040',
      methodology: 'AR-ACM0003',
      sustainableDevelopmentGoals: ['SDG 13', 'SDG 15', 'SDG 6'],
      additionalBenefits: ['Biodiversity conservation', 'Soil protection', 'Water retention']
    },
    {
      id: 'GS004',
      name: 'Kerala Biogas Energy Initiative',
      type: 'Waste Management',
      subType: 'Biogas',
      location: { state: 'Kerala', district: 'Kochi' },
      developer: 'Bio-Energy Solutions Pvt Ltd',
      status: 'Under Review',
      verifier: 'Gold Standard',
      vintage: 2024,
      totalCredits: 35000,
      availableCredits: 35000,
      price: 1350,
      co2Impact: 42000,
      description: 'Biogas production from agricultural waste',
      images: ['biogas1.jpg'],
      documents: ['PDD.pdf'],
      registrationDate: '2024-08-05',
      validityPeriod: '2024-2031',
      methodology: 'AMS-III.R',
      sustainableDevelopmentGoals: ['SDG 7', 'SDG 11', 'SDG 12'],
      additionalBenefits: ['Waste management', 'Rural energy', 'Organic fertilizer']
    },
    {
      id: 'VCS005',
      name: 'Gujarat Industrial Energy Efficiency',
      type: 'Energy Efficiency',
      subType: 'Industrial',
      location: { state: 'Gujarat', district: 'Ahmedabad' },
      developer: 'Reliance Industries Ltd',
      status: 'Verified',
      verifier: 'VCS',
      vintage: 2023,
      totalCredits: 75000,
      availableCredits: 15000,
      price: 1320,
      co2Impact: 68000,
      description: 'Energy efficiency improvements in industrial processes',
      images: ['industry1.jpg'],
      documents: ['PDD.pdf', 'Energy_Audit.pdf'],
      registrationDate: '2023-06-30',
      validityPeriod: '2023-2030',
      methodology: 'AMS-II.D',
      sustainableDevelopmentGoals: ['SDG 7', 'SDG 9', 'SDG 12'],
      additionalBenefits: ['Cost savings', 'Technology upgrade', 'Competitiveness']
    },
    {
      id: 'CDM006',
      name: 'Odisha Coastal Mangrove Restoration',
      type: 'Forestry',
      subType: 'Restoration',
      location: { state: 'Odisha', district: 'Puri' },
      developer: 'Coastal Conservation Trust',
      status: 'Active',
      verifier: 'CDM',
      vintage: 2024,
      totalCredits: 120000,
      availableCredits: 95000,
      price: 1050,
      co2Impact: 180000,
      description: 'Mangrove restoration along the eastern coastline',
      images: ['mangrove1.jpg'],
      documents: ['PDD.pdf', 'Biodiversity_Assessment.pdf'],
      registrationDate: '2024-02-28',
      validityPeriod: '2024-2044',
      methodology: 'AR-AMS0007',
      sustainableDevelopmentGoals: ['SDG 13', 'SDG 14', 'SDG 15'],
      additionalBenefits: ['Coastal protection', 'Fisheries support', 'Climate resilience']
    }
  ];

  // Filter projects based on active filters
  const filteredProjects = projects.filter(project => {
    const matchesFilter = activeFilter === 'all' || project.type === activeFilter;
    const matchesSearch = searchTerm === '' || 
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.developer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === 'all' || project.location.state === selectedState;
    const matchesPrice = priceRange === 'all' || 
      (priceRange === 'low' && project.price < 1100) ||
      (priceRange === 'medium' && project.price >= 1100 && project.price < 1300) ||
      (priceRange === 'high' && project.price >= 1300);
    
    return matchesFilter && matchesSearch && matchesState && matchesPrice;
  });

  const states = ['All States', 'Rajasthan', 'Tamil Nadu', 'Madhya Pradesh', 'Kerala', 'Gujarat', 'Odisha'];
  
  const getStatusBadge = (status: string) => {
    const colors = {
      'Verified': 'bg-green-100 text-green-800',
      'Active': 'bg-blue-100 text-blue-800',
      'Under Review': 'bg-yellow-100 text-yellow-800',
      'Pending': 'bg-gray-100 text-gray-800'
    };
    return colors[status as keyof typeof colors] || colors['Pending'];
  };

  const handleViewProject = (project: any) => {
    alert(`📋 Project Details\n\nProject ID: ${project.id}\nName: ${project.name}\nType: ${project.type} - ${project.subType}\nLocation: ${project.location.district}, ${project.location.state}\nDeveloper: ${project.developer}\nStatus: ${project.status}\n\n💰 Financial:\nPrice: Rs.${project.price} per credit\nAvailable Credits: ${project.availableCredits.toLocaleString()}\nTotal Value: Rs.${(project.availableCredits * project.price / 100000).toFixed(1)} Lakhs\n\n🌍 Environmental Impact:\nCO₂ Reduction: ${project.co2Impact.toLocaleString()} tonnes\nMethodology: ${project.methodology}\n\n📅 Validity: ${project.validityPeriod}\nVerifier: ${project.verifier}\n\n🎯 SDGs: ${project.sustainableDevelopmentGoals.join(', ')}\n\n✨ Additional Benefits:\n${project.additionalBenefits.map(benefit => `• ${benefit}`).join('\n')}`);
  };

  const handleBuyCredits = (project: any) => {
    const quantity = prompt(`How many credits would you like to purchase from ${project.name}?\n\nPrice: Rs.${project.price} per credit\nAvailable: ${project.availableCredits.toLocaleString()} credits`);
    
    if (quantity && parseInt(quantity) > 0) {
      const total = parseInt(quantity) * project.price;
      if (parseInt(quantity) <= project.availableCredits) {
        if (confirm(`Confirm Purchase:\n\nProject: ${project.name}\nQuantity: ${quantity} credits\nPrice: Rs.${project.price} per credit\nTotal: Rs.${total.toLocaleString()}\n\nProceed with purchase?`)) {
          alert(`✅ Purchase Request Submitted!\n\nProject: ${project.name}\nQuantity: ${quantity} credits\nTotal: Rs.${total.toLocaleString()}\n\nTransaction ID: TXN${Date.now()}\n\nYour purchase request has been forwarded to the project developer. You will receive confirmation within 24 hours.`);
        }
      } else {
        alert(`❌ Insufficient Credits\n\nRequested: ${quantity} credits\nAvailable: ${project.availableCredits.toLocaleString()} credits\n\nPlease enter a quantity within the available limit.`);
      }
    }
  };

  const handleRegisterProject = () => {
    alert('🌱 Register New Project\n\n📋 Required Documents:\n• Project Design Document (PDD)\n• Environmental Impact Assessment\n• Baseline Study\n• Monitoring Plan\n• Stakeholder Consultation\n\n🔍 Process:\n1. Submit application\n2. Technical review\n3. Validation\n4. Registration\n5. Monitoring & Verification\n\n⏱️ Timeline: 3-6 months');
  };

  const handleViewAnalytics = () => {
    alert('📊 Registry Analytics\n\n📈 Market Overview:\n• Total Projects: 847\n• Active Credits: 2.4M\n• Average Price: Rs.1,180\n• Monthly Volume: 85K credits\n\n🌍 Project Distribution:\n• Renewable Energy: 45%\n• Forestry: 30%\n• Energy Efficiency: 15%\n• Waste Management: 10%\n\n📅 Trends: Growing 12% monthly');
  };

  const handleFindPartners = () => {
    alert('👥 Find Partners\n\n🤝 Available Partners:\n• Project Developers: 156\n• Verification Bodies: 23\n• Technology Providers: 89\n• Financial Institutions: 34\n• Consulting Firms: 67\n\n🔍 Services:\n• Project Development\n• Verification & Validation\n• Technology Solutions\n• Financing Options\n\n📞 Contact registry@carbinindia.gov.in');
  };

  const handleDownloadReport = () => {
    alert('📋 Download Report\n\n📄 Available Reports:\n• Market Overview Report\n• Project Directory\n• Price Trends Analysis\n• Sector-wise Statistics\n• Regional Distribution\n• Compliance Status\n\n💾 Formats: PDF, Excel, CSV\n📧 Reports will be sent to your email\n⏱️ Processing time: 5-10 minutes');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={onBack}>← Back</Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">🗺️ Browse India Carbon Registry</h1>
              <p className="text-gray-600">Discover verified carbon credit projects across India</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Total Projects</div>
            <div className="text-2xl font-bold text-green-600">{projects.length}</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Quick Actions */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>⚡ Quick Actions</CardTitle>
            <p className="text-sm text-gray-600">Common tasks and shortcuts</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button className="h-16 flex flex-col justify-center" onClick={handleRegisterProject}>
                <span className="text-xl mb-1">🌱</span>
                <span className="text-sm">Register New Project</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleViewAnalytics}>
                <span className="text-xl mb-1">📊</span>
                <span className="text-sm">View Analytics</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleFindPartners}>
                <span className="text-xl mb-1">👥</span>
                <span className="text-sm">Find Partners</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleDownloadReport}>
                <span className="text-xl mb-1">📋</span>
                <span className="text-sm">Download Report</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>🔍 Search & Filter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div>
                <label className="block text-sm font-medium mb-1">Search Projects</label>
                <Input
                  type="text"
                  placeholder="Project name or developer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              {/* State Filter */}
              <div>
                <label className="block text-sm font-medium mb-1">State</label>
                <select 
                  className="w-full p-2 border rounded-md"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  <option value="all">All States</option>
                  {states.slice(1).map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              
              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium mb-1">Price Range</label>
                <select 
                  className="w-full p-2 border rounded-md"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                >
                  <option value="all">All Prices</option>
                  <option value="low">Low (&lt; Rs.1,100)</option>
                  <option value="medium">Medium (Rs.1,100 - Rs.1,300)</option>
                  <option value="high">High (&gt; Rs.1,300)</option>
                </select>
              </div>
              
              {/* Reset */}
              <div className="flex items-end">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedState('all');
                    setPriceRange('all');
                    setActiveFilter('all');
                  }}
                >
                  🔄 Reset Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Project Type Tabs */}
        <div className="flex space-x-2 mb-6 bg-white p-1 rounded-lg border">
          {[
            { id: 'all', label: '🌐 All Projects', count: projects.length },
            { id: 'Renewable Energy', label: '⚡ Renewable Energy', count: projects.filter(p => p.type === 'Renewable Energy').length },
            { id: 'Forestry', label: '🌲 Forestry', count: projects.filter(p => p.type === 'Forestry').length },
            { id: 'Energy Efficiency', label: '💡 Energy Efficiency', count: projects.filter(p => p.type === 'Energy Efficiency').length },
            { id: 'Waste Management', label: '♻️ Waste Management', count: projects.filter(p => p.type === 'Waste Management').length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-md font-medium transition-all flex items-center space-x-2 ${
                activeFilter === tab.id
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeFilter === tab.id 
                  ? 'bg-white bg-opacity-20' 
                  : 'bg-gray-200'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Results Summary */}
        <div className="mb-6 text-gray-600">
          Showing {filteredProjects.length} of {projects.length} projects
          {searchTerm && ` for "${searchTerm}"`}
          {selectedState !== 'all' && ` in ${selectedState}`}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <p className="text-sm text-gray-600">{project.location.district}, {project.location.state}</p>
                    <p className="text-sm text-gray-500">ID: {project.id}</p>
                  </div>
                  <Badge className={getStatusBadge(project.status)}>
                    {project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Project Type & Developer */}
                  <div className="flex justify-between items-center">
                    <Badge className="bg-blue-100 text-blue-800">
                      {project.type} - {project.subType}
                    </Badge>
                    <span className="text-sm text-gray-600">by {project.developer}</span>
                  </div>

                  {/* Price & Availability */}
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-xl text-green-600">Rs.{project.price}</span>
                      <span className="text-sm text-gray-600">per credit</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      Available: <span className="font-semibold">{project.availableCredits.toLocaleString()}</span> credits
                    </div>
                    <div className="text-sm text-gray-600">
                      Total Value: <span className="font-semibold">Rs.{(project.availableCredits * project.price / 100000).toFixed(1)}L</span>
                    </div>
                  </div>

                  {/* Environmental Impact */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">CO₂ Impact:</span>
                    <span className="font-semibold text-green-600">{project.co2Impact.toLocaleString()} tCO₂</span>
                  </div>

                  {/* Verifier & Vintage */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Verifier:</span>
                      <div className="font-semibold">{project.verifier}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Vintage:</span>
                      <div className="font-semibold">{project.vintage}</div>
                    </div>
                  </div>

                  {/* SDG Icons */}
                  <div className="flex flex-wrap gap-1">
                    {project.sustainableDevelopmentGoals.map((sdg) => (
                      <Badge key={sdg} className="bg-purple-100 text-purple-800 text-xs">
                        {sdg}
                      </Badge>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2 pt-3 border-t">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleViewProject(project)}
                    >
                      📋 View Details
                    </Button>
                    <Button 
                      className="flex-1"
                      onClick={() => handleBuyCredits(project)}
                    >
                      🛒 Buy Credits
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No Projects Found</h3>
              <p className="text-gray-500 mb-4">
                No projects match your current filters. Try adjusting your search criteria.
              </p>
              <Button 
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedState('all');
                  setPriceRange('all');
                  setActiveFilter('all');
                }}
              >
                🔄 Clear All Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
