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
  MapPin,
  Calendar,
  MoreHorizontal,
  Building2,
  DollarSign,
  Send,
  X,
} from "lucide-react";

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");

  // Mock project data
  const projects = [
    {
      id: "1",
      name: "Lagos-Kano Gas Pipeline Extension",
      type: "Pipeline",
      status: "active",
      budget: "$2.5B",
      completion: 65,
      startDate: "2023-01-15",
      endDate: "2025-12-31",
      location: "Lagos to Kano, Nigeria",
      operator: "NNPC Limited",
      description:
        "Major gas pipeline infrastructure connecting Lagos to northern Nigeria",
    },
    {
      id: "2",
      name: "Offshore Wind Farm Development",
      type: "Renewable",
      status: "planning",
      budget: "$1.8B",
      completion: 15,
      startDate: "2024-03-01",
      endDate: "2027-06-30",
      location: "Lagos Coast, Nigeria",
      operator: "Independent Power Producers",
      description: "First major offshore wind energy project in West Africa",
    },
    {
      id: "3",
      name: "Dangote Refinery Expansion",
      type: "Refinery",
      status: "active",
      budget: "$19.5B",
      completion: 95,
      startDate: "2013-09-01",
      endDate: "2024-06-30",
      location: "Lagos, Nigeria",
      operator: "Dangote Group",
      description: "World's largest single-train petroleum refinery",
    },
    {
      id: "4",
      name: "Brass LNG Terminal",
      type: "LNG",
      status: "suspended",
      budget: "$10B",
      completion: 25,
      startDate: "2019-05-15",
      endDate: "2026-12-31",
      location: "Bayelsa, Nigeria",
      operator: "Nigeria LNG",
      description: "Liquefied natural gas export terminal project",
    },
    {
      id: "5",
      name: "Solar Power Grid Integration",
      type: "Renewable",
      status: "completed",
      budget: "$500M",
      completion: 100,
      startDate: "2022-01-01",
      endDate: "2023-12-31",
      location: "Kaduna, Nigeria",
      operator: "Federal Ministry of Power",
      description: "Large-scale solar power integration into national grid",
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.operator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || project.status === filterStatus;
    const matchesType = filterType === "all" || project.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case "planning":
        return <Badge className="bg-blue-100 text-blue-800">Planning</Badge>;
      case "completed":
        return (
          <Badge className="bg-purple-100 text-purple-800">Completed</Badge>
        );
      case "suspended":
        return <Badge className="bg-red-100 text-red-800">Suspended</Badge>;
      case "cancelled":
        return <Badge className="bg-gray-100 text-gray-800">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Pipeline":
        return <Badge className="bg-blue-100 text-blue-800">Pipeline</Badge>;
      case "Renewable":
        return <Badge className="bg-green-100 text-green-800">Renewable</Badge>;
      case "Refinery":
        return (
          <Badge className="bg-orange-100 text-orange-800">Refinery</Badge>
        );
      case "LNG":
        return <Badge className="bg-purple-100 text-purple-800">LNG</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const projectTypes = ["Pipeline", "Renewable", "Refinery", "LNG", "Upstream"];

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Project Management
          </h2>
          <p className="text-text-muted mt-1">
            Monitor and manage energy infrastructure projects
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Projects
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {projects.length}
            </div>
            <div className="text-sm text-gray-600">Total Projects</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {projects.filter((p) => p.status === "active").length}
            </div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {projects.filter((p) => p.status === "completed").length}
            </div>
            <div className="text-sm text-gray-600">Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">$34.3B</div>
            <div className="text-sm text-gray-600">Total Investment</div>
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
                placeholder="Search projects by name or operator..."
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
                {projectTypes.map((type) => (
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
                <SelectItem value="planning">Planning</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Projects Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Projects ({filteredProjects.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Timeline</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-blue-600" />
                        {project.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {project.description}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center mt-1">
                        <Building2 className="h-3 w-3 mr-1" />
                        {project.operator}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(project.type)}</TableCell>
                  <TableCell>{getStatusBadge(project.status)}</TableCell>
                  <TableCell>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${project.completion}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">
                      {project.completion}%
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1 text-green-600" />
                      <span className="font-medium">{project.budget}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        Start:{" "}
                        {new Date(project.startDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        End: {new Date(project.endDate).toLocaleDateString()}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-3 w-3 mr-1" />
                      {project.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" title="Preview Project">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Edit Project">
                        <Edit className="h-4 w-4" />
                      </Button>
                      {project.status === "active" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Suspend Project"
                        >
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          title="Activate Project"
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

export default Projects;
