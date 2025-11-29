import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Page, User } from '../App';

interface RegisterProjectProps {
  onNavigate: (page: Page) => void;
  onBack: () => void;
  user: User | null;
}

export function RegisterProject({ onNavigate, onBack, user }: RegisterProjectProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Information
    projectName: '',
    projectType: '',
    subType: '',
    description: '',
    
    // Location
    country: 'India',
    state: '',
    district: '',
    address: '',
    coordinates: { lat: '', lng: '' },
    
    // Technical Details
    methodology: '',
    creditingPeriod: '10',
    estimatedCredits: '',
    implementationDate: '',
    operationalDate: '',
    
    // Environmental Impact
    co2Reduction: '',
    additionalBenefits: [],
    sdgs: [],
    
    // Financial
    projectCost: '',
    fundingSource: '',
    creditPrice: '',
    
    // Documents
    documents: {
      pdd: null,
      eia: null,
      baseline: null,
      monitoring: null,
      stakeholder: null
    },
    
    // Contact
    contactPerson: '',
    contactEmail: '',
    contactPhone: '',
    organization: ''
  });

  const projectTypes = [
    { value: 'renewable', label: 'Renewable Energy', subTypes: ['Solar', 'Wind', 'Hydro', 'Biomass', 'Geothermal'] },
    { value: 'forestry', label: 'Forestry & Land Use', subTypes: ['Afforestation', 'Reforestation', 'REDD+', 'Soil Carbon'] },
    { value: 'efficiency', label: 'Energy Efficiency', subTypes: ['Industrial', 'Buildings', 'Transport', 'Lighting'] },
    { value: 'waste', label: 'Waste Management', subTypes: ['Biogas', 'Landfill Gas', 'Composting', 'Recycling'] }
  ];

  const methodologies = [
    'ACM0002 - Grid-connected electricity generation from renewable sources',
    'AR-ACM0003 - Afforestation and reforestation of lands',
    'AMS-II.D - Energy efficiency and fuel switching measures',
    'AMS-III.R - Methane recovery in wastewater treatment',
    'CDM-AM0025 - Avoided emissions from organic waste'
  ];

  const sdgOptions = [
    'SDG 1: No Poverty', 'SDG 2: Zero Hunger', 'SDG 3: Good Health', 'SDG 4: Quality Education',
    'SDG 5: Gender Equality', 'SDG 6: Clean Water', 'SDG 7: Affordable Energy', 'SDG 8: Decent Work',
    'SDG 9: Innovation', 'SDG 10: Reduced Inequality', 'SDG 11: Sustainable Cities', 'SDG 12: Responsible Consumption',
    'SDG 13: Climate Action', 'SDG 14: Life Below Water', 'SDG 15: Life on Land', 'SDG 16: Peace & Justice',
    'SDG 17: Partnerships'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayToggle = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].includes(value)
        ? (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
        : [...(prev[field as keyof typeof prev] as string[]), value]
    }));
  };

  const handleSubmit = () => {
    alert(`✅ Project Registration Submitted Successfully!

📋 Project Details:
• Name: ${formData.projectName}
• Type: ${formData.projectType} - ${formData.subType}
• Location: ${formData.district}, ${formData.state}
• Expected Credits: ${formData.estimatedCredits}

📄 Application ID: PRJ-${Date.now()}
⏱️ Processing Time: 15-30 business days

📧 Confirmation Details:
• Email sent to: ${formData.contactEmail}
• Contact Person: ${formData.contactPerson}
• Organization: ${formData.organization}

🔍 Next Steps:
1. Document verification (5-7 days)
2. Technical review (7-10 days)
3. Validation process (10-15 days)
4. Final approval & registration

📞 For queries: registry@carbonindia.gov.in
🌐 Track status: portal.carbonindia.gov.in`);

    // Reset form
    setCurrentStep(1);
    setFormData({
      projectName: '', projectType: '', subType: '', description: '',
      country: 'India', state: '', district: '', address: '', coordinates: { lat: '', lng: '' },
      methodology: '', creditingPeriod: '10', estimatedCredits: '', implementationDate: '', operationalDate: '',
      co2Reduction: '', additionalBenefits: [], sdgs: [],
      projectCost: '', fundingSource: '', creditPrice: '',
      documents: { pdd: null, eia: null, baseline: null, monitoring: null, stakeholder: null },
      contactPerson: '', contactEmail: '', contactPhone: '', organization: ''
    });
  };

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1: return 'Basic Information';
      case 2: return 'Location & Technical';
      case 3: return 'Environmental Impact';
      case 4: return 'Financial Details';
      case 5: return 'Documents & Contact';
      default: return 'Registration';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={onBack}>← Back</Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">🌱 Register New Project</h1>
              <p className="text-gray-600">Submit your carbon credit project for registration</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Step {currentStep} of 5</div>
            <div className="text-lg font-bold text-green-600">{getStepTitle(currentStep)}</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Progress Bar */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              {[1, 2, 3, 4, 5].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step <= currentStep ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
                  }`}>
                    {step}
                  </div>
                  {step < 5 && <div className={`w-16 h-1 mx-2 ${
                    step < currentStep ? 'bg-green-600' : 'bg-gray-300'
                  }`} />}
                </div>
              ))}
            </div>
            <div className="text-center text-sm text-gray-600">
              Complete all steps to submit your project registration
            </div>
          </CardContent>
        </Card>

        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>📋 Basic Information</CardTitle>
              <p className="text-sm text-gray-600">Provide basic details about your project</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Project Name *</label>
                  <Input
                    placeholder="e.g., Rajasthan Solar Park Phase IV"
                    value={formData.projectName}
                    onChange={(e) => handleInputChange('projectName', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Project Type *</label>
                  <select 
                    className="w-full p-2 border rounded-md"
                    value={formData.projectType}
                    onChange={(e) => handleInputChange('projectType', e.target.value)}
                  >
                    <option value="">Select Project Type</option>
                    {projectTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Sub Type *</label>
                  <select 
                    className="w-full p-2 border rounded-md"
                    value={formData.subType}
                    onChange={(e) => handleInputChange('subType', e.target.value)}
                    disabled={!formData.projectType}
                  >
                    <option value="">Select Sub Type</option>
                    {formData.projectType && projectTypes.find(t => t.value === formData.projectType)?.subTypes.map(sub => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Project Description *</label>
                  <textarea
                    className="w-full p-2 border rounded-md"
                    rows={4}
                    placeholder="Describe your project activities, objectives, and expected outcomes..."
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Location & Technical */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>📍 Location & Technical Details</CardTitle>
              <p className="text-sm text-gray-600">Specify project location and technical information</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">State *</label>
                  <select 
                    className="w-full p-2 border rounded-md"
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                  >
                    <option value="">Select State</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">District *</label>
                  <Input
                    placeholder="e.g., Jodhpur"
                    value={formData.district}
                    onChange={(e) => handleInputChange('district', e.target.value)}
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Full Address *</label>
                  <textarea
                    className="w-full p-2 border rounded-md"
                    rows={2}
                    placeholder="Complete project address..."
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Methodology *</label>
                  <select 
                    className="w-full p-2 border rounded-md"
                    value={formData.methodology}
                    onChange={(e) => handleInputChange('methodology', e.target.value)}
                  >
                    <option value="">Select Methodology</option>
                    {methodologies.map(method => (
                      <option key={method} value={method}>{method}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Crediting Period (years) *</label>
                  <select 
                    className="w-full p-2 border rounded-md"
                    value={formData.creditingPeriod}
                    onChange={(e) => handleInputChange('creditingPeriod', e.target.value)}
                  >
                    <option value="7">7 years</option>
                    <option value="10">10 years</option>
                    <option value="21">21 years (3x7)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Implementation Date *</label>
                  <Input
                    type="date"
                    value={formData.implementationDate}
                    onChange={(e) => handleInputChange('implementationDate', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Expected Operational Date *</label>
                  <Input
                    type="date"
                    value={formData.operationalDate}
                    onChange={(e) => handleInputChange('operationalDate', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Environmental Impact */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>🌍 Environmental Impact</CardTitle>
              <p className="text-sm text-gray-600">Detail the environmental benefits and impact</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Estimated Credits (Annual) *</label>
                  <Input
                    type="number"
                    placeholder="e.g., 50000"
                    value={formData.estimatedCredits}
                    onChange={(e) => handleInputChange('estimatedCredits', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">CO₂ Reduction (tCO₂/year) *</label>
                  <Input
                    type="number"
                    placeholder="e.g., 75000"
                    value={formData.co2Reduction}
                    onChange={(e) => handleInputChange('co2Reduction', e.target.value)}
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Sustainable Development Goals (SDGs)</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-40 overflow-y-auto border rounded-md p-2">
                    {sdgOptions.map(sdg => (
                      <label key={sdg} className="flex items-center space-x-2 text-sm">
                        <input
                          type="checkbox"
                          checked={formData.sdgs.includes(sdg)}
                          onChange={() => handleArrayToggle('sdgs', sdg)}
                        />
                        <span>{sdg}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Additional Benefits</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {['Job Creation', 'Rural Development', 'Air Quality', 'Water Conservation', 'Biodiversity', 'Technology Transfer', 'Energy Security', 'Health Benefits'].map(benefit => (
                      <label key={benefit} className="flex items-center space-x-2 text-sm">
                        <input
                          type="checkbox"
                          checked={formData.additionalBenefits.includes(benefit)}
                          onChange={() => handleArrayToggle('additionalBenefits', benefit)}
                        />
                        <span>{benefit}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Financial Details */}
        {currentStep === 4 && (
          <Card>
            <CardHeader>
              <CardTitle>💰 Financial Details</CardTitle>
              <p className="text-sm text-gray-600">Provide financial information about the project</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Total Project Cost (₹) *</label>
                  <Input
                    type="number"
                    placeholder="e.g., 50000000"
                    value={formData.projectCost}
                    onChange={(e) => handleInputChange('projectCost', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Funding Source *</label>
                  <select 
                    className="w-full p-2 border rounded-md"
                    value={formData.fundingSource}
                    onChange={(e) => handleInputChange('fundingSource', e.target.value)}
                  >
                    <option value="">Select Funding Source</option>
                    <option value="Self-funded">Self-funded</option>
                    <option value="Bank Loan">Bank Loan</option>
                    <option value="Government Grant">Government Grant</option>
                    <option value="Private Investment">Private Investment</option>
                    <option value="International Funding">International Funding</option>
                    <option value="Mixed Funding">Mixed Funding</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Expected Credit Price (₹/credit)</label>
                  <Input
                    type="number"
                    placeholder="e.g., 1200"
                    value={formData.creditPrice}
                    onChange={(e) => handleInputChange('creditPrice', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Expected Annual Revenue (₹)</label>
                  <Input
                    type="number"
                    placeholder="Calculated automatically"
                    value={formData.estimatedCredits && formData.creditPrice ? 
                      (parseInt(formData.estimatedCredits) * parseInt(formData.creditPrice || '0')).toLocaleString() : ''}
                    disabled
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Documents & Contact */}
        {currentStep === 5 && (
          <Card>
            <CardHeader>
              <CardTitle>📄 Documents & Contact Information</CardTitle>
              <p className="text-sm text-gray-600">Upload required documents and provide contact details</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Required Documents */}
                <div>
                  <h3 className="font-semibold mb-4">📋 Required Documents</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { key: 'pdd', label: 'Project Design Document (PDD)', required: true },
                      { key: 'eia', label: 'Environmental Impact Assessment', required: true },
                      { key: 'baseline', label: 'Baseline Study', required: true },
                      { key: 'monitoring', label: 'Monitoring Plan', required: true },
                      { key: 'stakeholder', label: 'Stakeholder Consultation', required: false }
                    ].map(doc => (
                      <div key={doc.key} className="p-4 border-2 border-dashed rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">{doc.label}</span>
                          {doc.required && <Badge className="bg-red-100 text-red-800">Required</Badge>}
                        </div>
                        <Button variant="outline" className="w-full">
                          📎 Choose File
                        </Button>
                        <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX (Max 10MB)</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Contact Information */}
                <div>
                  <h3 className="font-semibold mb-4">👤 Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Contact Person *</label>
                      <Input
                        placeholder="Full Name"
                        value={formData.contactPerson}
                        onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Organization *</label>
                      <Input
                        placeholder="Company/Organization Name"
                        value={formData.organization}
                        onChange={(e) => handleInputChange('organization', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address *</label>
                      <Input
                        type="email"
                        placeholder="contact@company.com"
                        value={formData.contactEmail}
                        onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <Input
                        placeholder="+91 98765 43210"
                        value={formData.contactPhone}
                        onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <Button 
            variant="outline" 
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            ← Previous
          </Button>
          
          {currentStep < 5 ? (
            <Button 
              onClick={() => setCurrentStep(currentStep + 1)}
            >
              Next →
            </Button>
          ) : (
            <Button 
              onClick={handleSubmit}
              className="bg-green-600 hover:bg-green-700"
            >
              🚀 Submit Registration
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
