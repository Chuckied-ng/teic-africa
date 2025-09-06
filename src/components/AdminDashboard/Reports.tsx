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
  Download,
  Plus,
  Edit,
  Eye,
  Calendar,
  MoreHorizontal,
  Users,
  TrendingUp,
} from "lucide-react";

const Reports = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock report data
  const reports = [
    {
      id: "1",
      title: "Q4 2023 Nigeria Oil Production Analysis",
      type: "Production",
      status: "published",
      author: "Analytics Team",
      downloads: 1456,
      views: 3245,
      publishDate: "2024-01-15",
      lastUpdated: "2024-02-10",
      description: "Comprehensive analysis of oil production trends in Q4 2023",
      fileSize: "12.5 MB",
      format: "PDF",
    },
    {
      id: "2",
      title: "Gas Infrastructure Investment Report 2024",
      type: "Investment",
      status: "published",
      author: "Research Team",
      downloads: 987,
      views: 2134,
      publishDate: "2024-02-01",
      lastUpdated: "2024-02-15",
      description: "Investment opportunities in gas pipeline infrastructure",
      fileSize: "8.7 MB",
      format: "PDF",
    },
    {
      id: "3",
      title: "Renewable Energy Market Outlook",
      type: "Market",
      status: "draft",
      author: "Strategy Team",
      downloads: 0,
      views: 156,
      publishDate: null,
      lastUpdated: "2024-02-18",
      description: "Market analysis and forecasts for renewable energy sector",
      fileSize: "15.2 MB",
      format: "PDF",
    },
    {
      id: "4",
      title: "Environmental Impact Assessment 2023",
      type: "Environmental",
      status: "published",
      author: "ESG Team",
      downloads: 654,
      views: 1876,
      publishDate: "2023-12-20",
      lastUpdated: "2024-01-05",
      description:
        "Annual environmental impact assessment for oil and gas operations",
      fileSize: "22.1 MB",
      format: "PDF",
    },
    {
      id: "5",
      title: "Financial Performance Dashboard Q1 2024",
      type: "Financial",
      status: "review",
      author: "Finance Team",
      downloads: 0,
      views: 89,
      publishDate: null,
      lastUpdated: "2024-02-20",
      description: "Quarterly financial performance analysis and metrics",
      fileSize: "6.8 MB",
      format: "Excel",
    },
  ];

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || report.type === filterType;
    const matchesStatus =
      filterStatus === "all" || report.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-100 text-green-800">Published</Badge>;
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>;
      case "review":
        return <Badge className="bg-blue-100 text-blue-800">In Review</Badge>;
      case "archived":
        return <Badge className="bg-gray-100 text-gray-800">Archived</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Production":
        return <Badge className="bg-blue-100 text-blue-800">Production</Badge>;
      case "Investment":
        return (
          <Badge className="bg-green-100 text-green-800">Investment</Badge>
        );
      case "Market":
        return <Badge className="bg-purple-100 text-purple-800">Market</Badge>;
      case "Environmental":
        return (
          <Badge className="bg-teal-100 text-teal-800">Environmental</Badge>
        );
      case "Financial":
        return (
          <Badge className="bg-orange-100 text-orange-800">Financial</Badge>
        );
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const reportTypes = [
    "Production",
    "Investment",
    "Market",
    "Environmental",
    "Financial",
  ];

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Report Management
          </h2>
          <p className="text-text-muted mt-1">
            Manage research reports and publications
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {reports.length}
            </div>
            <div className="text-sm text-gray-600">Total Reports</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {reports.filter((r) => r.status === "published").length}
            </div>
            <div className="text-sm text-gray-600">Published</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {reports.reduce((sum, r) => sum + r.downloads, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Downloads</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {reports.reduce((sum, r) => sum + r.views, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Views</div>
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
                placeholder="Search reports by title or author..."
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
                {reportTypes.map((type) => (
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
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="review">In Review</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Reports ({filteredReports.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Analytics</TableHead>
                <TableHead>File Info</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-blue-600" />
                        {report.title}
                      </div>
                      <div className="text-sm text-gray-600">
                        {report.description}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(report.type)}</TableCell>
                  <TableCell>{getStatusBadge(report.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-gray-400" />
                      <span className="text-sm">{report.author}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center">
                        <Download className="h-3 w-3 mr-1" />
                        {report.downloads} downloads
                      </div>
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {report.views} views
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <Badge variant="outline">{report.format}</Badge>
                      <div className="text-gray-600">{report.fileSize}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      {report.publishDate && (
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          Published:{" "}
                          {new Date(report.publishDate).toLocaleDateString()}
                        </div>
                      )}
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        Updated:{" "}
                        {new Date(report.lastUpdated).toLocaleDateString()}
                      </div>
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
                        <Download className="h-4 w-4" />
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

export default Reports;
