"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Send,
  Settings,
  LogOut,
  MessageSquare,
  BarChart3
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Users, label: "Contacts", href: "/contacts" },
  { icon: Send, label: "Campaigns", href: "/campaigns" },
  { icon: MessageSquare, label: "AI Generator", href: "/ai-generator" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen w-64 flex-col bg-whatsapp-dark text-white">
      <div className="flex h-20 items-center justify-center border-b border-whatsapp-teal px-6">
        <h1 className="text-xl font-bold tracking-wider">WA MASTER</h1>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-6">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-whatsapp-light hover:text-white",
              pathname === item.href ? "bg-whatsapp-light text-white" : "text-gray-300"
            )}
          >
            <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-whatsapp-teal p-4">
        <button
          onClick={handleLogout}
          className="group flex w-full items-center rounded-md px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-red-600 hover:text-white"
        >
          <LogOut className="mr-3 h-5 w-5 flex-shrink-0" />
          Logout
        </button>
      </div>
    </div>
  );
}
