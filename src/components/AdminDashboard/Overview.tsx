import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Users,
  DollarSign,
  Download,
  TrendingUp,
  Eye,
  UserPlus,
  CreditCard,
  Globe,
  BarChart3,
  Activity,
  Crown,
  Calendar,
} from "lucide-react";

const Overview = () => {
  const [timeRange, setTimeRange] = useState("30d");

  // Mock data for analytics
  const analytics = {
    totalUsers: 12847,
    freemiumUsers: 10234,
    premiumUsers: 2613,
    totalRevenue: 156780,
    monthlyRevenue: 23450,
    totalDownloads: 45623,
    websiteViews: 234567,
    newSignups: 1234,
    conversionRate: 20.3,
    churnRate: 3.2,
  };

  const recentActivity = [
    {
      id: 1,
      type: "user_signup",
      description: "New premium user registered",
      user: "john.doe@example.com",
      timestamp: "2 minutes ago",
      value: "$29/month",
    },
    {
      id: 2,
      type: "report_download",
      description: "Premium report downloaded",
      user: "sarah.smith@company.com",
      timestamp: "5 minutes ago",
      value: "Infrastructure Analysis Q4",
    },
    {
      id: 3,
      type: "subscription_upgrade",
      description: "User upgraded to premium",
      user: "mike.johnson@oil.com",
      timestamp: "12 minutes ago",
      value: "$29/month",
    },
    {
      id: 4,
      type: "asset_view",
      description: "Asset details viewed",
      user: "admin@teicplatform.com",
      timestamp: "18 minutes ago",
      value: "Bonny Island LNG Terminal",
    },
  ];

  const topAssets = [
    { name: "Bonny Island LNG Terminal", views: 1234, bookmarks: 89 },
    { name: "Forcados Oil Terminal", views: 987, bookmarks: 67 },
    { name: "Port Harcourt Refinery", views: 876, bookmarks: 54 },
    { name: "Escravos Gas Plant", views: 765, bookmarks: 43 },
    { name: "Kaduna Solar Farm", views: 654, bookmarks: 32 },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "user_signup":
        return <UserPlus className="h-4 w-4 text-green-600" />;
      case "report_download":
        return <Download className="h-4 w-4 text-blue-600" />;
      case "subscription_upgrade":
        return <Crown className="h-4 w-4 text-yellow-600" />;
      case "asset_view":
        return <Eye className="h-4 w-4 text-purple-600" />;
      default:
        return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6 bg-white">
      {/* Header Controls */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Admin Overview
          </h2>
          <p className="text-text-muted mt-1">
            Monitor platform performance and user analytics
          </p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-48">
            <Calendar className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Select time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.totalUsers.toLocaleString()}
            </div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-700"
              >
                Freemium: {analytics.freemiumUsers.toLocaleString()}
              </Badge>
              <Badge
                variant="secondary"
                className="bg-yellow-100 text-yellow-700"
              >
                Premium: {analytics.premiumUsers.toLocaleString()}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${analytics.totalRevenue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              ${analytics.monthlyRevenue.toLocaleString()} this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Downloads
            </CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.totalDownloads.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Reports and data exports
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Website Views</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.websiteViews.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Unique page views
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <UserPlus className="h-5 w-5" />
              <span>New Signups</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {analytics.newSignups.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Conversion Rate</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">
              {analytics.conversionRate}%
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Freemium to Premium
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Churn Rate</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">
              {analytics.churnRate}%
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Monthly churn rate
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-3 p-3 rounded-lg border"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.description}
                    </p>
                    <p className="text-sm text-gray-600">{activity.user}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-gray-500">
                        {activity.timestamp}
                      </p>
                      <Badge variant="outline" className="text-xs">
                        {activity.value}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Assets */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span>Most Viewed Assets</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topAssets.map((asset, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{asset.name}</p>
                      <p className="text-xs text-gray-600">
                        {asset.views} views • {asset.bookmarks} bookmarks
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button className="h-20 flex flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span>Manage Users</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col space-y-2">
              <Download className="h-6 w-6" />
              <span>Export Data</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col space-y-2">
              <BarChart3 className="h-6 w-6" />
              <span>View Reports</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col space-y-2">
              <CreditCard className="h-6 w-6" />
              <span>Billing Settings</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Overview;
