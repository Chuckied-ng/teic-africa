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
  BarChart3,
  Search,
  Filter,
  Download,
  Plus,
  Edit,
  Eye,
  Users,
  Calendar,
  MoreHorizontal,
  Share2,
  Copy,
  Send,
  X,
} from "lucide-react";

const Dashboards = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock dashboard data
  const dashboards = [
    {
      id: "1",
      name: "Nigeria Oil Production Overview",
      type: "Analytics",
      status: "active",
      owner: "Admin User",
      views: 2456,
      shares: 89,
      lastModified: "2024-02-20",
      description: "Comprehensive overview of oil production across Nigeria",
      widgets: 12,
      isPublic: true,
    },
    {
      id: "2",
      name: "Gas Infrastructure Monitoring",
      type: "Operational",
      status: "active",
      owner: "Operations Team",
      views: 1834,
      shares: 67,
      lastModified: "2024-02-19",
      description: "Real-time monitoring of gas pipeline infrastructure",
      widgets: 8,
      isPublic: false,
    },
    {
      id: "3",
      name: "Renewable Energy Progress",
      type: "Strategic",
      status: "active",
      owner: "Strategy Team",
      views: 1245,
      shares: 45,
      lastModified: "2024-02-18",
      description: "Tracking renewable energy project development",
      widgets: 15,
      isPublic: true,
    },
    {
      id: "4",
      name: "Financial Performance Dashboard",
      type: "Financial",
      status: "active",
      owner: "Finance Team",
      views: 987,
      shares: 23,
      lastModified: "2024-02-17",
      description: "Revenue and cost analysis for energy projects",
      widgets: 10,
      isPublic: false,
    },
    {
      id: "5",
      name: "Environmental Impact Tracker",
      type: "ESG",
      status: "draft",
      owner: "ESG Team",
      views: 456,
      shares: 12,
      lastModified: "2024-02-15",
      description: "Environmental and sustainability metrics dashboard",
      widgets: 6,
      isPublic: false,
    },
  ];

  const filteredDashboards = dashboards.filter((dashboard) => {
    const matchesSearch =
      dashboard.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dashboard.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || dashboard.type === filterType;
    const matchesStatus =
      filterStatus === "all" || dashboard.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>;
      case "archived":
        return <Badge className="bg-gray-100 text-gray-800">Archived</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Analytics":
        return <Badge className="bg-blue-100 text-blue-800">Analytics</Badge>;
      case "Operational":
        return (
          <Badge className="bg-green-100 text-green-800">Operational</Badge>
        );
      case "Strategic":
        return (
          <Badge className="bg-purple-100 text-purple-800">Strategic</Badge>
        );
      case "Financial":
        return (
          <Badge className="bg-orange-100 text-orange-800">Financial</Badge>
        );
      case "ESG":
        return <Badge className="bg-teal-100 text-teal-800">ESG</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const dashboardTypes = [
    "Analytics",
    "Operational",
    "Strategic",
    "Financial",
    "ESG",
  ];

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Dashboard Management
          </h2>
          <p className="text-text-muted mt-1">
            Create and manage custom analytics dashboards
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Dashboards
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Dashboard
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {dashboards.length}
            </div>
            <div className="text-sm text-gray-600">Total Dashboards</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {dashboards.filter((d) => d.status === "active").length}
            </div>
            <div className="text-sm text-gray-600">Active Dashboards</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {dashboards.reduce((sum, d) => sum + d.views, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Views</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {dashboards.filter((d) => d.isPublic).length}
            </div>
            <div className="text-sm text-gray-600">Public Dashboards</div>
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
                placeholder="Search dashboards by name or owner..."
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
                {dashboardTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Dashboards Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>Dashboards ({filteredDashboards.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dashboard</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Widgets</TableHead>
                <TableHead>Analytics</TableHead>
                <TableHead>Visibility</TableHead>
                <TableHead>Last Modified</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDashboards.map((dashboard) => (
                <TableRow key={dashboard.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <BarChart3 className="h-4 w-4 mr-2 text-blue-600" />
                        {dashboard.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {dashboard.description}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(dashboard.type)}</TableCell>
                  <TableCell>{getStatusBadge(dashboard.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-gray-400" />
                      <span className="text-sm">{dashboard.owner}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{dashboard.widgets} widgets</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {dashboard.views} views
                      </div>
                      <div className="flex items-center">
                        <Share2 className="h-3 w-3 mr-1" />
                        {dashboard.shares} shares
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={dashboard.isPublic ? "default" : "outline"}>
                      {dashboard.isPublic ? "Public" : "Private"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(dashboard.lastModified).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Preview Dashboard"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Edit Dashboard">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Duplicate Dashboard"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      {dashboard.status === "active" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Archive Dashboard"
                        >
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Publish Dashboard"
                        >
                          <Send className="h-4 w-4 text-green-500" />
                        </Button>
                      )}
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

export default Dashboards;
