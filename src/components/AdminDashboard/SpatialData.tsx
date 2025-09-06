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
  Map,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Eye,
  MapPin,
  Calendar,
  MoreHorizontal,
  Database,
  Layers,
  Globe,
} from "lucide-react";

const SpatialData = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterFormat, setFilterFormat] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock spatial data
  const spatialData = [
    {
      id: "1",
      name: "Nigeria Oil Fields Boundaries",
      type: "Polygon",
      format: "GeoJSON",
      status: "active",
      size: "45.2 MB",
      records: 1247,
      lastUpdated: "2024-02-15",
      source: "NNPC Limited",
      accuracy: "High",
      coverage: "National",
    },
    {
      id: "2",
      name: "Gas Pipeline Network",
      type: "LineString",
      format: "Shapefile",
      status: "active",
      size: "23.8 MB",
      records: 856,
      lastUpdated: "2024-02-18",
      source: "Shell Nigeria",
      accuracy: "High",
      coverage: "Regional",
    },
    {
      id: "3",
      name: "Offshore Platform Locations",
      type: "Point",
      format: "KML",
      status: "active",
      size: "12.4 MB",
      records: 342,
      lastUpdated: "2024-02-20",
      source: "Chevron Nigeria",
      accuracy: "Very High",
      coverage: "Offshore",
    },
    {
      id: "4",
      name: "Refinery Infrastructure",
      type: "Point",
      format: "GeoJSON",
      status: "active",
      size: "8.7 MB",
      records: 156,
      lastUpdated: "2024-02-12",
      source: "NNPC Limited",
      accuracy: "High",
      coverage: "National",
    },
    {
      id: "5",
      name: "Environmental Impact Zones",
      type: "Polygon",
      format: "Shapefile",
      status: "pending",
      size: "67.3 MB",
      records: 2134,
      lastUpdated: "2024-02-10",
      source: "Environmental Agency",
      accuracy: "Medium",
      coverage: "National",
    },
  ];

  const filteredData = spatialData.filter((data) => {
    const matchesSearch =
      data.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      data.source.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || data.type === filterType;
    const matchesFormat =
      filterFormat === "all" || data.format === filterFormat;
    const matchesStatus =
      filterStatus === "all" || data.status === filterStatus;
    return matchesSearch && matchesType && matchesFormat && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case "archived":
        return <Badge className="bg-gray-100 text-gray-800">Archived</Badge>;
      case "error":
        return <Badge className="bg-red-100 text-red-800">Error</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Point":
        return <Badge className="bg-blue-100 text-blue-800">Point</Badge>;
      case "LineString":
        return (
          <Badge className="bg-purple-100 text-purple-800">LineString</Badge>
        );
      case "Polygon":
        return <Badge className="bg-green-100 text-green-800">Polygon</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getAccuracyBadge = (accuracy: string) => {
    switch (accuracy) {
      case "Very High":
        return <Badge className="bg-green-100 text-green-800">Very High</Badge>;
      case "High":
        return <Badge className="bg-blue-100 text-blue-800">High</Badge>;
      case "Medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case "Low":
        return <Badge className="bg-red-100 text-red-800">Low</Badge>;
      default:
        return <Badge variant="outline">{accuracy}</Badge>;
    }
  };

  const dataTypes = ["Point", "LineString", "Polygon", "MultiPolygon"];
  const dataFormats = ["GeoJSON", "Shapefile", "KML", "GPX", "CSV"];

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Spatial Data Management
          </h2>
          <p className="text-text-muted mt-1">
            Manage geospatial datasets and mapping layers
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import Data
          </Button>
          <Button>
            <Database className="h-4 w-4 mr-2" />
            Add Dataset
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {spatialData.length}
            </div>
            <div className="text-sm text-gray-600">Total Datasets</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {spatialData.filter((d) => d.status === "active").length}
            </div>
            <div className="text-sm text-gray-600">Active Datasets</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {spatialData
                .reduce((sum, data) => sum + data.records, 0)
                .toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Records</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {spatialData
                .reduce((sum, data) => sum + parseFloat(data.size), 0)
                .toFixed(1)}{" "}
              MB
            </div>
            <div className="text-sm text-gray-600">Total Storage</div>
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
                placeholder="Search datasets by name or source..."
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
                {dataTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterFormat} onValueChange={setFilterFormat}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Formats</SelectItem>
                {dataFormats.map((format) => (
                  <SelectItem key={format} value={format}>
                    {format}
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Spatial Data Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Map className="h-5 w-5" />
            <span>Spatial Datasets ({filteredData.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dataset</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Records</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Accuracy</TableHead>
                <TableHead>Coverage</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((data) => (
                <TableRow key={data.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <Layers className="h-4 w-4 mr-2 text-blue-600" />
                        {data.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        Source: {data.source}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(data.type)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{data.format}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(data.status)}</TableCell>
                  <TableCell>
                    <div className="font-medium">
                      {data.records.toLocaleString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{data.size}</div>
                  </TableCell>
                  <TableCell>{getAccuracyBadge(data.accuracy)}</TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Globe className="h-3 w-3 mr-1" />
                      {data.coverage}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(data.lastUpdated).toLocaleDateString()}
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

export default SpatialData;
