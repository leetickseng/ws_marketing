"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Settings as SettingsIcon, Save, Database, Globe } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    whatsappApiUrl: "",
    whatsappApiKey: "",
    whatsappInstance: "",
    companyName: "Test Company",
  });
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success("Settings saved successfully!");
    }, 1000);
  };

  return (
    <DashboardLayout>
      <div className="flex items-center gap-2 mb-8">
        <SettingsIcon className="h-8 w-8 text-whatsapp-dark" />
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Globe className="h-5 w-5 text-blue-500" />
              Company Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Company Name</label>
                <Input
                  value={settings.companyName}
                  onChange={(e) => setSettings({...settings, companyName: e.target.value})}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Database className="h-5 w-5 text-whatsapp-green" />
              WhatsApp Integration (Evolution API)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Evolution API URL</label>
                <Input
                  placeholder="https://api.evolution.com"
                  value={settings.whatsappApiUrl}
                  onChange={(e) => setSettings({...settings, whatsappApiUrl: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">API Key</label>
                <Input
                  type="password"
                  placeholder="Your Evolution API Key"
                  value={settings.whatsappApiKey}
                  onChange={(e) => setSettings({...settings, whatsappApiKey: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Instance Name</label>
                <Input
                  placeholder="e.g., Marketing-Unit-1"
                  value={settings.whatsappInstance}
                  onChange={(e) => setSettings({...settings, whatsappInstance: e.target.value})}
                />
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-4">
              <div className="flex">
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    Make sure your Evolution API instance is running and reachable.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={loading}>
            <Save className="mr-2 h-4 w-4" />
            {loading ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
