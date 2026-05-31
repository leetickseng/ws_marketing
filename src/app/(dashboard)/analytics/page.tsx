"use client";

import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

const data = [
  { name: "Mon", sent: 400, failed: 24 },
  { name: "Tue", sent: 300, failed: 13 },
  { name: "Wed", sent: 200, failed: 98 },
  { name: "Thu", sent: 278, failed: 39 },
  { name: "Fri", sent: 189, failed: 48 },
  { name: "Sat", sent: 239, failed: 38 },
  { name: "Sun", sent: 349, failed: 43 },
];

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-gray-500">Track your campaign performance and delivery rates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Messages Sent (Weekly)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="sent" fill="#25D366" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Failure Rate (Weekly)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="failed" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Delivery Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 text-center">
              <div>
                <p className="text-4xl font-bold text-whatsapp-green">98.2%</p>
                <p className="text-gray-500 mt-2">Delivery Success Rate</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-blue-500">4.2s</p>
                <p className="text-gray-500 mt-2">Avg. Delivery Time</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-purple-500">12,450</p>
                <p className="text-gray-500 mt-2">Total Messages this Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
