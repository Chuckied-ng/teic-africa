import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Bell,
  Search,
  Filter,
  Send,
  Plus,
  Edit,
  Eye,
  Calendar,
  MoreHorizontal,
  Users,
  AlertCircle,
  CheckCircle,
  Info,
} from "lucide-react";

const Notifications = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock notification data
  const notifications = [
    {
      id: "1",
      title: "System Maintenance Scheduled",
      type: "system",
      priority: "high",
      status: "sent",
      recipients: 1247,
      opened: 892,
      clicked: 156,
      sentDate: "2024-02-20",
      scheduledDate: "2024-02-25",
      message:
        "Scheduled maintenance will occur on February 25th from 2:00 AM to 6:00 AM WAT.",
      channels: ["email", "in-app"],
    },
    {
      id: "2",
      title: "New Premium Features Available",
      type: "feature",
      priority: "medium",
      status: "sent",
      recipients: 2613,
      opened: 1456,
      clicked: 234,
      sentDate: "2024-02-18",
      scheduledDate: null,
      message:
        "Explore new premium features including advanced analytics and custom dashboards.",
      channels: ["email", "in-app", "push"],
    },
    {
      id: "3",
      title: "Security Alert: Unusual Login Activity",
      type: "security",
      priority: "high",
      status: "sent",
      recipients: 45,
      opened: 43,
      clicked: 38,
      sentDate: "2024-02-19",
      scheduledDate: null,
      message:
        "We detected unusual login activity on your account. Please review your recent activity.",
      channels: ["email", "sms"],
    },
    {
      id: "4",
      title: "Monthly Usage Report Available",
      type: "report",
      priority: "low",
      status: "draft",
      recipients: 0,
      opened: 0,
      clicked: 0,
      sentDate: null,
      scheduledDate: "2024-03-01",
      message:
        "Your monthly usage report for February 2024 is now available for download.",
      channels: ["email"],
    },
    {
      id: "5",
      title: "Payment Method Expiring Soon",
      type: "billing",
      priority: "medium",
      status: "scheduled",
      recipients: 156,
      opened: 0,
      clicked: 0,
      sentDate: null,
      scheduledDate: "2024-02-28",
      message:
        "Your payment method will expire soon. Please update your billing information.",
      channels: ["email", "in-app"],
    },
  ];

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch =
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
      filterType === "all" || notification.type === filterType;
    const matchesStatus =
      filterStatus === "all" || notification.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "sent":
        return <Badge className="bg-green-100 text-green-800">Sent</Badge>;
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>;
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>;
      case "failed":
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return (
          <Badge className="bg-red-100 text-red-800">
            <AlertCircle className="h-3 w-3 mr-1" />
            High
          </Badge>
        );
      case "medium":
        return (
          <Badge className="bg-orange-100 text-orange-800">
            <Info className="h-3 w-3 mr-1" />
            Medium
          </Badge>
        );
      case "low":
        return (
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            Low
          </Badge>
        );
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "system":
        return <Badge className="bg-blue-100 text-blue-800">System</Badge>;
      case "feature":
        return <Badge className="bg-purple-100 text-purple-800">Feature</Badge>;
      case "security":
        return <Badge className="bg-red-100 text-red-800">Security</Badge>;
      case "report":
        return <Badge className="bg-green-100 text-green-800">Report</Badge>;
      case "billing":
        return <Badge className="bg-orange-100 text-orange-800">Billing</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const notificationTypes = [
    "system",
    "feature",
    "security",
    "report",
    "billing",
  ];

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Notification Management
          </h2>
          <p className="text-text-muted mt-1">
            Manage system notifications and user communications
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Send className="h-4 w-4 mr-2" />
            Send Broadcast
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Notification
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {notifications.length}
            </div>
            <div className="text-sm text-gray-600">Total Notifications</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {notifications.filter((n) => n.status === "sent").length}
            </div>
            <div className="text-sm text-gray-600">Sent</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {notifications.reduce((sum, n) => sum + n.recipients, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Recipients</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {notifications.reduce((sum, n) => sum + n.opened, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Opens</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search notifications by title or message..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {notificationTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Notifications ({filteredNotifications.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Notification</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Recipients</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Channels</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredNotifications.map((notification) => (
                <TableRow key={notification.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <Bell className="h-4 w-4 mr-2 text-blue-600" />
                        {notification.title}
                      </div>
                      <div className="text-sm text-gray-600">
                        {notification.message}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(notification.type)}</TableCell>
                  <TableCell>
                    {getPriorityBadge(notification.priority)}
                  </TableCell>
                  <TableCell>{getStatusBadge(notification.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-gray-400" />
                      <span className="font-medium">
                        {notification.recipients.toLocaleString()}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {notification.status === "sent" ? (
                      <div className="text-sm space-y-1">
                        <div>Opens: {notification.opened}</div>
                        <div>Clicks: {notification.clicked}</div>
                        <div className="text-gray-600">
                          Rate:{" "}
                          {(
                            (notification.opened / notification.recipients) *
                            100
                          ).toFixed(1)}
                          %
                        </div>
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {notification.channels.map((channel) => (
                        <Badge
                          key={channel}
                          variant="outline"
                          className="text-xs"
                        >
                          {channel}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      {notification.sentDate && (
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          Sent:{" "}
                          {new Date(notification.sentDate).toLocaleDateString()}
                        </div>
                      )}
                      {notification.scheduledDate && (
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          Scheduled:{" "}
                          {new Date(
                            notification.scheduledDate,
                          ).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;
