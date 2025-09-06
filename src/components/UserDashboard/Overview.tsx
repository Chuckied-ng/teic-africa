import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "../../App";
import {
  Zap,
  DollarSign,
  MessageSquare,
  TrendingUp,
  Activity,
  MapPin,
  Clock,
  AlertCircle,
  Crown,
  Download,
  Eye,
} from "lucide-react";

const Overview = () => {
  const { user } = useAuth();
  const isFreemium = user?.tier === "freemium";

  const stats = [
    {
      title: "Oil & Gas Projects Viewed",
      value: "23",
      change: "+5 this week",
      icon: Eye,
      color: "from-blue-1 to-blue-2",
    },
    {
      title: "AI Queries",
      value: isFreemium ? "47/100" : "247",
      change: isFreemium ? "53 remaining" : "+23 this week",
      icon: MessageSquare,
      color: "from-purple-400 to-purple-600",
    },
    {
      title: "Downloads",
      value: isFreemium ? "8/20" : "89",
      change: isFreemium ? "12 remaining" : "+15 this month",
      icon: Download,
      color: "from-green-400 to-green-600",
    },
    {
      title: "Oil & Gas Infrastructure Views",
      value: "89",
      change: "+15%",
      icon: MapPin,
      color: "from-orange-400 to-orange-600",
    },
  ];

  const recentActivities = [
    {
      type: "payment",
      description: "Oil & gas infrastructure investment",
      amount: "₦12,450,000",
      time: "2 hours ago",
      status: "completed",
    },
    {
      type: "query",
      description: "Asked AI about pipeline capacity in Niger Delta",
      time: "5 hours ago",
      status: "answered",
    },
    {
      type: "infrastructure",
      description: "Viewed Nigeria oil & gas infrastructure map",
      time: "1 day ago",
      status: "viewed",
    },
    {
      type: "alert",
      description: "FPSO maintenance notification",
      time: "2 days ago",
      status: "acknowledged",
    },
  ];

  const quickActions = [
    {
      title: "Investment Tracking",
      description: "Track oil & gas investments",
      icon: DollarSign,
      action: "payments",
    },
    {
      title: "Ask AI",
      description: "Get oil & gas insights",
      icon: MessageSquare,
      action: "ai-assistant",
    },
    {
      title: "View Map",
      description: "Explore oil & gas infrastructure",
      icon: MapPin,
      action: "infrastructure",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <Card className="bg-gradient-to-r from-primary-grad-start to-primary-grad-end text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h2 className="text-2xl font-bold">
                  Welcome back, {user?.name?.split(" ")[0] || "User"}!
                </h2>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${
                    isFreemium
                      ? "bg-white/20 text-white"
                      : "bg-yellow-400/20 text-yellow-100"
                  }`}
                >
                  {!isFreemium && <Crown className="h-3 w-3" />}
                  <span className="capitalize">{user?.tier || "Freemium"}</span>
                </div>
              </div>
              <p className="text-white/80 mb-4">
                {isFreemium
                  ? "Explore oil & gas infrastructure data with your freemium account."
                  : "Access unlimited oil & gas insights with your premium account."}
              </p>
              {isFreemium && (
                <Button
                  variant="secondary"
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                >
                  <Crown className="h-4 w-4 mr-2" />
                  Upgrade to Premium
                </Button>
              )}
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                <Activity className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upgrade CTA for Freemium Users */}
      {isFreemium && (
        <Card className="border-2 border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-yellow-800 mb-2 flex items-center">
                  <Crown className="h-5 w-5 mr-2" />
                  Unlock Premium Features
                </h3>
                <p className="text-yellow-700 mb-4">
                  Get unlimited AI queries, full oil & gas map access, premium
                  datasets, and historical insights.
                </p>
                <ul className="text-sm text-yellow-600 space-y-1 mb-4">
                  <li>• Unlimited AI queries (currently 47/100 used)</li>
                  <li>• Full oil & gas infrastructure map layers</li>
                  <li>• Premium oil & gas data exports</li>
                  <li>• Historical oil & gas trend analysis</li>
                </ul>
              </div>
              <div className="text-center">
                <Button className="gradient-button mb-2">Upgrade Now</Button>
                <p className="text-xs text-yellow-600">Starting at $29/month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-muted mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-text-strong">
                      {stat.value}
                    </p>
                    <p className="text-sm text-green-600 font-medium">
                      {stat.change} from last month
                    </p>
                  </div>
                  <div
                    className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === "payment"
                        ? "bg-green-100 text-green-600"
                        : activity.type === "query"
                          ? "bg-purple-100 text-purple-600"
                          : activity.type === "infrastructure"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {activity.type === "payment" && (
                      <DollarSign className="h-5 w-5" />
                    )}
                    {activity.type === "query" && (
                      <MessageSquare className="h-5 w-5" />
                    )}
                    {activity.type === "infrastructure" && (
                      <MapPin className="h-5 w-5" />
                    )}
                    {activity.type === "alert" && (
                      <AlertCircle className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-text-strong">
                      {activity.description}
                    </p>
                    <p className="text-sm text-text-muted">{activity.time}</p>
                  </div>
                  {activity.amount && (
                    <p className="font-semibold text-text-strong">
                      {activity.amount}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Quick Actions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start h-auto p-4 hover:bg-gray-50"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-text-strong">
                          {action.title}
                        </p>
                        <p className="text-sm text-text-muted">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Overview;
