import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Zap,
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  Trash2,
  Star,
  MapPin,
  Calendar,
  MoreHorizontal,
  Building2,
  Save,
  Send,
  X,
} from "lucide-react";

const InfrastructureManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterFeatured, setFilterFeatured] = useState("all");
  const [editingItem, setEditingItem] = useState(null);
  const [previewItem, setPreviewItem] = useState(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false);

  // Mock infrastructure dashboard items
  const infrastructureItems = [
    {
      id: "1",
      name: "Bonny Island LNG Terminal",
      type: "LNG Terminal",
      status: "active",
      featured: true,
      location: "Rivers State, Nigeria",
      operator: "Nigeria LNG",
      capacity: "22 MTPA",
      description: "Major liquefied natural gas export terminal",
      addedDate: "2024-01-15",
      views: 2456,
      priority: "high",
    },
    {
      id: "2",
      name: "Forcados Oil Terminal",
      type: "Oil Terminal",
      status: "active",
      featured: false,
      location: "Delta State, Nigeria",
      operator: "Shell Nigeria",
      capacity: "400,000 bpd",
      description: "Crude oil export terminal and processing facility",
      addedDate: "2024-01-20",
      views: 1834,
      priority: "medium",
    },
    {
      id: "3",
      name: "Port Harcourt Refinery",
      type: "Refinery",
      status: "maintenance",
      featured: true,
      location: "Rivers State, Nigeria",
      operator: "NNPC Limited",
      capacity: "210,000 bpd",
      description: "Major crude oil refining facility",
      addedDate: "2024-02-01",
      views: 1245,
      priority: "high",
    },
    {
      id: "4",
      name: "Kaduna Solar Farm",
      type: "Solar Farm",
      status: "active",
      featured: false,
      location: "Kaduna State, Nigeria",
      operator: "Independent Power Producers",
      capacity: "75 MW",
      description: "Large-scale solar power generation facility",
      addedDate: "2024-02-10",
      views: 987,
      priority: "medium",
    },
    {
      id: "5",
      name: "Escravos Gas Plant",
      type: "Gas Plant",
      status: "draft",
      featured: false,
      location: "Delta State, Nigeria",
      operator: "Chevron Nigeria",
      capacity: "1.2 BCF/day",
      description: "Natural gas processing and treatment facility",
      addedDate: "2024-02-15",
      views: 654,
      priority: "low",
    },
  ];

  const filteredItems = infrastructureItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.operator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || item.type === filterType;
    const matchesStatus =
      filterStatus === "all" || item.status === filterStatus;
    const matchesFeatured =
      filterFeatured === "all" ||
      (filterFeatured === "featured" && item.featured) ||
      (filterFeatured === "not-featured" && !item.featured);
    return matchesSearch && matchesType && matchesStatus && matchesFeatured;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case "maintenance":
        return (
          <Badge className="bg-orange-100 text-orange-800">Maintenance</Badge>
        );
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>;
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>;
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

  const infrastructureTypes = [
    "LNG Terminal",
    "Oil Terminal",
    "Refinery",
    "Solar Farm",
    "Gas Plant",
    "Pipeline",
    "Wind Farm",
  ];

  const handleEdit = (item) => {
    setEditingItem({ ...item });
    setIsEditDialogOpen(true);
  };

  const handlePreview = (item) => {
    setPreviewItem(item);
    setIsPreviewDialogOpen(true);
  };

  const handleSave = () => {
    console.log("Saving infrastructure item:", editingItem);
    setIsEditDialogOpen(false);
    setEditingItem(null);
  };

  const handlePublish = (itemId) => {
    console.log("Publishing infrastructure item:", itemId);
  };

  const handleUnpublish = (itemId) => {
    console.log("Unpublishing infrastructure item:", itemId);
  };

  const handleDelete = (itemId) => {
    if (confirm("Are you sure you want to delete this infrastructure item?")) {
      console.log("Deleting infrastructure item:", itemId);
    }
  };

  const toggleFeatured = (itemId) => {
    console.log("Toggling featured status for infrastructure item:", itemId);
  };

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Infrastructure Dashboard Management
          </h2>
          <p className="text-text-muted mt-1">
            Manage infrastructure items displayed on the main dashboard
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview Dashboard
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Infrastructure Item
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {infrastructureItems.length}
            </div>
            <div className="text-sm text-gray-600">Total Items</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {infrastructureItems.filter((i) => i.status === "active").length}
            </div>
            <div className="text-sm text-gray-600">Active Items</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {infrastructureItems.filter((i) => i.featured).length}
            </div>
            <div className="text-sm text-gray-600">Featured Items</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {infrastructureItems.reduce((sum, i) => sum + i.views, 0)}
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
                placeholder="Search infrastructure items..."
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
                {infrastructureTypes.map((type) => (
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
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterFeatured} onValueChange={setFilterFeatured}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by featured" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Items</SelectItem>
                <SelectItem value="featured">Featured Only</SelectItem>
                <SelectItem value="not-featured">Not Featured</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Infrastructure Items Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Infrastructure Items ({filteredItems.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Infrastructure</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Operator</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Added Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <Zap className="h-4 w-4 mr-2 text-blue-600" />
                        {item.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {item.description}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {item.location}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.type}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {item.featured ? (
                        <Badge className="bg-yellow-100 text-yellow-800">
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      ) : (
                        <Badge variant="outline">Not Featured</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getPriorityBadge(item.priority)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Building2 className="h-4 w-4 mr-1 text-gray-400" />
                      <span className="text-sm">{item.operator}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.views}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(item.addedDate).toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePreview(item)}
                        title="Preview"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(item)}
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFeatured(item.id)}
                        title="Toggle Featured"
                      >
                        <Star
                          className={`h-4 w-4 ${item.featured ? "text-yellow-500 fill-current" : ""}`}
                        />
                      </Button>
                      {item.status === "active" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUnpublish(item.id)}
                          title="Unpublish"
                        >
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePublish(item.id)}
                          title="Publish"
                        >
                          <Send className="h-4 w-4 text-green-500" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(item.id)}
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Infrastructure Item</DialogTitle>
          </DialogHeader>
          {editingItem && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={editingItem.name}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, name: e.target.value })
                  }
                  placeholder="Infrastructure name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type</Label>
                  <Select
                    value={editingItem.type}
                    onValueChange={(value) =>
                      setEditingItem({ ...editingItem, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {infrastructureTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="operator">Operator</Label>
                  <Input
                    id="operator"
                    value={editingItem.operator}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        operator: e.target.value,
                      })
                    }
                    placeholder="Operating company"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={editingItem.description}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      description: e.target.value,
                    })
                  }
                  placeholder="Infrastructure description"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={editingItem.location}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        location: e.target.value,
                      })
                    }
                    placeholder="Location"
                  />
                </div>
                <div>
                  <Label htmlFor="capacity">Capacity</Label>
                  <Input
                    id="capacity"
                    value={editingItem.capacity}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        capacity: e.target.value,
                      })
                    }
                    placeholder="e.g., 22 MTPA"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={editingItem.priority}
                    onValueChange={(value) =>
                      setEditingItem({ ...editingItem, priority: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={editingItem.status}
                    onValueChange={(value) =>
                      setEditingItem({ ...editingItem, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog open={isPreviewDialogOpen} onOpenChange={setIsPreviewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Infrastructure Preview</DialogTitle>
          </DialogHeader>
          {previewItem && (
            <div className="space-y-6">
              <div className="border-b pb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <Badge variant="outline">{previewItem.type}</Badge>
                  {previewItem.featured && (
                    <Badge className="bg-yellow-100 text-yellow-800">
                      <Star className="h-3 w-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                  {getStatusBadge(previewItem.status)}
                </div>
                <h1 className="text-3xl font-bold mb-2">{previewItem.name}</h1>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {previewItem.location}
                  </div>
                  <div className="flex items-center">
                    <Building2 className="h-4 w-4 mr-1" />
                    {previewItem.operator}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-700">{previewItem.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Capacity</h4>
                  <p className="text-sm text-gray-600">
                    {previewItem.capacity}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Priority</h4>
                  <div>{getPriorityBadge(previewItem.priority)}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Views</h4>
                  <p className="text-sm text-gray-600">{previewItem.views}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Added Date</h4>
                  <p className="text-sm text-gray-600">
                    {new Date(previewItem.addedDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setIsPreviewDialogOpen(false)}>
              Close Preview
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InfrastructureManagement;
