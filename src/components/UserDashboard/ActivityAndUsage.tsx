import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "../../App";
import {
  BarChart3,
  TrendingUp,
  MapPin,
  MessageSquare,
  Download,
  Calendar,
  Clock,
  Activity,
  Eye,
} from "lucide-react";

const ActivityAndUsage = () => {
  const { user } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState("30d");

  const usageStats = {
    mapInteractions: {
      total: 156,
      thisWeek: 23,
      change: "+15%",
      data: [12, 19, 15, 27, 23, 18, 31, 24, 19, 28, 22, 25, 31, 29],
    },
    aiQueries: {
      total: 89,
      thisWeek: 12,
      change: "+8%",
      data: [8, 12, 9, 15, 11, 7, 18, 14, 10, 16, 13, 11, 19, 15],
    },
    downloads: {
      total: 34,
      thisWeek: 5,
      change: "+25%",
      data: [2, 3, 1, 4, 2, 1, 5, 3, 2, 4, 3, 2, 6, 4],
    },
    timeSpent: {
      total: "24h 32m",
      thisWeek: "3h 45m",
      change: "+12%",
      avgSession: "18m",
    },
  };

  const recentActivity = [
    {
      type: "map",
      action: "Viewed Niger Delta oil & gas infrastructure",
      time: "2 hours ago",
      details: "Explored 47 FPSO units and 12 gas processing plants",
    },
    {
      type: "ai",
      action: "Asked about oil production optimization",
      time: "4 hours ago",
      details:
        "Query: 'What are the current oil production optimization strategies in Nigeria?'",
    },
    {
      type: "download",
      action: "Downloaded Q4 2023 Oil & Gas Report",
      time: "1 day ago",
      details: "PDF report - 4.2 MB",
    },
    {
      type: "map",
      action: "Bookmarked Bonny Island LNG Terminal",
      time: "2 days ago",
      details: "Added to saved oil & gas infrastructure assets",
    },
    {
      type: "ai",
      action: "Generated investment analysis",
      time: "3 days ago",
      details: "AI analysis of West Africa oil & gas market opportunities",
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "map":
        return <MapPin className="h-4 w-4" />;
      case "ai":
        return <MessageSquare className="h-4 w-4" />;
      case "download":
        return <Download className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "map":
        return "bg-blue-100 text-blue-600";
      case "ai":
        return "bg-purple-100 text-purple-600";
      case "download":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-text-strong">
            Activity & Usage
          </h1>
          <p className="text-text-muted">
            Track your oil & gas platform usage and engagement patterns
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Usage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-1 to-blue-2 rounded-xl flex items-center justify-center">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm text-green-600 font-medium">
                {usageStats.mapInteractions.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-text-strong mb-1">
              {usageStats.mapInteractions.total}
            </h3>
            <p className="text-sm text-text-muted mb-2">Map Interactions</p>
            <p className="text-xs text-text-muted">
              {usageStats.mapInteractions.thisWeek} this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm text-green-600 font-medium">
                {usageStats.aiQueries.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-text-strong mb-1">
              {usageStats.aiQueries.total}
            </h3>
            <p className="text-sm text-text-muted mb-2">AI Queries</p>
            <p className="text-xs text-text-muted">
              {usageStats.aiQueries.thisWeek} this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                <Download className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm text-green-600 font-medium">
                {usageStats.downloads.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-text-strong mb-1">
              {usageStats.downloads.total}
            </h3>
            <p className="text-sm text-text-muted mb-2">Downloads</p>
            <p className="text-xs text-text-muted">
              {usageStats.downloads.thisWeek} this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <span className="text-sm text-green-600 font-medium">
                {usageStats.timeSpent.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-text-strong mb-1">
              {usageStats.timeSpent.total}
            </h3>
            <p className="text-sm text-text-muted mb-2">Time Spent</p>
            <p className="text-xs text-text-muted">
              {usageStats.timeSpent.avgSession} avg session
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Usage Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Usage Trends</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Simulated chart */}
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-4 pb-4 space-x-1">
                {usageStats.mapInteractions.data.map((value, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center space-y-1"
                  >
                    <div
                      className="w-3 bg-gradient-to-t from-blue-1 to-blue-2 rounded-t"
                      style={{ height: `${(value / 35) * 100}px` }}
                    />
                  </div>
                ))}
              </div>

              {/* Chart overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-sm text-text-muted">
                    Interactive usage chart
                  </p>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-1 to-blue-2 rounded" />
                <span className="text-sm text-text-muted">
                  Map Interactions
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-purple-600 rounded" />
                <span className="text-sm text-text-muted">AI Queries</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-600 rounded" />
                <span className="text-sm text-text-muted">Downloads</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}
                  >
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-strong">
                      {activity.action}
                    </p>
                    <p className="text-xs text-text-muted mb-1">
                      {activity.time}
                    </p>
                    <p className="text-xs text-text-muted">
                      {activity.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="h-5 w-5" />
            <span>Usage Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">
                Most Active Day
              </h4>
              <p className="text-2xl font-bold text-blue-600">Tuesday</p>
              <p className="text-sm text-blue-600">
                Average 45 minutes on oil & gas data
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">
                Favorite Feature
              </h4>
              <p className="text-2xl font-bold text-green-600">
                Oil & Gas Map Explorer
              </p>
              <p className="text-sm text-green-600">67% of total time</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-2">
                Growth Trend
              </h4>
              <p className="text-2xl font-bold text-purple-600">+23%</p>
              <p className="text-sm text-purple-600">vs last month</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivityAndUsage;
