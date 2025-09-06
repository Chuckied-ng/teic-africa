import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, Clock, ArrowRight, Search, Filter } from "lucide-react";

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishDate: string;
  readTime: string;
  image: string;
  featured: boolean;
}

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const newsArticles: NewsArticle[] = [
    {
      id: "1",
      title:
        "TEIC Platform Launches New Oil & Gas Infrastructure Transparency Initiative",
      excerpt:
        "Our latest initiative aims to provide unprecedented transparency in Nigeria's oil, gas, and renewable energy infrastructure development and monitoring.",
      content: "Full article content here...",
      category: "Platform Updates",
      publishDate: "2024-01-15",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
      featured: true,
    },
    {
      id: "2",
      title: "Nigeria's Oil & Gas Infrastructure: 2024 Progress Report",
      excerpt:
        "Comprehensive analysis of the current state and future prospects of Nigeria's oil, gas, and renewable energy infrastructure development.",
      content: "Full article content here...",
      category: "Reports",
      publishDate: "2024-01-10",
      readTime: "8 min read",
      image:
        "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
      featured: false,
    },
    {
      id: "3",
      title: "Community Engagement: Building Trust Through Transparency",
      excerpt:
        "How TEIC Platform is fostering community involvement in oil, gas, and renewable energy infrastructure projects across Nigeria.",
      content: "Full article content here...",
      category: "Community",
      publishDate: "2024-01-08",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
      featured: false,
    },
    {
      id: "4",
      title: "ESG Impact: Measuring Success in Oil & Gas Infrastructure",
      excerpt:
        "Our comprehensive approach to Environmental, Social, and Governance impact measurement in oil, gas, and renewable energy projects.",
      content: "Full article content here...",
      category: "ESG",
      publishDate: "2024-01-05",
      readTime: "7 min read",
      image:
        "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80",
      featured: false,
    },
    {
      id: "5",
      title: "Technology Innovation: AI-Powered Infrastructure Monitoring",
      excerpt:
        "Exploring how artificial intelligence is revolutionizing the way we monitor and maintain oil, gas, and renewable energy infrastructure.",
      content: "Full article content here...",
      category: "Technology",
      publishDate: "2024-01-03",
      readTime: "9 min read",
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&q=80",
      featured: false,
    },
    {
      id: "6",
      title: "Partnership Announcement: Expanding Our Network",
      excerpt:
        "TEIC Platform announces strategic partnerships to enhance oil, gas, and renewable energy infrastructure transparency across West Africa.",
      content: "Full article content here...",
      category: "Partnerships",
      publishDate: "2024-01-01",
      readTime: "4 min read",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80",
      featured: false,
    },
  ];

  const categories = [
    "All",
    "Platform Updates",
    "Reports",
    "Community",
    "ESG",
    "Technology",
    "Partnerships",
  ];

  const filteredArticles = newsArticles.filter((article) => {
    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = newsArticles.find((article) => article.featured);
  const regularArticles = filteredArticles.filter(
    (article) => !article.featured,
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-purple-50 to-blue-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-text-strong mb-6 animate-fade-in">
              Latest News & Updates
            </h1>
            <p className="text-xl text-text-muted max-w-3xl mx-auto leading-relaxed">
              Stay informed about the latest developments in Nigeria's oil, gas,
              and renewable energy infrastructure transparency and TEIC Platform
              updates.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-12 max-w-4xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search news articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent glass-card"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent glass-card"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Article */}
      {featuredArticle && selectedCategory === "All" && !searchTerm && (
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16">
          <h2 className="text-2xl font-bold text-text-strong mb-8">
            Featured Story
          </h2>
          <Card className="glass-card overflow-hidden hover:shadow-xl transition-all duration-300">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <Badge
                    variant="secondary"
                    className="bg-primary-grad-start text-white"
                  >
                    {featuredArticle.category}
                  </Badge>
                  <div className="flex items-center text-text-muted text-sm">
                    <Calendar className="h-4 w-4 mr-1" />
                    {formatDate(featuredArticle.publishDate)}
                  </div>
                  <div className="flex items-center text-text-muted text-sm">
                    <Clock className="h-4 w-4 mr-1" />
                    {featuredArticle.readTime}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-text-strong mb-4">
                  {featuredArticle.title}
                </h3>
                <p className="text-text-muted mb-6 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <Button variant="gradient" className="group">
                  Read Full Article
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* News Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
        <h2 className="text-2xl font-bold text-text-strong mb-8">
          {selectedCategory === "All" ? "All News" : selectedCategory}
        </h2>

        {filteredArticles.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-muted text-lg">
              No articles found matching your criteria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article) => (
              <Card
                key={article.id}
                className="glass-card overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge
                    variant="secondary"
                    className="absolute top-4 left-4 bg-white/90 text-text-strong"
                  >
                    {article.category}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-3 text-sm text-text-muted">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(article.publishDate)}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {article.readTime}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-text-strong mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-text-muted mb-4 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <Button variant="outline" className="w-full group">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gradient-to-r from-primary-grad-start to-primary-grad-end py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with TEIC News
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Subscribe to our newsletter and never miss important updates about
            Nigeria's oil, gas, and renewable energy infrastructure.
          </p>
          <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <Button
              variant="secondary"
              className="bg-white text-primary-grad-start hover:bg-gray-100"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">T</span>
                </div>
                <h3 className="text-xl font-bold">TEIC Platform</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Improving transparency in Nigeria's oil, gas, and renewable
                energy infrastructure through innovative technology and
                community engagement.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to="/who-we-are"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Who We Are
                  </Link>
                </li>
                <li>
                  <Link
                    to="/why-teic-matters"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Why TEIC Matters
                  </Link>
                </li>
                <li>
                  <Link
                    to="/news"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    News
                  </Link>
                </li>
                <li>
                  <Link
                    to="/esg-impact"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    ESG/Impact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Infrastructure Map
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Reports
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-6">Contact</h4>
              <ul className="space-y-3">
                <li className="text-gray-400">info@teicplatform.com</li>
                <li className="text-gray-400">+234 123 456 7890</li>
                <li className="text-gray-400">Lagos, Nigeria</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} TEIC Platform. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default News;
