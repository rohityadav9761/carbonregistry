import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Page, User } from '../App';

interface ProfileSettingsProps {
  onNavigate: (page: Page) => void;
  onBack: () => void;
  user: User | null;
  onUpdateUser: (updatedUser: User) => void;
}

export function ProfileSettings({ onNavigate, onBack, user, onUpdateUser }: ProfileSettingsProps) {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || user?.email || '',
    email: user?.email || '',
    phone: '9876543210',
    organization: user?.companyName || 'Green Energy Corp',
    role: user?.role || 'Manager',
    location: 'Mumbai, Maharashtra',
    bio: 'Carbon registry professional focused on sustainable development',
    website: 'https://greenenergy.com',
    linkedin: 'https://linkedin.com/in/carbonexpert'
  });

  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    marketAlerts: true,
    projectUpdates: false,
    complianceReminders: true,
    tradingNotifications: true,
    monthlyReports: false
  });

  const [security, setSecurity] = useState({
    twoFactorEnabled: false,
    loginAlerts: true,
    sessionTimeout: '30',
    apiAccess: false
  });

  const handleSaveProfile = () => {
    const updatedUser: User = {
      ...user!,
      name: formData.name,
      email: formData.email,
      companyName: formData.organization
    };
    
    onUpdateUser(updatedUser);
    setIsEditing(false);
    alert('✅ Profile Updated!\n\nYour profile information has been successfully updated.');
  };

  const handleChangePassword = () => {
    const currentPassword = prompt('Enter your current password:');
    if (currentPassword) {
      const newPassword = prompt('Enter your new password:');
      if (newPassword) {
        const confirmPassword = prompt('Confirm your new password:');
        if (newPassword === confirmPassword) {
          alert('✅ Password Changed!\n\nYour password has been successfully updated. Please use the new password for your next login.');
        } else {
          alert('❌ Password Mismatch\n\nThe passwords you entered do not match. Please try again.');
        }
      }
    }
  };

  const handleEnable2FA = () => {
    if (security.twoFactorEnabled) {
      if (confirm('Disable Two-Factor Authentication?\n\nThis will reduce your account security. Are you sure?')) {
        setSecurity({...security, twoFactorEnabled: false});
        alert('🔒 Two-Factor Authentication Disabled\n\nYour account security has been reduced. Consider re-enabling 2FA for better protection.');
      }
    } else {
      alert('📱 Enable Two-Factor Authentication\n\nTo enable 2FA:\n1. Download Google Authenticator or similar app\n2. Scan the QR code (demo mode)\n3. Enter the verification code\n\nDemo: 2FA has been enabled for your account.');
      setSecurity({...security, twoFactorEnabled: true});
    }
  };

  const handleDownloadData = () => {
    alert('📦 Download Your Data\n\nYour data package includes:\n• Profile information\n• Transaction history\n• Project data\n• Trading records\n• Compliance reports\n\nA download link will be sent to your email within 24 hours.');
  };

  const handleDeleteAccount = () => {
    if (confirm('⚠️ Delete Account\n\nThis action cannot be undone. All your data will be permanently deleted.\n\nAre you sure you want to delete your account?')) {
      if (confirm('Final Confirmation\n\nType DELETE to confirm account deletion:') && prompt('Type DELETE:') === 'DELETE') {
        alert('🗑️ Account Scheduled for Deletion\n\nYour account will be deleted in 30 days. You can cancel this request by logging in before the deletion date.\n\nA confirmation email has been sent to your registered email address.');
      }
    }
  };

  const handleQuickChangePassword = () => {
    handleChangePassword();
  };

  const handleQuickViewAnalytics = () => {
    alert('📊 Account Analytics\n\n📈 Activity Summary:\n• Login Sessions: 127\n• Data Downloads: 8\n• Settings Changes: 12\n• Security Events: 3\n\n🔒 Security Score: 85%\n📅 Account Age: 8 months\n🌍 Last Login: 2 hours ago\n📱 Active Devices: 3\n\n📄 Detailed analytics available in Security tab.');
  };

  const handleQuickDownloadData = () => {
    handleDownloadData();
  };

  const handleQuickManageAlerts = () => {
    setActiveTab('notifications');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={onBack}>← Back</Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">👤 Profile Settings</h1>
              <p className="text-gray-600">Manage your account and preferences</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="font-semibold">{user?.name || user?.email}</div>
              <div className="text-sm text-gray-600">{user?.userType === 'industry' ? 'Industry Account' : 'Individual Account'}</div>
            </div>
            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
              {(user?.name || user?.email || 'U').charAt(0).toUpperCase()}
            </div>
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
              <Button className="h-16 flex flex-col justify-center" onClick={handleQuickChangePassword}>
                <span className="text-xl mb-1">🔑</span>
                <span className="text-sm">Change Password</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleQuickViewAnalytics}>
                <span className="text-xl mb-1">📊</span>
                <span className="text-sm">View Analytics</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleQuickDownloadData}>
                <span className="text-xl mb-1">📝</span>
                <span className="text-sm">Download Data</span>
              </Button>
              <Button variant="outline" className="h-16 flex flex-col justify-center" onClick={handleQuickManageAlerts}>
                <span className="text-xl mb-1">🔔</span>
                <span className="text-sm">Manage Alerts</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6 bg-white p-1 rounded-lg border">
          {[
            { id: 'profile', label: '👤 Profile Information' },
            { id: 'account', label: '⚙️ Account Settings' },
            { id: 'notifications', label: '🔔 Notifications' },
            { id: 'security', label: '🔒 Security' },
            { id: 'privacy', label: '🛡️ Privacy & Data' }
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

        {/* Profile Information Tab */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>📝 Personal Information</CardTitle>
                    <Button 
                      variant={isEditing ? 'default' : 'outline'}
                      onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                    >
                      {isEditing ? '💾 Save Changes' : '✏️ Edit Profile'}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Full Name</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email Address</label>
                      <Input
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        disabled={!isEditing}
                        type="email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone Number</label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Organization</label>
                      <Input
                        value={formData.organization}
                        onChange={(e) => setFormData({...formData, organization: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Role/Position</label>
                      <Input
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Location</label>
                      <Input
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">Bio</label>
                      <textarea
                        className="w-full p-2 border rounded-md"
                        rows={3}
                        value={formData.bio}
                        onChange={(e) => setFormData({...formData, bio: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Website</label>
                      <Input
                        value={formData.website}
                        onChange={(e) => setFormData({...formData, website: e.target.value})}
                        disabled={!isEditing}
                        type="url"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">LinkedIn</label>
                      <Input
                        value={formData.linkedin}
                        onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
                        disabled={!isEditing}
                        type="url"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>📊 Account Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Account Type:</span>
                      <Badge className="bg-green-100 text-green-800">
                        {user?.userType === 'industry' ? 'Industry' : 'Individual'}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Member Since:</span>
                      <span className="font-semibold">March 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Transactions:</span>
                      <span className="font-semibold">47</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Credits Traded:</span>
                      <span className="font-semibold">2,350</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Verification Status:</span>
                      <Badge className="bg-blue-100 text-blue-800">Verified</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>🏆 Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">🌱</span>
                      <div>
                        <div className="font-semibold">Early Adopter</div>
                        <div className="text-sm text-gray-600">First 1000 users</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">💚</span>
                      <div>
                        <div className="font-semibold">Active Trader</div>
                        <div className="text-sm text-gray-600">50+ transactions</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">🔒</span>
                      <div>
                        <div className="font-semibold">Security Conscious</div>
                        <div className="text-sm text-gray-600">2FA enabled</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Account Settings Tab */}
        {activeTab === 'account' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>🔑 Account Security</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Change Password</h3>
                      <p className="text-sm text-gray-600">Update your account password</p>
                    </div>
                    <Button onClick={handleChangePassword}>Change</Button>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Two-Factor Authentication</h3>
                      <p className="text-sm text-gray-600">Add an extra layer of security</p>
                    </div>
                    <Button 
                      variant={security.twoFactorEnabled ? 'destructive' : 'default'}
                      onClick={handleEnable2FA}
                    >
                      {security.twoFactorEnabled ? 'Disable' : 'Enable'}
                    </Button>
                  </div>

                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Session Timeout</h3>
                      <p className="text-sm text-gray-600">Automatic logout after inactivity</p>
                    </div>
                    <select 
                      className="p-2 border rounded-md"
                      value={security.sessionTimeout}
                      onChange={(e) => setSecurity({...security, sessionTimeout: e.target.value})}
                    >
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="120">2 hours</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>🔗 API Access</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">API Key Access</h3>
                      <p className="text-sm text-gray-600">Enable programmatic access to your account</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={security.apiAccess}
                        onChange={(e) => setSecurity({...security, apiAccess: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  {security.apiAccess && (
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-semibold mb-2">Your API Key</h4>
                      <div className="font-mono text-sm bg-white p-2 rounded border">
                        creg_sk_1234567890abcdef...
                      </div>
                      <p className="text-xs text-gray-600 mt-2">
                        Keep your API key secure and never share it publicly.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <Card>
            <CardHeader>
              <CardTitle>🔔 Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries({
                  emailUpdates: 'Email Updates',
                  marketAlerts: 'Market Price Alerts',
                  projectUpdates: 'New Project Notifications',
                  complianceReminders: 'Compliance Reminders',
                  tradingNotifications: 'Trading Notifications',
                  monthlyReports: 'Monthly Reports'
                }).map(([key, label]) => (
                  <div key={key} className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">{label}</h3>
                      <p className="text-sm text-gray-600">
                        {key === 'emailUpdates' && 'General platform updates and announcements'}
                        {key === 'marketAlerts' && 'Real-time notifications about market changes'}
                        {key === 'projectUpdates' && 'Alerts about new carbon credit projects'}
                        {key === 'complianceReminders' && 'Important compliance deadlines and requirements'}
                        {key === 'tradingNotifications' && 'Updates about your trading activities'}
                        {key === 'monthlyReports' && 'Monthly summary of your account activity'}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifications[key as keyof typeof notifications]}
                        onChange={(e) => setNotifications({
                          ...notifications,
                          [key]: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button 
                  onClick={() => alert('✅ Notification Settings Saved!\n\nYour notification preferences have been updated.')}
                >
                  💾 Save Notification Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>🔒 Security Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Password Security</h3>
                      <Badge className="bg-green-100 text-green-800">Strong</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Last changed: 30 days ago</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Two-Factor Auth</h3>
                      <Badge className={security.twoFactorEnabled ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                        {security.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      {security.twoFactorEnabled ? 'Your account is protected' : 'Enable for better security'}
                    </p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Login Alerts</h3>
                      <Badge className={security.loginAlerts ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}>
                        {security.loginAlerts ? 'Active' : 'Disabled'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">Get notified of unusual login attempts</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">Session Timeout</h3>
                      <Badge className="bg-blue-100 text-blue-800">{security.sessionTimeout} min</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Automatic logout after inactivity</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>🚨 Recent Security Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-green-600">✅</span>
                      <div>
                        <p className="font-semibold">Successful Login</p>
                        <p className="text-sm text-gray-600">Chrome on Windows • Mumbai, India</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">2 hours ago</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-blue-600">🔑</span>
                      <div>
                        <p className="font-semibold">Password Changed</p>
                        <p className="text-sm text-gray-600">Password updated successfully</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">30 days ago</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-yellow-600">⚠️</span>
                      <div>
                        <p className="font-semibold">New Device Login</p>
                        <p className="text-sm text-gray-600">Mobile device • iOS Safari</p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">5 days ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Privacy & Data Tab */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>🛡️ Privacy Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Profile Visibility</h3>
                      <p className="text-sm text-gray-600">Control who can see your profile information</p>
                    </div>
                    <select className="p-2 border rounded-md">
                      <option>Public</option>
                      <option>Verified Users Only</option>
                      <option>Private</option>
                    </select>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Trading History</h3>
                      <p className="text-sm text-gray-600">Show your trading activities to other users</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>📦 Data Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Download Your Data</h3>
                      <p className="text-sm text-gray-600">Get a copy of all your data</p>
                    </div>
                    <Button variant="outline" onClick={handleDownloadData}>
                      📥 Download
                    </Button>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Data Retention</h3>
                      <p className="text-sm text-gray-600">How long we keep your data</p>
                    </div>
                    <select className="p-2 border rounded-md">
                      <option>7 years (Regulatory)</option>
                      <option>5 years</option>
                      <option>3 years</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-600">🗑️ Danger Zone</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border border-red-200 rounded-lg bg-red-50">
                    <h3 className="font-semibold text-red-800 mb-2">Delete Account</h3>
                    <p className="text-sm text-red-600 mb-4">
                      Permanently delete your account and all associated data. This action cannot be undone.
                    </p>
                    <Button variant="destructive" onClick={handleDeleteAccount}>
                      🗑️ Delete Account
                    </Button>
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
