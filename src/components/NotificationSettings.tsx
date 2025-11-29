import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Bell, Check, Mail, MessageSquare, Smartphone, AlertTriangle } from 'lucide-react';

interface NotificationSettings {
  emailNotifications: {
    projectUpdates: boolean;
    creditTransactions: boolean;
    marketAlerts: boolean;
    weeklyReports: boolean;
    systemUpdates: boolean;
  };
  pushNotifications: {
    projectUpdates: boolean;
    creditTransactions: boolean;
    marketAlerts: boolean;
    systemAlerts: boolean;
  };
  smsNotifications: {
    criticalAlerts: boolean;
    transactionConfirmations: boolean;
  };
}

interface NotificationSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationSettings({ isOpen, onClose }: NotificationSettingsProps) {
  const [settings, setSettings] = useState<NotificationSettings>({
    emailNotifications: {
      projectUpdates: true,
      creditTransactions: true,
      marketAlerts: false,
      weeklyReports: true,
      systemUpdates: true,
    },
    pushNotifications: {
      projectUpdates: true,
      creditTransactions: true,
      marketAlerts: true,
      systemAlerts: true,
    },
    smsNotifications: {
      criticalAlerts: true,
      transactionConfirmations: false,
    },
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Fetch notification settings on component mount
  useEffect(() => {
    if (isOpen) {
      fetchNotificationSettings();
    }
  }, [isOpen]);

  const fetchNotificationSettings = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://localhost:5000/api/dashboard/notifications/settings', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.data.settings) {
          setSettings(data.data.settings);
        }
      }
    } catch (error) {
      console.error('Error fetching notification settings:', error);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaved(false);

    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://localhost:5000/api/dashboard/notifications/settings', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ settings }),
      });

      if (response.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } catch (error) {
      console.error('Error saving notification settings:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const updateEmailNotification = (key: keyof NotificationSettings['emailNotifications'], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      emailNotifications: {
        ...prev.emailNotifications,
        [key]: value,
      },
    }));
  };

  const updatePushNotification = (key: keyof NotificationSettings['pushNotifications'], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      pushNotifications: {
        ...prev.pushNotifications,
        [key]: value,
      },
    }));
  };

  const updateSmsNotification = (key: keyof NotificationSettings['smsNotifications'], value: boolean) => {
    setSettings(prev => ({
      ...prev,
      smsNotifications: {
        ...prev.smsNotifications,
        [key]: value,
      },
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Bell className="h-5 w-5 mr-2 text-blue-600" />
            Notification Settings
          </DialogTitle>
          <DialogDescription>
            Configure how you want to be notified about important updates and activities.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Email Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Mail className="h-4 w-4 mr-2 text-green-600" />
                Email Notifications
              </CardTitle>
              <CardDescription>
                Receive updates and alerts via email
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Project Updates</Label>
                  <p className="text-xs text-muted-foreground">Notifications about project status changes</p>
                </div>
                <Switch
                  checked={settings.emailNotifications.projectUpdates}
                  onCheckedChange={(value) => updateEmailNotification('projectUpdates', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Credit Transactions</Label>
                  <p className="text-xs text-muted-foreground">Buy/sell confirmations and transaction updates</p>
                </div>
                <Switch
                  checked={settings.emailNotifications.creditTransactions}
                  onCheckedChange={(value) => updateEmailNotification('creditTransactions', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Market Alerts</Label>
                  <p className="text-xs text-muted-foreground">Price changes and market opportunities</p>
                </div>
                <Switch
                  checked={settings.emailNotifications.marketAlerts}
                  onCheckedChange={(value) => updateEmailNotification('marketAlerts', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Weekly Reports</Label>
                  <p className="text-xs text-muted-foreground">Weekly summary of your activities</p>
                </div>
                <Switch
                  checked={settings.emailNotifications.weeklyReports}
                  onCheckedChange={(value) => updateEmailNotification('weeklyReports', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">System Updates</Label>
                  <p className="text-xs text-muted-foreground">Platform updates and maintenance notifications</p>
                </div>
                <Switch
                  checked={settings.emailNotifications.systemUpdates}
                  onCheckedChange={(value) => updateEmailNotification('systemUpdates', value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Push Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Smartphone className="h-4 w-4 mr-2 text-blue-600" />
                Push Notifications
              </CardTitle>
              <CardDescription>
                Real-time notifications in your browser or mobile app
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Project Updates</Label>
                  <p className="text-xs text-muted-foreground">Instant project notifications</p>
                </div>
                <Switch
                  checked={settings.pushNotifications.projectUpdates}
                  onCheckedChange={(value) => updatePushNotification('projectUpdates', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Credit Transactions</Label>
                  <p className="text-xs text-muted-foreground">Real-time transaction alerts</p>
                </div>
                <Switch
                  checked={settings.pushNotifications.creditTransactions}
                  onCheckedChange={(value) => updatePushNotification('creditTransactions', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Market Alerts</Label>
                  <p className="text-xs text-muted-foreground">Instant market movement notifications</p>
                </div>
                <Switch
                  checked={settings.pushNotifications.marketAlerts}
                  onCheckedChange={(value) => updatePushNotification('marketAlerts', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">System Alerts</Label>
                  <p className="text-xs text-muted-foreground">Critical system notifications</p>
                </div>
                <Switch
                  checked={settings.pushNotifications.systemAlerts}
                  onCheckedChange={(value) => updatePushNotification('systemAlerts', value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* SMS Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <MessageSquare className="h-4 w-4 mr-2 text-purple-600" />
                SMS Notifications
              </CardTitle>
              <CardDescription>
                Text message alerts for critical updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Critical Alerts</Label>
                  <p className="text-xs text-muted-foreground">Emergency notifications and security alerts</p>
                </div>
                <Switch
                  checked={settings.smsNotifications.criticalAlerts}
                  onCheckedChange={(value) => updateSmsNotification('criticalAlerts', value)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Transaction Confirmations</Label>
                  <p className="text-xs text-muted-foreground">SMS confirmations for large transactions</p>
                </div>
                <Switch
                  checked={settings.smsNotifications.transactionConfirmations}
                  onCheckedChange={(value) => updateSmsNotification('transactionConfirmations', value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter className="flex items-center justify-between">
          <div className="flex items-center text-sm text-muted-foreground">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Changes are saved automatically
          </div>
          <div className="flex items-center space-x-2">
            {saved && (
              <div className="flex items-center text-green-600 text-sm">
                <Check className="h-4 w-4 mr-1" />
                Saved
              </div>
            )}
            <Button onClick={onClose} variant="outline">
              Close
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
