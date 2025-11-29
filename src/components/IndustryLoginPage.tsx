import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Building2, 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  AlertCircle, 
  CheckCircle, 
  Phone, 
  MapPin,
  User,
  FileText,
  Factory
} from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider, isDemoMode } from '../config/firebase';
import { Page, User as UserType } from '../App';

interface IndustryLoginPageProps {
  onNavigate: (page: Page) => void;
  onLogin: (user: UserType, token: string) => void;
}

interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface RegisterFormData {
  // Company Information
  companyName: string;
  companyType: string;
  industry: string;
  registrationNumber: string;
  gstNumber: string;
  
  // Contact Information
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  
  // Address
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  
  // Contact Person
  contactPerson: {
    name: string;
    designation: string;
    email: string;
    phone: string;
  };
}

const companyTypes = [
  'Manufacturing',
  'Energy',
  'Transportation',
  'Agriculture', 
  'Construction',
  'Waste Management',
  'Other'
];

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

export function IndustryLoginPage({ onNavigate, onLogin }: IndustryLoginPageProps) {
  const [activeTab, setActiveTab] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  // No auto-login - keep normal form

  const [loginForm, setLoginForm] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: false
  });

  const [registerForm, setRegisterForm] = useState<RegisterFormData>({
    companyName: '',
    companyType: '',
    industry: '',
    registrationNumber: '',
    gstNumber: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    address: {
      street: '',
      city: '',
      state: '',
      pincode: ''
    },
    contactPerson: {
      name: '',
      designation: '',
      email: '',
      phone: ''
    }
  });

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setLoginForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (error) setError('');
  };

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setRegisterForm(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof RegisterFormData] as any),
          [child]: value
        }
      }));
    } else {
      setRegisterForm(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    if (error) setError('');
  };

  const handleSelectChange = (name: string, value: string) => {
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setRegisterForm(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof RegisterFormData] as any),
          [child]: value
        }
      }));
    } else {
      setRegisterForm(prev => ({
        ...prev,
        [name]: value
      }));
    }
    if (error) setError('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    console.log('🔍 Attempting industry login with:', loginForm.email);

    try {
      const response = await fetch('http://localhost:5000/api/industry-auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginForm),
      });

      console.log('📡 Login response status:', response.status);
      const data = await response.json();
      console.log('📊 Login response data:', data);

      if (data.success) {
        setSuccess('Login successful! Welcome to your dashboard.');
        console.log('✅ Login successful, calling onLogin...');
        onLogin({ ...data.data.user, userType: 'industry' }, data.data.token);
      } else {
        console.log('❌ Login failed:', data.message);
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      console.error('💥 Network error during login:', err);
      setError('Network error. Please check if the backend server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    // Basic validation
    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (registerForm.password.length < 8) {
      setError('Password must be at least 8 characters long');
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/industry-auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registerForm),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Registration successful! You can now access your dashboard.');
        // Ensure the app knows this is an industry user so it opens the Industry Dashboard
        onLogin({ ...data.data.user, userType: 'industry' }, data.data.token);
      } else {
        if (data.errors && Array.isArray(data.errors)) {
          setError(data.errors.join(', '));
        } else {
          setError(data.message);
        }
      }
    } catch (err) {
      setError('Network error. Please check if the backend server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  // Google Sign-in handler for Industry
  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    setError('');
    setSuccess('');

    // Check if we're in demo mode
    if (isDemoMode) {
      try {
        // Simulate Firebase login for demo
        const demoIndustry = {
          _id: 'google-industry-' + Date.now(),
          companyName: 'Google Industries Pvt Ltd',
          companyType: 'Technology',
          industry: 'Information Technology',
          registrationNumber: 'CIN-U72900KA2015PTC123456',
          gstNumber: '29AAAAA0000A1Z5',
          email: 'google-industry@gmail.com',
          phone: '9876543210',
          address: {
            street: 'Google Campus, Whitefield',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560066',
            country: 'India'
          },
          contactPerson: {
            name: 'Sundar Pichai',
            designation: 'CEO',
            email: 'sundar@google-industry.com',
            phone: '9876543210'
          },
          isVerified: true,
          isActive: true,
          complianceStatus: 'Compliant',
          carbonCredits: 2500,
          emissionData: [{
            year: 2024,
            totalEmissions: 2100,
            scope1: 800,
            scope2: 700,
            scope3: 600,
            reportedAt: new Date()
          }]
        };

        const demoToken = 'google-industry-token-' + Date.now();
        
        setSuccess('Google sign-in successful! Welcome to Industry Portal.');
        // Map demo industry data to User format
        const mappedUser = {
          id: demoIndustry._id,
          name: demoIndustry.companyName,
          email: demoIndustry.email,
          role: 'industry',
          status: 'active',
          userType: 'industry' as const,
          companyName: demoIndustry.companyName,
          companyType: demoIndustry.companyType,
          industry: demoIndustry.industry,
          carbonCredits: demoIndustry.carbonCredits,
          complianceStatus: demoIndustry.complianceStatus
        };
        
        onLogin(mappedUser, demoToken);
        
      } catch (error) {
        setError('Google sign-in failed. Please try again.');
        console.error('Google sign-in error:', error);
      } finally {
        setIsGoogleLoading(false);
      }
      return;
    }

    try {
      // Real Firebase Google Sign-in popup
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Get Firebase ID token
      const idToken = await user.getIdToken();

      // For industry users, we need to create a company profile
      // This could redirect to a company registration form
      // For now, we'll create a basic industry profile
      const industryData = {
        companyName: user.displayName + ' Industries',
        companyType: 'Other',
        industry: 'Technology',
        email: user.email,
        contactPerson: {
          name: user.displayName,
          email: user.email,
          designation: 'Administrator',
          phone: '9876543210'
        }
      };

      // Send to backend for verification and user creation
      const response = await fetch('http://localhost:5000/api/industry-auth/google-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          idToken,
          user: {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL
          },
          industryData
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Google sign-in successful! Welcome to Industry Portal.');
        onLogin(data.data.user, data.data.token);
      } else {
        setError(data.message || 'Google sign-in failed');
      }
    } catch (error: any) {
      console.error('Firebase Google Sign-in error:', error);
      if (error.code === 'auth/popup-closed-by-user') {
        setError('Sign-in cancelled. Please try again.');
      } else if (error.code === 'auth/popup-blocked') {
        setError('Popup blocked. Please allow popups and try again.');
      } else {
        setError('Google sign-in failed. Please try again.');
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-xl border-0">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="bg-green-600 p-3 rounded-full">
              <Factory className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-primary">
            Industry Portal
          </CardTitle>
          <CardDescription className="text-base">
            India Carbon Registry - Industrial Carbon Management System
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register Company</TabsTrigger>
            </TabsList>

            {/* Success/Error Messages */}
            {success && (
              <div className="mt-4 bg-green-50 border border-green-200 rounded-md p-3 flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span className="text-sm text-green-700">{success}</span>
              </div>
            )}

            {error && (
              <div className="mt-4 bg-red-50 border border-red-200 rounded-md p-3 flex items-center space-x-2">
                <AlertCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                <span className="text-sm text-red-700">{error}</span>
              </div>
            )}

            {/* Company Login Info */}
            <div className="mt-6 mb-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <Factory className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-800">Industry Carbon Registry Portal</h3>
                  <p className="text-blue-600 font-medium">Universal Access for All Companies</p>
                  <p className="text-sm text-gray-600 mt-2">Any company can login and access the same comprehensive dashboard with personalized data</p>
                </div>
              </div>
            </div>

            {/* Login Tab */}
            <TabsContent value="login" className="space-y-4">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Company Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={loginForm.email}
                      onChange={handleLoginChange}
                      placeholder="Any company email (e.g., admin@yourcompany.com)"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={loginForm.password}
                      onChange={handleLoginChange}
                      placeholder="Any password (demo mode)"
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <input
                      id="rememberMe"
                      name="rememberMe"
                      type="checkbox"
                      checked={loginForm.rememberMe}
                      onChange={handleLoginChange}
                      className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label htmlFor="rememberMe" className="text-sm text-gray-600">
                      Remember me
                    </label>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </>
                  ) : (
                    'Sign In to Portal'
                  )}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">Or continue with</span>
                </div>
              </div>

              {/* Google Sign-in Button for Industry */}
              <Button
                type="button"
                variant="outline"
                className="w-full border-gray-300 hover:bg-gray-50"
                onClick={handleGoogleSignIn}
                disabled={isGoogleLoading}
              >
                {isGoogleLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                    Connecting with Google...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Sign in with Google (Industry)
                  </>
                )}
              </Button>
            </TabsContent>

            {/* Register Tab */}
            <TabsContent value="register" className="space-y-4">
              <form onSubmit={handleRegister} className="space-y-6">
                {/* Company Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <Building2 className="mr-2 h-5 w-5" />
                    Company Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name *</Label>
                      <Input
                        id="companyName"
                        name="companyName"
                        value={registerForm.companyName}
                        onChange={handleRegisterChange}
                        placeholder="Enter company name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyType">Company Type *</Label>
                      <Select onValueChange={(value) => handleSelectChange('companyType', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select company type" />
                        </SelectTrigger>
                        <SelectContent>
                          {companyTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry Sector *</Label>
                      <Input
                        id="industry"
                        name="industry"
                        value={registerForm.industry}
                        onChange={handleRegisterChange}
                        placeholder="e.g., Steel, Cement, Textile"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="registrationNumber">Registration Number *</Label>
                      <Input
                        id="registrationNumber"
                        name="registrationNumber"
                        value={registerForm.registrationNumber}
                        onChange={handleRegisterChange}
                        placeholder="Company registration number"
                        required
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="gstNumber">GST Number *</Label>
                      <Input
                        id="gstNumber"
                        name="gstNumber"
                        value={registerForm.gstNumber}
                        onChange={handleRegisterChange}
                        placeholder="22AAAAA0000A1Z5"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <Mail className="mr-2 h-5 w-5" />
                    Contact Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Company Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={registerForm.email}
                        onChange={handleRegisterChange}
                        placeholder="company@example.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={registerForm.phone}
                        onChange={handleRegisterChange}
                        placeholder="9876543210"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password *</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          value={registerForm.password}
                          onChange={handleRegisterChange}
                          placeholder="Minimum 8 characters"
                          className="pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password *</Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={registerForm.confirmPassword}
                          onChange={handleRegisterChange}
                          placeholder="Re-enter password"
                          className="pr-10"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Address Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <MapPin className="mr-2 h-5 w-5" />
                    Address Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="address.street">Street Address *</Label>
                      <Input
                        id="address.street"
                        name="address.street"
                        value={registerForm.address.street}
                        onChange={handleRegisterChange}
                        placeholder="Enter complete address"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address.city">City *</Label>
                      <Input
                        id="address.city"
                        name="address.city"
                        value={registerForm.address.city}
                        onChange={handleRegisterChange}
                        placeholder="City name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address.state">State *</Label>
                      <Select onValueChange={(value) => handleSelectChange('address.state', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent>
                          {indianStates.map((state) => (
                            <SelectItem key={state} value={state}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="address.pincode">Pincode *</Label>
                      <Input
                        id="address.pincode"
                        name="address.pincode"
                        value={registerForm.address.pincode}
                        onChange={handleRegisterChange}
                        placeholder="123456"
                        maxLength={6}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Person Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <User className="mr-2 h-5 w-5" />
                    Primary Contact Person
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactPerson.name">Name *</Label>
                      <Input
                        id="contactPerson.name"
                        name="contactPerson.name"
                        value={registerForm.contactPerson.name}
                        onChange={handleRegisterChange}
                        placeholder="Contact person name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contactPerson.designation">Designation *</Label>
                      <Input
                        id="contactPerson.designation"
                        name="contactPerson.designation"
                        value={registerForm.contactPerson.designation}
                        onChange={handleRegisterChange}
                        placeholder="e.g., Environmental Manager"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contactPerson.email">Email *</Label>
                      <Input
                        id="contactPerson.email"
                        name="contactPerson.email"
                        type="email"
                        value={registerForm.contactPerson.email}
                        onChange={handleRegisterChange}
                        placeholder="person@company.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contactPerson.phone">Phone *</Label>
                      <Input
                        id="contactPerson.phone"
                        name="contactPerson.phone"
                        value={registerForm.contactPerson.phone}
                        onChange={handleRegisterChange}
                        placeholder="9876543210"
                        required
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Registering Company...
                    </>
                  ) : (
                    'Register Company'
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="text-center mt-6 space-y-2">
            <button
              onClick={() => onNavigate('landing')}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              ← Back to Home
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Demo Credentials */}
      <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border max-w-sm">
        <h3 className="font-semibold text-sm mb-2 text-green-600">🏦 Demo Login</h3>
        <div className="text-xs space-y-2 text-gray-600">
          <div className="p-2 bg-blue-50 rounded border">
            <div><strong>✨ Any Email + Password Works!</strong></div>
            <div><strong>Email:</strong> Any email (yours works!)</div>
            <div><strong>Password:</strong> demo123456</div>
            <div className="text-blue-600 mt-1">Try: Varnitgujjar60@gmail.com</div>
          </div>
          <div className="text-xs text-gray-500 mt-2">
            • Use 'coal' in email for negative credits<br/>
            • Any other email gets positive credits<br/>
            • Password must be: demo123456
          </div>
        </div>
      </div>
    </div>
  );
}
