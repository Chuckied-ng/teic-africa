import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Settings as SettingsIcon,
  Save,
  RefreshCw,
  Shield,
  Database,
  Mail,
  Globe,
  Lock,
  Users,
  DollarSign,
  Bell,
  Palette,
} from "lucide-react";

const Settings = () => {
  const [settings, setSettings] = useState({
    siteName: "TEIC Platform",
    siteDescription: "The Energy Intelligence Center",
    adminEmail: "admin@teicplatform.com",
    supportEmail: "support@teicplatform.com",
    timezone: "Africa/Lagos",
    currency: "USD",
    freemiumPrice: "0",
    premiumPrice: "29",
    annualPremiumPrice: "290",
    enterprisePrice: "500",
    maxFreeDownloads: "5",
    sessionTimeout: "30",
    enableRegistration: true,
    enableNotifications: true,
    enableAnalytics: true,
    maintenanceMode: false,
    subscriptionTax: "7.5",
    paymentProcessingFee: "2.9",
  });

  const handleSave = () => {
    // Mock save functionality
    console.log("Settings saved:", settings);
  };

  const handleReset = () => {
    // Mock reset functionality
    setSettings({
      siteName: "TEIC Platform",
      siteDescription: "The Energy Intelligence Center",
      adminEmail: "admin@teicplatform.com",
      supportEmail: "support@teicplatform.com",
      timezone: "Africa/Lagos",
      currency: "USD",
      freemiumPrice: "0",
      premiumPrice: "29",
      annualPremiumPrice: "290",
      enterprisePrice: "500",
      maxFreeDownloads: "5",
      sessionTimeout: "30",
      enableRegistration: true,
      enableNotifications: true,
      enableAnalytics: true,
      maintenanceMode: false,
      subscriptionTax: "7.5",
      paymentProcessingFee: "2.9",
    });
  };

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            System Settings
          </h2>
          <p className="text-text-muted mt-1">
            Configure platform settings and system preferences
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleReset}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset to Defaults
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="h-5 w-5" />
              <span>General Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Site Name</label>
              <Input
                value={settings.siteName}
                onChange={(e) =>
                  setSettings({ ...settings, siteName: e.target.value })
                }
                placeholder="Enter site name"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Site Description</label>
              <Input
                value={settings.siteDescription}
                onChange={(e) =>
                  setSettings({ ...settings, siteDescription: e.target.value })
                }
                placeholder="Enter site description"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Timezone</label>
              <Select
                value={settings.timezone}
                onValueChange={(value) =>
                  setSettings({ ...settings, timezone: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Africa/Lagos">
                    Africa/Lagos (WAT)
                  </SelectItem>
                  <SelectItem value="UTC">UTC</SelectItem>
                  <SelectItem value="America/New_York">Eastern Time</SelectItem>
                  <SelectItem value="Europe/London">London Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Currency</label>
              <Select
                value={settings.currency}
                onValueChange={(value) =>
                  setSettings({ ...settings, currency: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="NGN">NGN (₦)</SelectItem>
                  <SelectItem value="EUR">EUR (€)</SelectItem>
                  <SelectItem value="GBP">GBP (£)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Contact Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>Contact Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Admin Email</label>
              <Input
                type="email"
                value={settings.adminEmail}
                onChange={(e) =>
                  setSettings({ ...settings, adminEmail: e.target.value })
                }
                placeholder="Enter admin email"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Support Email</label>
              <Input
                type="email"
                value={settings.supportEmail}
                onChange={(e) =>
                  setSettings({ ...settings, supportEmail: e.target.value })
                }
                placeholder="Enter support email"
              />
            </div>
          </CardContent>
        </Card>

        {/* Subscription Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5" />
              <span>Subscription Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Freemium Price</label>
              <Input
                type="number"
                value={settings.freemiumPrice}
                onChange={(e) =>
                  setSettings({ ...settings, freemiumPrice: e.target.value })
                }
                placeholder="0"
              />
            </div>
            <div>
              <label className="text-sm font-medium">
                Premium Price (Monthly)
              </label>
              <Input
                type="number"
                value={settings.premiumPrice}
                onChange={(e) =>
                  setSettings({ ...settings, premiumPrice: e.target.value })
                }
                placeholder="29"
              />
            </div>
            <div>
              <label className="text-sm font-medium">
                Premium Price (Annual)
              </label>
              <Input
                type="number"
                value={settings.annualPremiumPrice}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    annualPremiumPrice: e.target.value,
                  })
                }
                placeholder="290"
              />
            </div>
            <div>
              <label className="text-sm font-medium">
                Enterprise Price (Monthly)
              </label>
              <Input
                type="number"
                value={settings.enterprisePrice}
                onChange={(e) =>
                  setSettings({ ...settings, enterprisePrice: e.target.value })
                }
                placeholder="500"
              />
            </div>
            <div>
              <label className="text-sm font-medium">
                Max Free Downloads per Month
              </label>
              <Input
                type="number"
                value={settings.maxFreeDownloads}
                onChange={(e) =>
                  setSettings({ ...settings, maxFreeDownloads: e.target.value })
                }
                placeholder="5"
              />
            </div>
            <div>
              <label className="text-sm font-medium">
                Subscription Tax (%)
              </label>
              <Input
                type="number"
                step="0.1"
                value={settings.subscriptionTax}
                onChange={(e) =>
                  setSettings({ ...settings, subscriptionTax: e.target.value })
                }
                placeholder="7.5"
              />
            </div>
            <div>
              <label className="text-sm font-medium">
                Payment Processing Fee (%)
              </label>
              <Input
                type="number"
                step="0.1"
                value={settings.paymentProcessingFee}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    paymentProcessingFee: e.target.value,
                  })
                }
                placeholder="2.9"
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Security Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">
                Session Timeout (minutes)
              </label>
              <Input
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) =>
                  setSettings({ ...settings, sessionTimeout: e.target.value })
                }
                placeholder="30"
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Enable Registration
                </label>
                <Badge
                  variant={settings.enableRegistration ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      enableRegistration: !settings.enableRegistration,
                    })
                  }
                >
                  {settings.enableRegistration ? "Enabled" : "Disabled"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Maintenance Mode</label>
                <Badge
                  variant={settings.maintenanceMode ? "destructive" : "outline"}
                  className="cursor-pointer"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      maintenanceMode: !settings.maintenanceMode,
                    })
                  }
                >
                  {settings.maintenanceMode ? "Active" : "Inactive"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Palette className="h-5 w-5" />
              <span>Feature Settings</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Enable Notifications
                </label>
                <Badge
                  variant={settings.enableNotifications ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      enableNotifications: !settings.enableNotifications,
                    })
                  }
                >
                  {settings.enableNotifications ? "Enabled" : "Disabled"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Enable Analytics</label>
                <Badge
                  variant={settings.enableAnalytics ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      enableAnalytics: !settings.enableAnalytics,
                    })
                  }
                >
                  {settings.enableAnalytics ? "Enabled" : "Disabled"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="h-5 w-5" />
              <span>System Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 border rounded-lg">
                <div className="text-lg font-bold text-green-600">Online</div>
                <div className="text-sm text-gray-600">Database</div>
              </div>
              <div className="text-center p-3 border rounded-lg">
                <div className="text-lg font-bold text-green-600">Active</div>
                <div className="text-sm text-gray-600">API Services</div>
              </div>
              <div className="text-center p-3 border rounded-lg">
                <div className="text-lg font-bold text-blue-600">99.9%</div>
                <div className="text-sm text-gray-600">Uptime</div>
              </div>
              <div className="text-center p-3 border rounded-lg">
                <div className="text-lg font-bold text-purple-600">2.1GB</div>
                <div className="text-sm text-gray-600">Storage Used</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
