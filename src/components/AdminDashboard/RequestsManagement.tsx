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
  FileText,
  Search,
  Filter,
  Eye,
  Check,
  X,
  Clock,
  User,
  Mail,
  Calendar,
  Crown,
  MoreHorizontal,
  MessageSquare,
} from "lucide-react";

const RequestsManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");

  // Mock requests data
  const requests = [
    {
      id: "1",
      type: "premium_upgrade",
      title: "Premium Subscription Request",
      user: "john.doe@example.com",
      userName: "John Doe",
      status: "pending",
      priority: "medium",
      submittedDate: "2024-02-20",
      description: "Request to upgrade from freemium to premium subscription",
      requestDetails: {
        currentTier: "freemium",
        requestedTier: "premium",
        reason: "Need access to advanced analytics and unlimited downloads",
      },
      assignedTo: "Support Team",
    },
    {
      id: "2",
      type: "data_access",
      title: "Special Data Access Request",
      user: "sarah.smith@company.com",
      userName: "Sarah Smith",
      status: "approved",
      priority: "high",
      submittedDate: "2024-02-19",
      description: "Request for access to restricted oil production data",
      requestDetails: {
        dataType: "Oil Production Statistics",
        timeframe: "2020-2024",
        justification: "Academic research on energy trends",
      },
      assignedTo: "Data Team",
    },
    {
      id: "3",
      type: "account_deletion",
      title: "Account Deletion Request",
      user: "mike.johnson@oil.com",
      userName: "Mike Johnson",
      status: "rejected",
      priority: "low",
      submittedDate: "2024-02-18",
      description: "Request to delete user account and all associated data",
      requestDetails: {
        reason: "No longer need the service",
        dataRetention: "Delete all data",
        confirmationProvided: true,
      },
      assignedTo: "Privacy Team",
    },
    {
      id: "4",
      type: "api_access",
      title: "API Access Request",
      user: "emily.davis@energy.com",
      userName: "Emily Davis",
      status: "pending",
      priority: "high",
      submittedDate: "2024-02-17",
      description: "Request for API access to integrate with internal systems",
      requestDetails: {
        apiType: "Infrastructure Data API",
        usage: "Internal dashboard integration",
        estimatedCalls: "1000/month",
      },
      assignedTo: "Technical Team",
    },
    {
      id: "5",
      type: "custom_report",
      title: "Custom Report Request",
      user: "david.wilson@gas.com",
      userName: "David Wilson",
      status: "in_progress",
      priority: "medium",
      submittedDate: "2024-02-16",
      description: "Request for custom market analysis report",
      requestDetails: {
        reportType: "Gas Market Analysis",
        region: "West Africa",
        deliveryDate: "2024-03-01",
      },
      assignedTo: "Analytics Team",
    },
  ];

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || request.type === filterType;
    const matchesStatus =
      filterStatus === "all" || request.status === filterStatus;
    const matchesPriority =
      filterPriority === "all" || request.priority === filterPriority;
    return matchesSearch && matchesType && matchesStatus && matchesPriority;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800">
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "approved":
        return (
          <Badge className="bg-green-100 text-green-800">
            <Check className="h-3 w-3 mr-1" />
            Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800">
            <X className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        );
      case "in_progress":
        return (
          <Badge className="bg-blue-100 text-blue-800">
            <Clock className="h-3 w-3 mr-1" />
            In Progress
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 text-red-800">High</Badge>;
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case "low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "premium_upgrade":
        return (
          <Badge className="bg-purple-100 text-purple-800">
            <Crown className="h-3 w-3 mr-1" />
            Premium Upgrade
          </Badge>
        );
      case "data_access":
        return <Badge className="bg-blue-100 text-blue-800">Data Access</Badge>;
      case "account_deletion":
        return (
          <Badge className="bg-red-100 text-red-800">Account Deletion</Badge>
        );
      case "api_access":
        return (
          <Badge className="bg-green-100 text-green-800">API Access</Badge>
        );
      case "custom_report":
        return (
          <Badge className="bg-orange-100 text-orange-800">Custom Report</Badge>
        );
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const requestTypes = [
    "premium_upgrade",
    "data_access",
    "account_deletion",
    "api_access",
    "custom_report",
  ];

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Requests Management
          </h2>
          <p className="text-text-muted mt-1">
            Manage user requests for premium upgrades, data access, and custom
            services
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <MessageSquare className="h-4 w-4 mr-2" />
            Bulk Actions
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {requests.length}
            </div>
            <div className="text-sm text-gray-600">Total Requests</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {requests.filter((r) => r.status === "pending").length}
            </div>
            <div className="text-sm text-gray-600">Pending Requests</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {requests.filter((r) => r.status === "approved").length}
            </div>
            <div className="text-sm text-gray-600">Approved</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {requests.filter((r) => r.priority === "high").length}
            </div>
            <div className="text-sm text-gray-600">High Priority</div>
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
                placeholder="Search requests by title, user, or description..."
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
                {requestTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type
                      .replace("_", " ")
                      .replace(/\b\w/g, (l) => l.toUpperCase())}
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>User Requests ({filteredRequests.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Submitted Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-blue-600" />
                        {request.title}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {request.description}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(request.type)}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <User className="h-4 w-4 mr-1 text-gray-400" />
                        {request.userName}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center">
                        <Mail className="h-3 w-3 mr-1" />
                        {request.user}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(request.status)}</TableCell>
                  <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{request.assignedTo}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(request.submittedDate).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <X className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="h-4 w-4" />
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

export default RequestsManagement;
