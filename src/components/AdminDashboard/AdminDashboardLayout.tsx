import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  FileText,
  Map,
  Users,
  Menu,
  X,
  LogOut,
  Shield,
  Settings,
  Bell,
} from "lucide-react";

interface AdminDashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const AdminDashboardLayout = ({
  children,
  activeTab,
  onTabChange,
}: AdminDashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: "analytics", label: "Overview", icon: BarChart3 },
    { id: "users", label: "Users", icon: Users },
    { id: "organizations", label: "Organizations", icon: Users },
    { id: "assets", label: "Assets", icon: Map },
    { id: "spatial", label: "Spatial Data", icon: Map },
    { id: "projects", label: "Projects", icon: FileText },
    { id: "dashboards", label: "Dashboards", icon: BarChart3 },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "infrastructure", label: "Infrastructure", icon: Map },
    { id: "news", label: "News & Featured", icon: FileText },
    { id: "events", label: "Events & Webinars", icon: Bell },
    { id: "requests", label: "User Requests", icon: FileText },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "audit", label: "Audit", icon: Shield },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-bg via-purple-50 to-blue-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:flex lg:flex-col lg:w-64 lg:flex-shrink-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6 border-b">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="text-xl font-bold text-text-strong">
                TEIC Admin
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Admin info */}
          <div className="px-6 py-4 border-b">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-text-strong">Admin User</p>
                <p className="text-sm text-text-muted">System Administrator</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200",
                    activeTab === item.id
                      ? "bg-gradient-to-r from-primary-grad-start to-primary-grad-end text-white shadow-lg"
                      : "text-text-muted hover:bg-gray-100 hover:text-text-strong",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Admin Actions */}
          <div className="px-4 py-4 border-t space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start text-text-muted hover:text-text-strong"
            >
              <Settings className="h-5 w-5 mr-3" />
              System Settings
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-text-muted hover:text-text-strong"
            >
              <Bell className="h-5 w-5 mr-3" />
              Notifications
            </Button>
          </div>

          {/* Logout */}
          <div className="px-4 py-6 border-t">
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => (window.location.href = "/")}
            >
              <LogOut className="h-5 w-5 mr-3" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Top bar */}
        <div className="flex h-16 items-center justify-between bg-white/80 backdrop-blur-sm border-b px-6 sticky top-0 z-30">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold text-text-strong capitalize">
            {activeTab === "analytics"
              ? "Overview Dashboard"
              : activeTab === "users"
                ? "User Management"
                : activeTab === "organizations"
                  ? "Organization Management"
                  : activeTab === "assets"
                    ? "Asset Management"
                    : activeTab === "spatial"
                      ? "Spatial Data Management"
                      : activeTab === "projects"
                        ? "Project Management"
                        : activeTab === "dashboards"
                          ? "Dashboard Management"
                          : activeTab === "reports"
                            ? "Report Management"
                            : activeTab === "infrastructure"
                              ? "Infrastructure Management"
                              : activeTab === "news"
                                ? "News & Featured Content"
                                : activeTab === "events"
                                  ? "Events & Webinars"
                                  : activeTab === "requests"
                                    ? "User Requests"
                                    : activeTab === "notifications"
                                      ? "Notification Management"
                                      : activeTab === "audit"
                                        ? "Audit Logs"
                                        : "System Settings"}
          </h1>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <div className="w-2 h-2 bg-red-500 rounded-full -ml-6 -mt-4 z-10" />
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
