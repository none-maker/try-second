import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings as SettingsIcon, User, Bell, Shield, Database, Save } from "lucide-react";

export default function Settings() {
  const handleSaveSettings = () => {
    // TODO: Save settings
    console.log("Save settings");
  };

  const handleExportData = () => {
    // TODO: Export all data
    console.log("Export data");
  };

  const handleResetSettings = () => {
    // TODO: Reset to defaults
    console.log("Reset settings");
  };

  return (
    <div className="flex-1 overflow-auto">
      <DashboardHeader 
        title="Settings" 
        subtitle="Manage your account and application preferences"
      />
      
      <div className="p-8 max-w-4xl">
        <div className="mb-6">
          <Button onClick={handleSaveSettings} data-testid="button-save-settings">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>

        <div className="space-y-6">
          {/* Profile Settings */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-lg font-semibold">Profile Settings</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="Enter your first name" data-testid="input-first-name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Enter your last name" data-testid="input-last-name" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="Enter your email" data-testid="input-email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input id="company" placeholder="Enter your company name" data-testid="input-company" />
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Bell className="w-5 h-5 text-green-600" />
                <CardTitle className="text-lg font-semibold">Notification Settings</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive email alerts for important updates</p>
                </div>
                <Switch data-testid="switch-email-notifications" />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Maintenance Alerts</Label>
                  <p className="text-sm text-muted-foreground">Get notified about new maintenance requests</p>
                </div>
                <Switch data-testid="switch-maintenance-alerts" />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Lease Expiration Reminders</Label>
                  <p className="text-sm text-muted-foreground">Alerts for upcoming lease expirations</p>
                </div>
                <Switch data-testid="switch-lease-reminders" />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Payment Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive alerts for rent payments and receipts</p>
                </div>
                <Switch data-testid="switch-payment-notifications" />
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-red-600" />
                <CardTitle className="text-lg font-semibold">Security Settings</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input id="currentPassword" type="password" placeholder="Enter current password" data-testid="input-current-password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" placeholder="Enter new password" data-testid="input-new-password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input id="confirmPassword" type="password" placeholder="Confirm new password" data-testid="input-confirm-password" />
              </div>
              <Button variant="outline" data-testid="button-change-password">
                Change Password
              </Button>
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Database className="w-5 h-5 text-purple-600" />
                <CardTitle className="text-lg font-semibold">Data Management</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Auto-backup</Label>
                  <p className="text-sm text-muted-foreground">Automatically backup your data weekly</p>
                </div>
                <Switch defaultChecked data-testid="switch-auto-backup" />
              </div>
              <Separator />
              <div className="flex flex-col sm:flex-row gap-2">
                <Button variant="outline" onClick={handleExportData} data-testid="button-export-data">
                  <Database className="w-4 h-4 mr-2" />
                  Export All Data
                </Button>
                <Button variant="destructive" onClick={handleResetSettings} data-testid="button-reset-settings">
                  Reset to Defaults
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}