"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Users, Send, CheckCircle, AlertCircle, MessageSquare, ArrowUpRight } from "lucide-react";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalContacts: 0,
    totalCampaigns: 0,
    messagesSent: 0,
    failedMessages: 0,
  });

  useEffect(() => {
    // In a real app, fetch these from an API
    setStats({
      totalContacts: 1250,
      totalCampaigns: 15,
      messagesSent: 8500,
      failedMessages: 120,
    });
  }, []);

  const cards = [
    { title: "Total Contacts", value: stats.totalContacts, icon: Users, color: "text-blue-600" },
    { title: "Total Campaigns", value: stats.totalCampaigns, icon: Send, color: "text-purple-600" },
    { title: "Messages Sent", value: stats.messagesSent, icon: CheckCircle, color: "text-whatsapp-green" },
    { title: "Failed Messages", value: stats.failedMessages, icon: AlertCircle, color: "text-red-600" },
  ];

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-gray-500">{card.title}</CardTitle>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value.toLocaleString()}</div>
              <p className="text-xs text-gray-400 mt-1 flex items-center">
                <ArrowUpRight className="h-3 w-3 mr-1 text-whatsapp-green" />
                +12% from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">Holiday Special Promotion #{i}</p>
                    <p className="text-xs text-gray-500">Sent to 450 contacts • Dec {20 - i}, 2023</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">Completed</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">AI Content Suggestions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                <p className="text-sm italic text-gray-600 mb-2">"Unlock exclusive benefits with our premium membership! Join the elite club today and enjoy 30% off your next purchase."</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-whatsapp-green">Promotional Tone</span>
                  <Button size="sm" variant="outline">Copy</Button>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                <p className="text-sm italic text-gray-600 mb-2">"Hi there! We noticed you left something in your cart. We've saved it for you – use code COMEBACK for a special treat! 🎁"</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-blue-500">Friendly Tone</span>
                  <Button size="sm" variant="outline">Copy</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
