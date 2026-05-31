"use client";

import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { AIService, AITone } from "@/services/ai.service";
import { Sparkles, Copy, RefreshCw, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function AIGeneratorPage() {
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState<AITone>("friendly");
  const [type, setType] = useState<any>("promotion");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const content = await AIService.generateContent({
        prompt,
        tone,
        type,
      });
      setResult(content);
      toast.success("Marketing copy generated!");
    } catch (error) {
      toast.error("AI generation failed");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    toast.success("Copied to clipboard!");
  };

  return (
    <DashboardLayout>
      <div className="flex items-center gap-2 mb-8">
        <Sparkles className="h-8 w-8 text-whatsapp-green" />
        <h1 className="text-3xl font-bold">AI Content Generator</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-whatsapp-dark">Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">What is your message about?</label>
              <textarea
                className="w-full min-h-[100px] rounded-md border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-whatsapp-green"
                placeholder="e.g., Summer sale for sneakers, 20% discount..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Tone</label>
                <select
                  className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-whatsapp-green"
                  value={tone}
                  onChange={(e) => setTone(e.target.value as AITone)}
                >
                  <option value="friendly">Friendly</option>
                  <option value="professional">Professional</option>
                  <option value="casual">Casual</option>
                  <option value="promotional">Promotional</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Content Type</label>
                <select
                  className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-whatsapp-green"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="promotion">Promotion</option>
                  <option value="product">Product Info</option>
                  <option value="greeting">Greeting</option>
                </select>
              </div>
            </div>

            <Button className="w-full" onClick={handleGenerate} disabled={loading || !prompt}>
              {loading ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Generate Marketing Copy
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-lg text-whatsapp-dark">Result</CardTitle>
            {result && (
              <Button variant="ghost" size="sm" onClick={copyToClipboard}>
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1">
            {result ? (
              <div className="bg-whatsapp-green/5 p-6 rounded-lg border border-whatsapp-green/20 h-full">
                <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">{result}</p>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 border border-dashed border-gray-200 rounded-lg py-12">
                <MessageSquare className="h-12 w-12 mb-4 opacity-20" />
                <p>Generate a message to see the result here</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
