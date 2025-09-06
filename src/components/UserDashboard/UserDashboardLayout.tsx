import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  Home,
  Zap,
  CreditCard,
  MessageSquare,
  Settings,
  Menu,
  X,
  LogOut,
  User,
  FileText,
  BarChart3,
  Bell,
  Calendar,
  HelpCircle,
} from "lucide-react";
import { useAuth } from "../../App";
import { useNavigate } from "react-router-dom";

interface UserDashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const UserDashboardLayout = ({
  children,
  activeTab,
  onTabChange,
}: UserDashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  const menuItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "infrastructure", label: "Oil & Gas Infrastructure", icon: Zap },
    { id: "reports", label: "Reports & Saved Items", icon: FileText },
    { id: "ai-assistant", label: "AI Assistant", icon: MessageSquare },
    { id: "payments", label: "Payments & Billing", icon: CreditCard },
    { id: "activity", label: "Activity & Usage", icon: BarChart3 },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "events", label: "Events & Webinars", icon: Calendar },
    { id: "profile", label: "Profile & Settings", icon: Settings },
    { id: "support", label: "Support & Help", icon: HelpCircle },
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
          "fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:flex lg:flex-col lg:w-72 lg:flex-shrink-0 dark:bg-gray-900 dark:border-gray-800",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between px-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="text-xl font-bold text-text-strong dark:text-white">
                TEIC
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* User info */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-1 to-blue-2 rounded-full flex items-center justify-center shadow-sm">
                <User className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-text-strong dark:text-white truncate">
                  {user?.name || "User"}
                </p>
                <p className="text-sm text-text-muted dark:text-gray-400 capitalize">
                  {user?.tier || "Freemium"} User
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 overflow-y-auto">
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onTabChange(item.id);
                      setSidebarOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center px-3 py-2.5 text-left rounded-lg transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-primary/20",
                      isActive
                        ? "bg-gradient-to-r from-primary-grad-start to-primary-grad-end text-white shadow-md"
                        : "text-text-muted hover:text-text-strong hover:bg-gray-50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50",
                    )}
                  >
                    <div className="flex items-center min-w-0 flex-1">
                      <Icon
                        className={cn(
                          "h-5 w-5 flex-shrink-0 transition-colors duration-200",
                          isActive ? "text-white" : "text-current",
                        )}
                      />
                      <span className="ml-3 font-medium text-sm truncate">
                        {item.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Logout */}
          <div className="px-3 pb-4">
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button
                variant="ghost"
                className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20 px-3 py-2.5 h-auto font-medium text-sm rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                onClick={handleSignOut}
              >
                <LogOut className="h-5 w-5 flex-shrink-0" />
                <span className="ml-3">Logout</span>
              </Button>
            </div>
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
            {activeTab.replace("-", " ")}
          </h1>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
};

export default UserDashboardLayout;
