import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bell,
  Settings,
  Check,
  X,
  AlertCircle,
  Info,
  Calendar,
  CreditCard,
  Zap,
  FileText,
  Crown,
} from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      type: "subscription",
      title: "Subscription Renewal Reminder",
      message:
        "Your premium subscription will renew in 3 days. Manage your subscription in billing settings.",
      time: "2 hours ago",
      read: false,
      priority: "high",
    },
    {
      id: "2",
      type: "content",
      title: "New Energy Infrastructure Report Available",
      message:
        "Q1 2024 West Africa Energy Market Analysis is now available for download.",
      time: "5 hours ago",
      read: false,
      priority: "medium",
    },
    {
      id: "3",
      type: "event",
      title: "Upcoming Webinar: Nigeria Power Sector Reforms",
      message:
        "Join us tomorrow at 2 PM WAT for insights on recent policy changes.",
      time: "1 day ago",
      read: true,
      priority: "medium",
    },
    {
      id: "4",
      type: "system",
      title: "Platform Maintenance Scheduled",
      message:
        "Scheduled maintenance on January 25th from 2-4 AM WAT. Limited functionality expected.",
      time: "2 days ago",
      read: true,
      priority: "low",
    },
    {
      id: "5",
      type: "usage",
      title: "Monthly Usage Summary",
      message:
        "You've made 89 AI queries this month. Upgrade to Premium for unlimited access.",
      time: "3 days ago",
      read: true,
      priority: "low",
    },
  ]);

  const [preferences, setPreferences] = useState({
    email: {
      subscription: true,
      content: true,
      events: true,
      system: false,
      usage: true,
    },
    push: {
      subscription: true,
      content: false,
      events: true,
      system: true,
      usage: false,
    },
    sms: {
      subscription: true,
      content: false,
      events: false,
      system: false,
      usage: false,
    },
  });

  const [activeTab, setActiveTab] = useState("notifications");

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "subscription":
        return <CreditCard className="h-4 w-4" />;
      case "content":
        return <FileText className="h-4 w-4" />;
      case "event":
        return <Calendar className="h-4 w-4" />;
      case "system":
        return <Settings className="h-4 w-4" />;
      case "usage":
        return <Zap className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === "high") return "bg-red-100 text-red-600 border-red-200";

    switch (type) {
      case "subscription":
        return "bg-yellow-100 text-yellow-600 border-yellow-200";
      case "content":
        return "bg-blue-100 text-blue-600 border-blue-200";
      case "event":
        return "bg-green-100 text-green-600 border-green-200";
      case "system":
        return "bg-gray-100 text-gray-600 border-gray-200";
      case "usage":
        return "bg-purple-100 text-purple-600 border-purple-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  const updatePreference = (channel: string, type: string, value: boolean) => {
    setPreferences((prev) => ({
      ...prev,
      [channel]: {
        ...prev[channel as keyof typeof prev],
        [type]: value,
      },
    }));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-text-strong flex items-center space-x-2">
            <Bell className="h-6 w-6" />
            <span>Notifications</span>
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-text-muted">
            Manage your notifications and preferences
          </p>
        </div>
        {activeTab === "notifications" && unreadCount > 0 && (
          <Button onClick={markAllAsRead} variant="outline">
            Mark All as Read
          </Button>
        )}
      </div>

      {/* Tabs */}
      <Card>
        <CardContent className="p-4">
          <div className="flex space-x-1">
            <Button
              variant={activeTab === "notifications" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("notifications")}
              className="flex items-center space-x-2"
            >
              <Bell className="h-4 w-4" />
              <span>Notifications</span>
              {unreadCount > 0 && (
                <span className="bg-white text-primary text-xs px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </Button>
            <Button
              variant={activeTab === "preferences" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("preferences")}
              className="flex items-center space-x-2"
            >
              <Settings className="h-4 w-4" />
              <span>Preferences</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {activeTab === "notifications" && (
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-text-strong mb-2">
                  No Notifications
                </h3>
                <p className="text-text-muted">
                  You're all caught up! New notifications will appear here.
                </p>
              </CardContent>
            </Card>
          ) : (
            notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`transition-all duration-200 ${
                  !notification.read
                    ? "border-l-4 border-l-primary bg-blue-50/30"
                    : ""
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div
                        className={`p-2 rounded-lg border ${getNotificationColor(notification.type, notification.priority)}`}
                      >
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3
                            className={`font-semibold ${!notification.read ? "text-text-strong" : "text-text-muted"}`}
                          >
                            {notification.title}
                          </h3>
                          {notification.priority === "high" && (
                            <AlertCircle className="h-4 w-4 text-red-500" />
                          )}
                          {!notification.read && (
                            <div className="w-2 h-2 bg-primary rounded-full" />
                          )}
                        </div>
                        <p className="text-sm text-text-muted mb-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-text-muted">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      {!notification.read && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => markAsRead(notification.id)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteNotification(notification.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {activeTab === "preferences" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <p className="text-sm text-text-muted">
                Choose how you want to receive different types of notifications
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-text-strong">
                        Notification Type
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-text-strong">
                        Email
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-text-strong">
                        Push
                      </th>
                      <th className="text-center py-3 px-4 font-medium text-text-strong">
                        SMS
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        key: "subscription",
                        label: "Subscription & Billing",
                        icon: CreditCard,
                      },
                      {
                        key: "content",
                        label: "New Content & Reports",
                        icon: FileText,
                      },
                      {
                        key: "events",
                        label: "Events & Webinars",
                        icon: Calendar,
                      },
                      {
                        key: "system",
                        label: "System Updates",
                        icon: Settings,
                      },
                      { key: "usage", label: "Usage & Limits", icon: Zap },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <tr
                          key={item.key}
                          className="border-b hover:bg-gray-50"
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-3">
                              <Icon className="h-4 w-4 text-gray-500" />
                              <span className="font-medium text-text-strong">
                                {item.label}
                              </span>
                            </div>
                          </td>
                          <td className="text-center py-4 px-4">
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={
                                  preferences.email[
                                    item.key as keyof typeof preferences.email
                                  ]
                                }
                                onChange={(e) =>
                                  updatePreference(
                                    "email",
                                    item.key,
                                    e.target.checked,
                                  )
                                }
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                          </td>
                          <td className="text-center py-4 px-4">
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={
                                  preferences.push[
                                    item.key as keyof typeof preferences.push
                                  ]
                                }
                                onChange={(e) =>
                                  updatePreference(
                                    "push",
                                    item.key,
                                    e.target.checked,
                                  )
                                }
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                          </td>
                          <td className="text-center py-4 px-4">
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={
                                  preferences.sms[
                                    item.key as keyof typeof preferences.sms
                                  ]
                                }
                                onChange={(e) =>
                                  updatePreference(
                                    "sms",
                                    item.key,
                                    e.target.checked,
                                  )
                                }
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 pt-6 border-t">
                <Button className="w-full sm:w-auto">Save Preferences</Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-text-strong">Do Not Disturb</p>
                  <p className="text-sm text-text-muted">
                    Pause all notifications temporarily
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Enable
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-text-strong">Digest Mode</p>
                  <p className="text-sm text-text-muted">
                    Receive daily summary instead of individual notifications
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Configure
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Notifications;
