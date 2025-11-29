import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Plus, Upload, MapPin, Building, TreePine, Zap, Truck, Recycle } from 'lucide-react';

interface ProjectRegistrationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectRegistration({ isOpen, onClose }: ProjectRegistrationProps) {
  const [formData, setFormData] = useState({
    projectName: '',
    projectType: '',
    location: '',
    state: '',
    district: '',
    estimatedCredits: '',
    description: '',
    startDate: '',
    duration: '',
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectTypes = [
    { id: 'renewable-energy', name: 'Renewable Energy', icon: <Zap className="h-4 w-4" />, desc: 'Solar, Wind, Hydro power projects' },
    { id: 'forestry', name: 'Forestry & Land Use', icon: <TreePine className="h-4 w-4" />, desc: 'Afforestation, forest conservation' },
    { id: 'agriculture', name: 'Agriculture', icon: <Building className="h-4 w-4" />, desc: 'Sustainable farming practices' },
    { id: 'waste-management', name: 'Waste Management', icon: <Recycle className="h-4 w-4" />, desc: 'Waste to energy, recycling' },
    { id: 'transportation', name: 'Transportation', icon: <Truck className="h-4 w-4" />, desc: 'Clean transport solutions' },
  ];

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert(`🎉 Project Registration Successful!

📋 Project Details:
• Name: ${formData.projectName}
• Type: ${projectTypes.find(t => t.id === formData.projectType)?.name || 'Not selected'}
• Location: ${formData.district}, ${formData.state}
• Estimated Credits: ${formData.estimatedCredits}

🔄 What happens next:
1. Technical review (5-7 business days)
2. Site verification (if required)
3. Documentation verification
4. Project approval & registration
5. Start generating carbon credits!

📧 You'll receive updates via email at ${formData.email}
📱 Track progress in your dashboard

Thank you for contributing to India's carbon neutrality goals! 🌱`);

    setIsSubmitting(false);
    setCurrentStep(1);
    setFormData({
      projectName: '', projectType: '', location: '', state: '', district: '',
      estimatedCredits: '', description: '', startDate: '', duration: '',
      organizationName: '', contactPerson: '', email: '', phone: '',
    });
    onClose();
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="projectName">Project Name *</Label>
              <Input
                id="projectName"
                value={formData.projectName}
                onChange={(e) => handleInputChange('projectName', e.target.value)}
                placeholder="e.g., Solar Farm - Rajasthan Phase 1"
              />
            </div>
            
            <div>
              <Label>Project Type *</Label>
              <div className="grid grid-cols-1 gap-3 mt-2">
                {projectTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                      formData.projectType === type.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleInputChange('projectType', type.id)}
                  >
                    <div className="flex items-center space-x-2">
                      {type.icon}
                      <div>
                        <div className="font-medium">{type.name}</div>
                        <div className="text-xs text-gray-500">{type.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="state">State *</Label>
                <select
                  id="state"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                >
                  <option value="">Select State</option>
                  {indianStates.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <Label htmlFor="district">District *</Label>
                <Input
                  id="district"
                  value={formData.district}
                  onChange={(e) => handleInputChange('district', e.target.value)}
                  placeholder="District name"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="estimatedCredits">Estimated Annual Carbon Credits</Label>
              <Input
                id="estimatedCredits"
                type="number"
                value={formData.estimatedCredits}
                onChange={(e) => handleInputChange('estimatedCredits', e.target.value)}
                placeholder="e.g., 1000"
              />
              <p className="text-xs text-gray-500 mt-1">Expected carbon credits per year (in tonnes CO₂eq)</p>
            </div>

            <div>
              <Label htmlFor="description">Project Description *</Label>
              <textarea
                id="description"
                className="w-full p-2 border border-gray-300 rounded-md h-20"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your project, its environmental impact, and methodology..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startDate">Project Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="duration">Project Duration (years)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={formData.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  placeholder="e.g., 10"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="organizationName">Organization Name *</Label>
              <Input
                id="organizationName"
                value={formData.organizationName}
                onChange={(e) => handleInputChange('organizationName', e.target.value)}
                placeholder="Your company/organization name"
              />
            </div>

            <div>
              <Label htmlFor="contactPerson">Contact Person *</Label>
              <Input
                id="contactPerson"
                value={formData.contactPerson}
                onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                placeholder="Project manager/contact person name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="contact@company.com"
                />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">Upload Project Documents</p>
              <p className="text-xs text-gray-400">
                PDD (Project Design Document), Environmental Impact Assessment, etc.
              </p>
              <Button variant="outline" size="sm" className="mt-2">
                Select Files
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Plus className="h-5 w-5 mr-2 text-green-600" />
            Register New Carbon Project
          </DialogTitle>
          <DialogDescription>
            Step {currentStep} of 3 - Register your project in India Carbon Registry
          </DialogDescription>
        </DialogHeader>

        <div className="mb-4">
          <div className="flex justify-between items-center">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`flex items-center ${step !== 3 ? 'flex-1' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= currentStep
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {step}
                </div>
                <div className="ml-2 text-xs">
                  {step === 1 && 'Project Info'}
                  {step === 2 && 'Details'}
                  {step === 3 && 'Contact'}
                </div>
                {step !== 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step < currentStep ? 'bg-green-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {renderStep()}

        <DialogFooter>
          <div className="flex justify-between w-full">
            <Button
              variant="outline"
              onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : onClose()}
            >
              {currentStep > 1 ? 'Previous' : 'Cancel'}
            </Button>
            
            {currentStep < 3 ? (
              <Button
                onClick={() => setCurrentStep(currentStep + 1)}
                disabled={
                  (currentStep === 1 && (!formData.projectName || !formData.projectType || !formData.state)) ||
                  (currentStep === 2 && !formData.description)
                }
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting || !formData.organizationName || !formData.contactPerson || !formData.email}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Registration'}
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
