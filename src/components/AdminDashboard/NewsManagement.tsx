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
  Newspaper,
  Search,
  Filter,
  Plus,
  Edit,
  Eye,
  Trash2,
  Star,
  Calendar,
  User,
  MoreHorizontal,
  TrendingUp,
  Save,
  Send,
  X,
} from "lucide-react";

const NewsManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterFeatured, setFilterFeatured] = useState("all");
  const [editingArticle, setEditingArticle] = useState(null);
  const [previewArticle, setPreviewArticle] = useState(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isPreviewDialogOpen, setIsPreviewDialogOpen] = useState(false);

  // Mock news articles data
  const newsArticles = [
    {
      id: "1",
      title: "Nigeria Approves New Gas Pipeline Project Worth $2.8 Billion",
      category: "Infrastructure",
      status: "published",
      featured: true,
      author: "Energy Desk",
      publishDate: "2024-02-20",
      views: 5432,
      shares: 234,
      excerpt:
        "The Federal Government has approved a major gas pipeline project connecting Lagos to northern states...",
      tags: ["Gas", "Pipeline", "Infrastructure"],
      priority: "high",
    },
    {
      id: "2",
      title: "Renewable Energy Investment Reaches Record High in West Africa",
      category: "Renewable Energy",
      status: "published",
      featured: true,
      author: "Sustainability Team",
      publishDate: "2024-02-19",
      views: 3876,
      shares: 189,
      excerpt:
        "Investment in renewable energy projects across West Africa has reached unprecedented levels...",
      tags: ["Renewable", "Investment", "West Africa"],
      priority: "high",
    },
    {
      id: "3",
      title: "Oil Production Increases by 15% in Q1 2024",
      category: "Oil & Gas",
      status: "published",
      featured: false,
      author: "Market Analysis",
      publishDate: "2024-02-18",
      views: 2945,
      shares: 156,
      excerpt:
        "Nigeria's oil production has shown significant improvement in the first quarter of 2024...",
      tags: ["Oil", "Production", "Statistics"],
      priority: "medium",
    },
    {
      id: "4",
      title: "New Environmental Regulations for Energy Sector",
      category: "Policy",
      status: "draft",
      featured: false,
      author: "Policy Team",
      publishDate: null,
      views: 0,
      shares: 0,
      excerpt:
        "The government is introducing new environmental regulations that will impact energy companies...",
      tags: ["Policy", "Environment", "Regulations"],
      priority: "medium",
    },
    {
      id: "5",
      title: "LNG Export Terminal Expansion Completed",
      category: "Infrastructure",
      status: "scheduled",
      featured: true,
      author: "Infrastructure Team",
      publishDate: "2024-02-25",
      views: 0,
      shares: 0,
      excerpt:
        "The expansion of the Bonny Island LNG terminal has been successfully completed ahead of schedule...",
      tags: ["LNG", "Terminal", "Expansion"],
      priority: "high",
    },
  ];

  const filteredArticles = newsArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || article.category === filterCategory;
    const matchesStatus =
      filterStatus === "all" || article.status === filterStatus;
    const matchesFeatured =
      filterFeatured === "all" ||
      (filterFeatured === "featured" && article.featured) ||
      (filterFeatured === "not-featured" && !article.featured);
    return matchesSearch && matchesCategory && matchesStatus && matchesFeatured;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-100 text-green-800">Published</Badge>;
      case "draft":
        return <Badge className="bg-yellow-100 text-yellow-800">Draft</Badge>;
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>;
      case "archived":
        return <Badge className="bg-gray-100 text-gray-800">Archived</Badge>;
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

  const categories = [
    "Infrastructure",
    "Oil & Gas",
    "Renewable Energy",
    "Policy",
    "Market Analysis",
    "Technology",
  ];

  const handleEdit = (article) => {
    setEditingArticle({ ...article });
    setIsEditDialogOpen(true);
  };

  const handlePreview = (article) => {
    setPreviewArticle(article);
    setIsPreviewDialogOpen(true);
  };

  const handleSave = () => {
    // Mock save functionality
    console.log("Saving article:", editingArticle);
    setIsEditDialogOpen(false);
    setEditingArticle(null);
  };

  const handlePublish = (articleId) => {
    // Mock publish functionality
    console.log("Publishing article:", articleId);
  };

  const handleUnpublish = (articleId) => {
    // Mock unpublish functionality
    console.log("Unpublishing article:", articleId);
  };

  const handleDelete = (articleId) => {
    // Mock delete functionality
    if (confirm("Are you sure you want to delete this article?")) {
      console.log("Deleting article:", articleId);
    }
  };

  const toggleFeatured = (articleId) => {
    // Mock toggle featured functionality
    console.log("Toggling featured status for article:", articleId);
  };

  return (
    <div className="space-y-6 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-text-strong">
            News & Featured Content Management
          </h2>
          <p className="text-text-muted mt-1">
            Manage news articles and featured content on the platform
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Preview News Page
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Article
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {newsArticles.length}
            </div>
            <div className="text-sm text-gray-600">Total Articles</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {newsArticles.filter((a) => a.status === "published").length}
            </div>
            <div className="text-sm text-gray-600">Published</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {newsArticles.filter((a) => a.featured).length}
            </div>
            <div className="text-sm text-gray-600">Featured Articles</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {newsArticles.reduce((sum, a) => sum + a.views, 0)}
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
                placeholder="Search articles by title, author, or content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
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
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterFeatured} onValueChange={setFilterFeatured}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by featured" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Articles</SelectItem>
                <SelectItem value="featured">Featured Only</SelectItem>
                <SelectItem value="not-featured">Not Featured</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* News Articles Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Newspaper className="h-5 w-5" />
            <span>News Articles ({filteredArticles.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Article</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Analytics</TableHead>
                <TableHead>Publish Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredArticles.map((article) => (
                <TableRow key={article.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium flex items-center">
                        <Newspaper className="h-4 w-4 mr-2 text-blue-600" />
                        {article.title}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {article.excerpt}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {article.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{article.category}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(article.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {article.featured ? (
                        <Badge className="bg-yellow-100 text-yellow-800">
                          <Star className="h-3 w-3 mr-1" />
                          Featured
                        </Badge>
                      ) : (
                        <Badge variant="outline">Not Featured</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getPriorityBadge(article.priority)}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1 text-gray-400" />
                      <span className="text-sm">{article.author}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm space-y-1">
                      <div className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {article.views} views
                      </div>
                      <div className="flex items-center">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {article.shares} shares
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 mr-1" />
                      {article.publishDate
                        ? new Date(article.publishDate).toLocaleDateString()
                        : "Not scheduled"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePreview(article)}
                        title="Preview"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(article)}
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFeatured(article.id)}
                        title="Toggle Featured"
                      >
                        <Star
                          className={`h-4 w-4 ${article.featured ? "text-yellow-500 fill-current" : ""}`}
                        />
                      </Button>
                      {article.status === "published" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUnpublish(article.id)}
                          title="Unpublish"
                        >
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePublish(article.id)}
                          title="Publish"
                        >
                          <Send className="h-4 w-4 text-green-500" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(article.id)}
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
            <DialogTitle>Edit Article</DialogTitle>
          </DialogHeader>
          {editingArticle && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={editingArticle.title}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      title: e.target.value,
                    })
                  }
                  placeholder="Article title"
                />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={editingArticle.category}
                  onValueChange={(value) =>
                    setEditingArticle({ ...editingArticle, category: value })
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
              <div>
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  value={editingArticle.excerpt}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      excerpt: e.target.value,
                    })
                  }
                  placeholder="Article excerpt"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  value={
                    editingArticle.content ||
                    "Full article content would go here..."
                  }
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      content: e.target.value,
                    })
                  }
                  placeholder="Article content"
                  rows={10}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="author">Author</Label>
                  <Input
                    id="author"
                    value={editingArticle.author}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        author: e.target.value,
                      })
                    }
                    placeholder="Author name"
                  />
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    value={editingArticle.priority}
                    onValueChange={(value) =>
                      setEditingArticle({ ...editingArticle, priority: value })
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
              </div>
              <div>
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input
                  id="tags"
                  value={editingArticle.tags?.join(", ") || ""}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      tags: e.target.value
                        .split(", ")
                        .filter((tag) => tag.trim()),
                    })
                  }
                  placeholder="tag1, tag2, tag3"
                />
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
            <DialogTitle>Article Preview</DialogTitle>
          </DialogHeader>
          {previewArticle && (
            <div className="space-y-6">
              <div className="border-b pb-4">
                <h1 className="text-3xl font-bold mb-2">
                  {previewArticle.title}
                </h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>By {previewArticle.author}</span>
                  <span>•</span>
                  <span>{previewArticle.category}</span>
                  <span>•</span>
                  <span>
                    {previewArticle.publishDate
                      ? new Date(
                          previewArticle.publishDate,
                        ).toLocaleDateString()
                      : "Not published"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {previewArticle.tags?.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 mb-4">
                  {previewArticle.excerpt}
                </p>
                <div className="text-gray-900">
                  {previewArticle.content ||
                    "Full article content would be displayed here..."}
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

export default NewsManagement;
