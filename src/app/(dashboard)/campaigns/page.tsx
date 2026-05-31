"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Plus, Send, Calendar, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/campaigns");
      const data = await response.json();
      setCampaigns(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch campaigns", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "COMPLETED": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "SCHEDULED": return <Clock className="h-4 w-4 text-blue-500" />;
      case "SENDING": return <Send className="h-4 w-4 text-yellow-500 animate-pulse" />;
      case "FAILED": return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Campaigns</h1>
        <Link href="/campaigns/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Create Campaign
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {loading ? (
          <p>Loading campaigns...</p>
        ) : campaigns.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Send className="h-12 w-12 text-gray-300 mb-4" />
              <p className="text-gray-500">No campaigns found. Create your first one!</p>
            </CardContent>
          </Card>
        ) : (
          campaigns.map((campaign) => (
            <Card key={campaign.id} className="hover:shadow-md transition-shadow">
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">{campaign.title}</h3>
                    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border ${
                      campaign.status === 'COMPLETED' ? 'bg-green-50 border-green-200 text-green-700' :
                      campaign.status === 'SENDING' ? 'bg-yellow-50 border-yellow-200 text-yellow-700' :
                      campaign.status === 'SCHEDULED' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                      'bg-gray-50 border-gray-200 text-gray-700'
                    }`}>
                      {getStatusIcon(campaign.status)}
                      {campaign.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-1 mb-2">{campaign.content}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Plus className="h-3 w-3" />
                      {campaign._count.contacts} contacts
                    </span>
                    {campaign.scheduledAt && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(campaign.scheduledAt).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link href={`/campaigns/${campaign.id}`}>
                    <Button variant="outline" size="sm">View</Button>
                  </Link>
                  {campaign.status === 'DRAFT' && (
                    <Button size="sm" onClick={() => {/* Trigger manual send */}}>
                      Send Now
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
