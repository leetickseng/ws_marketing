"use client";

import React, { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Plus, Search, Calendar, Users, Send as SendIcon } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function NewCampaignPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [loading, setLoading] = useState(false);
  const [contacts, setContacts] = useState<any[]>([]);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await fetch("/api/contacts");
      const data = await res.json();
      setContacts(data);
    } catch (e) {
      toast.error("Failed to load contacts");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedContacts.length === 0) {
      toast.error("Please select at least one contact");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        body: JSON.stringify({
          title,
          content,
          scheduledAt,
          contactIds: selectedContacts,
        }),
      });
      if (res.ok) {
        toast.success("Campaign created successfully!");
        router.push("/campaigns");
      } else {
        toast.error("Failed to create campaign");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const toggleContact = (id: string) => {
    setSelectedContacts(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Create New Campaign</h1>
        <p className="text-gray-500">Design and schedule your WhatsApp broadcast</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Campaign Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Campaign Title</label>
                <Input
                  placeholder="e.g., Summer Sale 2024"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message Content</label>
                <textarea
                  className="w-full min-h-[150px] rounded-md border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-whatsapp-green"
                  placeholder="Write your WhatsApp message here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Select Contacts</CardTitle>
              <div className="text-sm text-gray-500">
                {selectedContacts.length} selected
              </div>
            </CardHeader>
            <CardContent>
              <div className="max-h-[300px] overflow-y-auto border rounded-md">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="px-4 py-2 w-10">
                        <input
                          type="checkbox"
                          onChange={(e) => setSelectedContacts(e.target.checked ? contacts.map(c => c.id) : [])}
                        />
                      </th>
                      <th className="px-4 py-2 font-medium">Name</th>
                      <th className="px-4 py-2 font-medium">Phone</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {contacts.map((contact) => (
                      <tr key={contact.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => toggleContact(contact.id)}>
                        <td className="px-4 py-2">
                          <input
                            type="checkbox"
                            checked={selectedContacts.includes(contact.id)}
                            readOnly
                          />
                        </td>
                        <td className="px-4 py-2">{contact.name || "N/A"}</td>
                        <td className="px-4 py-2">{contact.phone}</td>
                      </tr>
                    ))}
                    {contacts.length === 0 && (
                      <tr>
                        <td colSpan={3} className="px-4 py-8 text-center text-gray-500">
                          No contacts available. Please add contacts first.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Date & Time</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="datetime-local"
                    className="pl-10"
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">Leave empty to save as draft</p>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" className="w-full h-12" disabled={loading}>
            <SendIcon className="mr-2 h-5 w-5" />
            {loading ? "Creating..." : scheduledAt ? "Schedule Campaign" : "Save as Draft"}
          </Button>
        </div>
      </form>
    </DashboardLayout>
  );
}
