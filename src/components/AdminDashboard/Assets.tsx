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
  Zap,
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
  Activity,
} from "lucide-react";

const Assets = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCountry, setFilterCountry] = useState("all");

  // Mock asset data (reusing from EnergyInfrastructureDashboard)
  const assets = [
    {
      id: "asset-1",
      name: "Bonny Island LNG Terminal",
      country: "Nigeria",
      region: "Rivers",
      type: "gas-platform",
      operator: "Nigeria LNG",
      capacity: "22 MTPA",
      status: "operational",
      ownership: "Joint Venture",
      commissioned: "1999",
      technology: "LNG Processing",
      views: 1234,
      bookmarks: 89,
      lastUpdated: "2024-02-15",
    },
    {
      id: "asset-2",
      name: "Forcados Oil Terminal",
      country: "Nigeria",
      region: "Delta",
      type: "oil-platform",
      operator: "Shell Nigeria",
      capacity: "400,000 bpd",
      status: "operational",
      ownership: "Joint Venture",
      commissioned: "1978",
      technology: "Crude Oil Export",
      views: 987,
      bookmarks: 67,
      lastUpdated: "2024-02-18",
    },
    {
      id: "asset-3",
      name: "Port Harcourt Refinery",
      country: "Nigeria",
      region: "Rivers",
      type: "refinery",
      operator: "NNPC Limited",
      capacity: "210,000 bpd",
      status: "maintenance",
      ownership: "State-Owned",
      commissioned: "1989",
      technology: "Crude Oil Refining",
      views: 876,
      bookmarks: 54,
      lastUpdated: "2024-02-10",
    },
    {
      id: "asset-4",
      name: "Escravos Gas Plant",
      country: "Nigeria",
      region: "Delta",
      type: "gas-platform",
      operator: "Chevron Nigeria",
      capacity: "1.2 BCF/day",
      status: "operational",
      ownership: "Joint Venture",
      commissioned: "2013",
      technology: "Gas Processing",
      views: 765,
      bookmarks: 43,
      lastUpdated: "2024-02-20",
    },
    {
      id: "asset-5",
      name: "Kaduna Solar Farm",
      country: "Nigeria",
      region: "Kaduna",
      type: "renewable",
      operator: "Independent Power Producers",
      capacity: "75 MW",
      status: "operational",
      ownership: "Private",
      commissioned: "2022",
      technology: "Solar PV",
      views: 654,
      bookmarks: 32,
      lastUpdated: "2024-02-19",
    },
  ];

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.operator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || asset.type === filterType;
    const matchesStatus =
      filterStatus === "all" || asset.status === filterStatus;
    const matchesCountry =
      filterCountry === "all" || asset.country === filterCountry;
    return matchesSearch && matchesType && matchesStatus && matchesCountry;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return (
          <Badge className="bg-green-100 text-green-800">Operational</Badge>
        );
      case "maintenance":
        return (
          <Badge className="bg-orange-100 text-orange-800">Maintenance</Badge>
        );
      case "construction":
        return (
          <Badge className="bg-blue-100 text-blue-800">Construction</Badge>
        );
      case "decommissioned":
        return (
          <Badge className="bg-red-100 text-red-800">Decommissioned</Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "oil-platform":
        return <Badge className="bg-red-100 text-red-800">Oil Platform</Badge>;
      case "gas-platform":
        return (
          <Badge className="bg-blue-100 text-blue-800">Gas Platform</Badge>
        );
      case "refinery":
        return (
          <Badge className="bg-orange-100 text-orange-800">Refinery</Badge>
        );
      case "renewable":
        return <Badge className="bg-green-100 text-green-800">Renewable</Badge>;
      case "pipeline":
        return (
          <Badge className="bg-purple-100 text-purple-800">Pipeline</Badge>
        );
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const assetTypes = [
    "oil-platform",
    "gas-platform",
    "refinery",
    "pipeline",
    "renewable",
    "storage",
  ];

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Asset Management
          </h2>
          <p className="text-text-muted mt-1">
            Manage oil, gas, and renewable energy infrastructure assets
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Assets
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Asset
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {assets.length}
            </div>
            <div className="text-sm text-gray-600">Total Assets</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {assets.filter((a) => a.status === "operational").length}
            </div>
            <div className="text-sm text-gray-600">Operational</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {assets.filter((a) => a.status === "maintenance").length}
            </div>
            <div className="text-sm text-gray-600">Under Maintenance</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {assets.reduce((sum, asset) => sum + asset.views, 0)}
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
                placeholder="Search assets by name or operator..."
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
                {assetTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type
                      .replace("-", " ")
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
                <SelectItem value="operational">Operational</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="construction">Construction</SelectItem>
                <SelectItem value="decommissioned">Decommissioned</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Assets Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Assets ({filteredAssets.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Operator</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Analytics</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <Zap className="h-4 w-4 mr-2 text-blue-600" />
                        {asset.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {asset.technology}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(asset.type)}</TableCell>
                  <TableCell>{getStatusBadge(asset.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Building2 className="h-4 w-4 mr-1 text-gray-400" />
                      <span className="text-sm">{asset.operator}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{asset.capacity}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-3 w-3 mr-1" />
                      {asset.region}, {asset.country}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {asset.views} views
                      </div>
                      <div className="flex items-center">
                        <Activity className="h-3 w-3 mr-1" />
                        {asset.bookmarks} bookmarks
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(asset.lastUpdated).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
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

export default Assets;
