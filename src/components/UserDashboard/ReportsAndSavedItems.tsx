import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "../../App";
import {
  FileText,
  Download,
  Bookmark,
  Search,
  Filter,
  Eye,
  Calendar,
  Bot,
  Crown,
  ExternalLink,
} from "lucide-react";

const ReportsAndSavedItems = () => {
  const { user } = useAuth();
  const isFreemium = user?.tier === "freemium";
  const [activeTab, setActiveTab] = useState("saved");

  const savedItems = [
    {
      id: "1",
      title: "Nigeria Oil & Gas Infrastructure Analysis",
      type: "report",
      date: "2024-01-15",
      size: "2.4 MB",
      summary:
        "Comprehensive analysis of oil and gas production and distribution infrastructure across Nigeria, including FPSO capacity utilization and future expansion plans.",
      tags: ["Nigeria", "Oil & Gas", "Infrastructure", "Analysis"],
    },
    {
      id: "2",
      title: "Nigeria Oil & Gas Policy Brief",
      type: "policy",
      date: "2024-01-10",
      size: "1.8 MB",
      summary:
        "Policy framework analysis for oil and gas sector development in Nigeria, covering regulatory landscape and investment opportunities.",
      tags: ["Policy", "Oil & Gas", "Nigeria"],
    },
    {
      id: "3",
      title: "West Africa Oil & Gas Market ESG Report",
      type: "esg",
      date: "2024-01-08",
      size: "3.1 MB",
      summary:
        "Environmental, Social, and Governance assessment of oil & gas markets across West Africa with sustainability metrics.",
      tags: ["ESG", "West Africa", "Oil & Gas", "Sustainability"],
      premium: true,
    },
  ];

  const downloadCenter = [
    {
      title: "Q4 2023 Oil & Gas Infrastructure Report",
      type: "Quarterly Report",
      size: "4.2 MB",
      downloads: 1247,
      premium: false,
    },
    {
      title: "Nigeria Oil & Gas Sector Investment Guide",
      type: "Investment Guide",
      size: "2.8 MB",
      downloads: 892,
      premium: true,
    },
    {
      title: "Oil & Gas Policy Framework",
      type: "Policy Brief",
      size: "1.5 MB",
      downloads: 634,
      premium: false,
    },
    {
      title: "ESG Compliance Guidelines for Oil & Gas Sector",
      type: "ESG Document",
      size: "3.7 MB",
      downloads: 445,
      premium: true,
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "report":
        return <FileText className="h-4 w-4" />;
      case "policy":
        return <FileText className="h-4 w-4" />;
      case "esg":
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "report":
        return "bg-blue-100 text-blue-700";
      case "policy":
        return "bg-green-100 text-green-700";
      case "esg":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-text-strong">
            Reports & Saved Items
          </h1>
          <p className="text-text-muted">
            Manage your saved oil & gas reports, policy briefs, and ESG
            documents
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="flex items-center space-x-2">
            <Search className="h-4 w-4" />
            <span>Search</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Card>
        <CardContent className="p-4">
          <div className="flex space-x-1">
            <Button
              variant={activeTab === "saved" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("saved")}
              className="flex items-center space-x-2"
            >
              <Bookmark className="h-4 w-4" />
              <span>Saved Items</span>
            </Button>
            <Button
              variant={activeTab === "downloads" ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveTab("downloads")}
              className="flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Download Center</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {activeTab === "saved" && (
        <div className="space-y-4">
          {savedItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div
                        className={`p-2 rounded-lg ${getTypeColor(item.type)}`}
                      >
                        {getTypeIcon(item.type)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-text-strong flex items-center space-x-2">
                          <span>{item.title}</span>
                          {item.premium && (
                            <Crown className="h-4 w-4 text-yellow-500" />
                          )}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-text-muted">
                          <span>{item.date}</span>
                          <span>•</span>
                          <span>{item.size}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <Bot className="h-4 w-4 text-blue-500" />
                        <span className="text-sm font-medium text-blue-600">
                          AI Summary
                        </span>
                      </div>
                      <p className="text-sm text-text-muted bg-blue-50 p-3 rounded-lg">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <Button size="sm" className="flex items-center space-x-2">
                      <Eye className="h-4 w-4" />
                      <span>View</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex items-center space-x-2"
                      disabled={item.premium && isFreemium}
                    >
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </Button>
                    {item.premium && isFreemium && (
                      <p className="text-xs text-yellow-600 text-center">
                        Premium only
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "downloads" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {downloadCenter.map((item, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-text-strong mb-1 flex items-center space-x-2">
                        <span>{item.title}</span>
                        {item.premium && (
                          <Crown className="h-4 w-4 text-yellow-500" />
                        )}
                      </h3>
                      <p className="text-sm text-text-muted mb-2">
                        {item.type}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-text-muted">
                        <span>{item.size}</span>
                        <span>•</span>
                        <span>{item.downloads} downloads</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      className="flex-1 flex items-center justify-center space-x-2"
                      disabled={item.premium && isFreemium}
                    >
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </Button>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>

                  {item.premium && isFreemium && (
                    <p className="text-xs text-yellow-600 text-center mt-2">
                      Upgrade to Premium for access
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {((activeTab === "saved" && savedItems.length === 0) ||
        (activeTab === "downloads" && downloadCenter.length === 0)) && (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text-strong mb-2">
              {activeTab === "saved"
                ? "No Saved Items"
                : "No Downloads Available"}
            </h3>
            <p className="text-text-muted mb-4">
              {activeTab === "saved"
                ? "Start exploring oil & gas infrastructure data and save reports for easy access."
                : "Check back later for new oil & gas reports and documents."}
            </p>
            <Button>
              {activeTab === "saved"
                ? "Explore Oil & Gas Infrastructure"
                : "Browse Oil & Gas Reports"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ReportsAndSavedItems;
