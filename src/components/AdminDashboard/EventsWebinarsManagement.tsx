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
  Calendar,
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  Trash2,
  Users,
  Clock,
  MapPin,
  Video,
  MoreHorizontal,
  Link,
  Save,
  Send,
  X,
} from "lucide-react";

const EventsWebinarsManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [editingEvent, setEditingEvent] = useState(null);
  const [previewEvent, setPreviewEvent] = useState(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false);

  // Mock events and webinars data
  const events = [
    {
      id: "1",
      title: "Nigeria Energy Summit 2024",
      type: "event",
      category: "Conference",
      status: "upcoming",
      date: "2024-03-15",
      time: "09:00",
      duration: "8 hours",
      location: "Lagos, Nigeria",
      isVirtual: false,
      registrations: 456,
      maxCapacity: 500,
      speaker: "Dr. Amina Mohammed",
      description:
        "Annual summit bringing together energy sector leaders and policymakers",
      registrationFee: "$150",
      createdDate: "2024-01-15",
    },
    {
      id: "2",
      title: "Renewable Energy Investment Webinar",
      type: "webinar",
      category: "Investment",
      status: "upcoming",
      date: "2024-02-28",
      time: "14:00",
      duration: "2 hours",
      location: "Online",
      isVirtual: true,
      registrations: 234,
      maxCapacity: 1000,
      speaker: "Prof. Sarah Johnson",
      description:
        "Exploring investment opportunities in West African renewable energy projects",
      registrationFee: "Free",
      createdDate: "2024-02-01",
    },
    {
      id: "3",
      title: "Oil & Gas Technology Workshop",
      type: "workshop",
      category: "Technology",
      status: "completed",
      date: "2024-02-10",
      time: "10:00",
      duration: "6 hours",
      location: "Port Harcourt, Nigeria",
      isVirtual: false,
      registrations: 89,
      maxCapacity: 100,
      speaker: "Eng. Michael Okafor",
      description:
        "Hands-on workshop on latest oil and gas extraction technologies",
      registrationFee: "$200",
      createdDate: "2024-01-20",
    },
    {
      id: "4",
      title: "ESG in Energy Sector Panel Discussion",
      type: "webinar",
      category: "ESG",
      status: "draft",
      date: "2024-03-20",
      time: "16:00",
      duration: "1.5 hours",
      location: "Online",
      isVirtual: true,
      registrations: 0,
      maxCapacity: 500,
      speaker: "Panel of Experts",
      description:
        "Discussion on environmental, social, and governance practices in energy",
      registrationFee: "Free",
      createdDate: "2024-02-15",
    },
    {
      id: "5",
      title: "Energy Infrastructure Financing Forum",
      type: "event",
      category: "Finance",
      status: "cancelled",
      date: "2024-02-25",
      time: "09:00",
      duration: "4 hours",
      location: "Abuja, Nigeria",
      isVirtual: false,
      registrations: 67,
      maxCapacity: 200,
      speaker: "Various Speakers",
      description:
        "Forum on financing mechanisms for energy infrastructure projects",
      registrationFee: "$100",
      createdDate: "2024-01-30",
    },
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || event.type === filterType;
    const matchesStatus =
      filterStatus === "all" || event.status === filterStatus;
    const matchesCategory =
      filterCategory === "all" || event.category === filterCategory;
    return matchesSearch && matchesType && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge className="bg-blue-100 text-blue-800">Upcoming</Badge>;
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>;
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800">Cancelled</Badge>;
      case "live":
        return <Badge className="bg-purple-100 text-purple-800">Live</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "event":
        return <Badge className="bg-blue-100 text-blue-800">Event</Badge>;
      case "webinar":
        return <Badge className="bg-green-100 text-green-800">Webinar</Badge>;
      case "workshop":
        return (
          <Badge className="bg-purple-100 text-purple-800">Workshop</Badge>
        );
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const eventTypes = ["event", "webinar", "workshop"];
  const categories = [
    "Conference",
    "Investment",
    "Technology",
    "ESG",
    "Finance",
  ];

  const handleEdit = (event) => {
    setEditingEvent({ ...event });
    setIsEditDialogOpen(true);
  };

  const handlePreview = (event) => {
    setPreviewEvent(event);
    setIsPreviewDialogOpen(true);
  };

  const handleSave = () => {
    console.log("Saving event:", editingEvent);
    setIsEditDialogOpen(false);
    setEditingEvent(null);
  };

  const handlePublish = (eventId) => {
    console.log("Publishing event:", eventId);
  };

  const handleCancel = (eventId) => {
    if (confirm("Are you sure you want to cancel this event?")) {
      console.log("Cancelling event:", eventId);
    }
  };

  const handleDelete = (eventId) => {
    if (confirm("Are you sure you want to delete this event?")) {
      console.log("Deleting event:", eventId);
    }
  };

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            Events & Webinars Management
          </h2>
          <p className="text-text-muted mt-1">
            Manage events, webinars, and workshops on the platform
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview Events Page
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {events.length}
            </div>
            <div className="text-sm text-gray-600">Total Events</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {events.filter((e) => e.status === "upcoming").length}
            </div>
            <div className="text-sm text-gray-600">Upcoming Events</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {events.reduce((sum, e) => sum + e.registrations, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Registrations</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {events.filter((e) => e.isVirtual).length}
            </div>
            <div className="text-sm text-gray-600">Virtual Events</div>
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
                placeholder="Search events by title, speaker, or description..."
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
                {eventTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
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
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="live">Live</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Events Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Events & Webinars ({filteredEvents.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Registrations</TableHead>
                <TableHead>Speaker</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEvents.map((event) => (
                <TableRow key={event.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        {event.isVirtual ? (
                          <Video className="h-4 w-4 mr-2 text-blue-600" />
                        ) : (
                          <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                        )}
                        {event.title}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {event.description}
                      </div>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {event.category}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>{getTypeBadge(event.type)}</TableCell>
                  <TableCell>{getStatusBadge(event.status)}</TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {event.time} ({event.duration})
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      {event.isVirtual ? (
                        <>
                          <Video className="h-3 w-3 mr-1" />
                          Online
                        </>
                      ) : (
                        <>
                          <MapPin className="h-3 w-3 mr-1" />
                          {event.location}
                        </>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="flex items-center">
                        <Users className="h-3 w-3 mr-1" />
                        {event.registrations} / {event.maxCapacity}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                        <div
                          className="bg-blue-600 h-1 rounded-full"
                          style={{
                            width: `${(event.registrations / event.maxCapacity) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{event.speaker}</div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        event.registrationFee === "Free" ? "outline" : "default"
                      }
                    >
                      {event.registrationFee}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePreview(event)}
                        title="Preview"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(event)}
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      {event.status === "draft" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePublish(event.id)}
                          title="Publish"
                        >
                          <Send className="h-4 w-4 text-green-500" />
                        </Button>
                      )}
                      {(event.status === "upcoming" ||
                        event.status === "scheduled") && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCancel(event.id)}
                          title="Cancel Event"
                        >
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(event.id)}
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
            <DialogTitle>Edit Event</DialogTitle>
          </DialogHeader>
          {editingEvent && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Event Title</Label>
                <Input
                  id="title"
                  value={editingEvent.title}
                  onChange={(e) =>
                    setEditingEvent({ ...editingEvent, title: e.target.value })
                  }
                  placeholder="Event title"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type</Label>
                  <Select
                    value={editingEvent.type}
                    onValueChange={(value) =>
                      setEditingEvent({ ...editingEvent, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {eventTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={editingEvent.category}
                    onValueChange={(value) =>
                      setEditingEvent({ ...editingEvent, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={editingEvent.description}
                  onChange={(e) =>
                    setEditingEvent({
                      ...editingEvent,
                      description: e.target.value,
                    })
                  }
                  placeholder="Event description"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={editingEvent.date}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, date: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={editingEvent.time}
                    onChange={(e) =>
                      setEditingEvent({ ...editingEvent, time: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    value={editingEvent.duration}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        duration: e.target.value,
                      })
                    }
                    placeholder="e.g., 2 hours"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={editingEvent.location}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        location: e.target.value,
                      })
                    }
                    placeholder="Event location or 'Online'"
                  />
                </div>
                <div>
                  <Label htmlFor="speaker">Speaker</Label>
                  <Input
                    id="speaker"
                    value={editingEvent.speaker}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        speaker: e.target.value,
                      })
                    }
                    placeholder="Speaker name"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="maxCapacity">Max Capacity</Label>
                  <Input
                    id="maxCapacity"
                    type="number"
                    value={editingEvent.maxCapacity}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        maxCapacity: parseInt(e.target.value),
                      })
                    }
                    placeholder="Maximum attendees"
                  />
                </div>
                <div>
                  <Label htmlFor="registrationFee">Registration Fee</Label>
                  <Input
                    id="registrationFee"
                    value={editingEvent.registrationFee}
                    onChange={(e) =>
                      setEditingEvent({
                        ...editingEvent,
                        registrationFee: e.target.value,
                      })
                    }
                    placeholder="e.g., $50 or Free"
                  />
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
            <DialogTitle>Event Preview</DialogTitle>
          </DialogHeader>
          {previewEvent && (
            <div className="space-y-6">
              <div className="border-b pb-4">
                <div className="flex items-center space-x-2 mb-2">
                  {previewEvent.isVirtual ? (
                    <Video className="h-5 w-5 text-blue-600" />
                  ) : (
                    <Calendar className="h-5 w-5 text-blue-600" />
                  )}
                  <Badge variant="outline">{previewEvent.type}</Badge>
                  <Badge variant="outline">{previewEvent.category}</Badge>
                </div>
                <h1 className="text-3xl font-bold mb-2">
                  {previewEvent.title}
                </h1>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(previewEvent.date).toLocaleDateString()} at{" "}
                    {previewEvent.time}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    Duration: {previewEvent.duration}
                  </div>
                  <div className="flex items-center">
                    {previewEvent.isVirtual ? (
                      <Video className="h-4 w-4 mr-1" />
                    ) : (
                      <MapPin className="h-4 w-4 mr-1" />
                    )}
                    {previewEvent.location}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    Speaker: {previewEvent.speaker}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-700">{previewEvent.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Registration</h4>
                  <p className="text-sm text-gray-600">
                    Fee: {previewEvent.registrationFee}
                    <br />
                    Capacity: {previewEvent.registrations}/
                    {previewEvent.maxCapacity}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Status</h4>
                  <div>{getStatusBadge(previewEvent.status)}</div>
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

export default EventsWebinarsManagement;
