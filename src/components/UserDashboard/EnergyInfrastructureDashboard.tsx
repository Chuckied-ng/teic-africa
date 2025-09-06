import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Layers,
  Info,
  Bookmark,
  BookmarkCheck,
  Download,
  Eye,
  Building2,
  Users,
  Globe,
  Crown,
  Lock,
} from "lucide-react";
import { useAuth } from "@/App";

const EnergyInfrastructureDashboard = () => {
  const { isAuthenticated } = useAuth();
  const [selectedCountry, setSelectedCountry] = useState("Nigeria");
  const [selectedOperator, setSelectedOperator] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedAssetType, setSelectedAssetType] = useState("all");
  const [mapView, setMapView] = useState("grid");
  const [bookmarkedAssets, setBookmarkedAssets] = useState<string[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<any>(null);

  const africanCountries = [
    "Nigeria",
    "South Africa",
    "Egypt",
    "Kenya",
    "Ghana",
    "Morocco",
    "Ethiopia",
    "Tanzania",
    "Uganda",
    "Rwanda",
  ];

  const operators = [
    { id: "all", name: "All Operators" },
    { id: "shell", name: "Shell Nigeria" },
    { id: "chevron", name: "Chevron Nigeria" },
    { id: "nnpc", name: "NNPC Limited" },
    { id: "nlng", name: "Nigeria LNG" },
    { id: "totalenergies", name: "TotalEnergies" },
    { id: "independent", name: "Independent Power Producers" },
  ];

  const assetTypes = [
    { id: "all", name: "All Asset Types" },
    { id: "oil-platform", name: "Oil Platforms" },
    { id: "gas-platform", name: "Gas Platforms" },
    { id: "refinery", name: "Refineries" },
    { id: "pipeline", name: "Pipelines" },
    { id: "power-station", name: "Power Stations" },
    { id: "renewable", name: "Renewable Energy" },
    { id: "storage", name: "Storage Facilities" },
  ];

  const energyAssets = [
    {
      id: "asset-1",
      name: "Bonny Island LNG Terminal",
      country: "Nigeria",
      region: "Rivers",
      type: "gas-platform",
      operator: "nlng",
      capacity: "22 MTPA",
      status: "operational",
      ownership: "Joint Venture",
      coordinates: { x: 45, y: 35 },
      commissioned: "1999",
      technology: "LNG Processing",
    },
    {
      id: "asset-2",
      name: "Forcados Oil Terminal",
      country: "Nigeria",
      region: "Delta",
      type: "oil-platform",
      operator: "shell",
      capacity: "400,000 bpd",
      status: "operational",
      ownership: "Joint Venture",
      coordinates: { x: 55, y: 45 },
      commissioned: "1978",
      technology: "Crude Oil Export",
    },
    {
      id: "asset-3",
      name: "Port Harcourt Refinery",
      country: "Nigeria",
      region: "Rivers",
      type: "refinery",
      operator: "nnpc",
      capacity: "210,000 bpd",
      status: "maintenance",
      ownership: "State-Owned",
      coordinates: { x: 25, y: 75 },
      commissioned: "1989",
      technology: "Crude Oil Refining",
    },
    {
      id: "asset-4",
      name: "Escravos Gas Plant",
      country: "Nigeria",
      region: "Delta",
      type: "gas-platform",
      operator: "chevron",
      capacity: "1.2 BCF/day",
      status: "operational",
      ownership: "Joint Venture",
      coordinates: { x: 65, y: 55 },
      commissioned: "2013",
      technology: "Gas Processing",
    },
    {
      id: "asset-5",
      name: "Kaduna Solar Farm",
      country: "Nigeria",
      region: "Kaduna",
      type: "renewable",
      operator: "independent",
      capacity: "75 MW",
      status: "operational",
      ownership: "Private",
      coordinates: { x: 35, y: 50 },
      commissioned: "2022",
      technology: "Solar PV",
    },
  ];

  const recentlyViewed = [energyAssets[0], energyAssets[2], energyAssets[4]];

  const filteredAssets = energyAssets.filter((asset) => {
    if (selectedCountry !== "all" && asset.country !== selectedCountry)
      return false;
    if (selectedOperator !== "all" && asset.operator !== selectedOperator)
      return false;
    if (selectedAssetType !== "all" && asset.type !== selectedAssetType)
      return false;
    return true;
  });

  const toggleBookmark = (assetId: string) => {
    setBookmarkedAssets((prev) =>
      prev.includes(assetId)
        ? prev.filter((id) => id !== assetId)
        : [...prev, assetId],
    );
  };

  const handleAssetClick = (asset: any) => {
    setSelectedAsset(asset);
  };

  const handleRequestReport = (isPremium: boolean = false) => {
    if (isPremium) {
      alert(
        "Premium report request submitted! You will receive a comprehensive analysis within 24 hours.",
      );
    } else {
      alert(
        "Freemium report request submitted! You will receive a basic summary within 48 hours. Upgrade to Premium for detailed analysis.",
      );
    }
  };

  return (
    <div className="space-y-6 bg-white">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
        <div className="flex flex-wrap items-center gap-4">
          <Select value={selectedCountry} onValueChange={setSelectedCountry}>
            <SelectTrigger className="w-48">
              <Globe className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {africanCountries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedOperator} onValueChange={setSelectedOperator}>
            <SelectTrigger className="w-48">
              <Building2 className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Select Operator" />
            </SelectTrigger>
            <SelectContent>
              {operators.map((operator) => (
                <SelectItem key={operator.id} value={operator.id}>
                  {operator.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={selectedAssetType}
            onValueChange={setSelectedAssetType}
          >
            <SelectTrigger className="w-48">
              <Zap className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Asset Type" />
            </SelectTrigger>
            <SelectContent>
              {assetTypes.map((type) => (
                <SelectItem key={type.id} value={type.id}>
                  {type.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant={mapView === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setMapView("grid")}
          >
            <Layers className="h-4 w-4 mr-2" />
            Grid View
          </Button>
          <Button
            variant={mapView === "satellite" ? "default" : "outline"}
            size="sm"
            onClick={() => setMapView("satellite")}
          >
            <MapPin className="h-4 w-4 mr-2" />
            Satellite
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {filteredAssets.length}
            </div>
            <div className="text-sm text-gray-600">Total Assets</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {filteredAssets.filter((a) => a.status === "operational").length}
            </div>
            <div className="text-sm text-gray-600">Operational</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {filteredAssets.filter((a) => a.status === "maintenance").length}
            </div>
            <div className="text-sm text-gray-600">Maintenance</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {bookmarkedAssets.length}
            </div>
            <div className="text-sm text-gray-600">Bookmarked</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Interactive Map */}
        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Africa Oil, Gas & Energy Infrastructure Map</span>
              </div>
              {isAuthenticated && (
                <Badge variant="outline">
                  {filteredAssets.length} assets shown
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isAuthenticated ? (
              <div className="aspect-video bg-gradient-to-br from-blue-50 to-green-50 rounded-lg relative overflow-hidden border-2 border-gray-200">
                {/* Africa continent outline */}
                <div className="absolute inset-0 opacity-10">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      d="M20,15 Q25,10 35,12 Q45,8 55,15 Q65,12 75,20 Q80,30 78,45 Q75,60 70,70 Q60,80 50,85 Q40,88 30,85 Q20,80 15,70 Q10,55 12,40 Q15,25 20,15 Z"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="0.5"
                    />
                  </svg>
                </div>

                {/* Clickable Asset Markers */}
                <div className="relative z-10 w-full h-full">
                  {filteredAssets.map((asset) => {
                    const isBookmarked = bookmarkedAssets.includes(asset.id);
                    const isSelected = selectedAsset?.id === asset.id;
                    return (
                      <div
                        key={asset.id}
                        className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group ${
                          isSelected ? "z-20" : "z-10"
                        }`}
                        style={{
                          left: `${asset.coordinates.x}%`,
                          top: `${asset.coordinates.y}%`,
                        }}
                        onClick={() => handleAssetClick(asset)}
                      >
                        <div
                          className={`relative ${
                            asset.type === "oil-platform"
                              ? "w-6 h-6 bg-red-500"
                              : asset.type === "gas-platform"
                                ? "w-6 h-6 bg-blue-500"
                                : asset.type === "refinery"
                                  ? "w-5 h-5 bg-orange-500"
                                  : asset.type === "renewable"
                                    ? "w-5 h-5 bg-green-500"
                                    : "w-5 h-5 bg-purple-500"
                          } rounded-full shadow-lg transition-all duration-200 hover:scale-125 ${
                            isSelected ? "ring-4 ring-yellow-400 scale-125" : ""
                          } ${
                            asset.status === "operational"
                              ? "animate-pulse"
                              : "opacity-75"
                          }`}
                        >
                          {isBookmarked && (
                            <BookmarkCheck className="absolute -top-1 -right-1 w-3 h-3 text-yellow-500 fill-current" />
                          )}
                        </div>

                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                          <div className="bg-black text-white text-xs rounded py-1 px-2 whitespace-nowrap">
                            {asset.name}
                            <div className="text-gray-300">
                              {asset.capacity} • {asset.status}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 space-y-2 shadow-lg">
                  <div className="text-sm font-semibold mb-2">Asset Types</div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span>Oil Platforms</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-blue-500 rounded-full" />
                    <span>Gas Platforms</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-orange-500 rounded-full" />
                    <span>Refineries</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    <span>Renewable Energy</span>
                  </div>
                </div>
              </div>
            ) : (
              /* Login Placeholder */
              <div className="aspect-video bg-gradient-to-br from-blue-50/50 to-green-50/50 rounded-lg relative overflow-hidden border-2 border-gray-200 flex items-center justify-center">
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />
                <div className="relative z-10 text-center px-8 py-12">
                  <div className="mb-6">
                    <Lock className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      Log in to explore the Africa Oil, Gas & Energy
                      Infrastructure Map
                    </h3>
                    <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
                      Access detailed asset data, operational status, and live
                      infrastructure analytics inside your dashboard.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      variant="default"
                      size="lg"
                      className="px-8"
                      onClick={() => (window.location.href = "/signin")}
                    >
                      Log In
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="px-8"
                      onClick={() => (window.location.href = "/signin")}
                    >
                      Create Account
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Asset Details Panel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Info className="h-5 w-5" />
              <span>Asset Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isAuthenticated ? (
              selectedAsset ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">
                        {selectedAsset.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {selectedAsset.country}, {selectedAsset.region}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleBookmark(selectedAsset.id)}
                      className={
                        bookmarkedAssets.includes(selectedAsset.id)
                          ? "text-yellow-600"
                          : "text-gray-400"
                      }
                    >
                      {bookmarkedAssets.includes(selectedAsset.id) ? (
                        <BookmarkCheck className="h-4 w-4" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Capacity</span>
                      <span className="font-medium">
                        {selectedAsset.capacity}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Status</span>
                      <Badge
                        variant={
                          selectedAsset.status === "operational"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {selectedAsset.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Operator</span>
                      <span className="font-medium text-sm">
                        {operators.find(
                          (op) => op.id === selectedAsset.operator,
                        )?.name || selectedAsset.operator}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Ownership</span>
                      <span className="font-medium text-sm">
                        {selectedAsset.ownership}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Technology</span>
                      <span className="font-medium text-sm">
                        {selectedAsset.technology}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">
                        Commissioned
                      </span>
                      <span className="font-medium text-sm">
                        {selectedAsset.commissioned}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t space-y-2">
                    <Button
                      className="w-full"
                      size="sm"
                      onClick={() => handleRequestReport(false)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Request Basic Report
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full border-yellow-400 text-yellow-700 hover:bg-yellow-50"
                      size="sm"
                      onClick={() => handleRequestReport(true)}
                    >
                      <Crown className="h-4 w-4 mr-2" />
                      Premium Report
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Click on an asset marker to view details</p>
                </div>
              )
            ) : (
              <div className="text-center text-gray-500 py-8">
                <Lock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="mb-2">Log in to view asset details</p>
                <p className="text-sm text-gray-400">
                  Access comprehensive infrastructure data
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Bookmarks and Recent Views */}
      {isAuthenticated && (
        <Tabs defaultValue="bookmarks" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger
              value="bookmarks"
              className="flex items-center space-x-2"
            >
              <Bookmark className="h-4 w-4" />
              <span>Bookmarked Assets</span>
            </TabsTrigger>
            <TabsTrigger value="recent" className="flex items-center space-x-2">
              <Eye className="h-4 w-4" />
              <span>Recently Viewed</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookmarks">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bookmark className="h-5 w-5" />
                  <span>Bookmarked Assets ({bookmarkedAssets.length})</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {bookmarkedAssets.length > 0 ? (
                  <div className="space-y-3">
                    {energyAssets
                      .filter((asset) => bookmarkedAssets.includes(asset.id))
                      .map((asset) => (
                        <div
                          key={asset.id}
                          className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer"
                          onClick={() => handleAssetClick(asset)}
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-3 h-3 rounded-full ${
                                asset.type === "oil-platform"
                                  ? "bg-red-500"
                                  : asset.type === "gas-platform"
                                    ? "bg-blue-500"
                                    : asset.type === "refinery"
                                      ? "bg-orange-500"
                                      : asset.type === "renewable"
                                        ? "bg-green-500"
                                        : "bg-purple-500"
                              }`}
                            />
                            <div>
                              <p className="font-medium text-sm">
                                {asset.name}
                              </p>
                              <p className="text-xs text-gray-600">
                                {asset.country} • {asset.capacity}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge
                              variant={
                                asset.status === "operational"
                                  ? "default"
                                  : "secondary"
                              }
                              className="text-xs"
                            >
                              {asset.status}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleBookmark(asset.id);
                              }}
                              className="text-yellow-600 hover:text-yellow-700"
                            >
                              <BookmarkCheck className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <Bookmark className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No bookmarked assets yet</p>
                    <p className="text-sm">
                      Click the bookmark icon on any asset to save it here
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recent">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5" />
                  <span>Recently Viewed Assets</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentlyViewed.map((asset) => (
                    <div
                      key={asset.id}
                      className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => handleAssetClick(asset)}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            asset.type === "power-station"
                              ? "bg-red-500"
                              : asset.type === "renewable"
                                ? "bg-green-500"
                                : asset.type === "distribution"
                                  ? "bg-blue-500"
                                  : "bg-purple-500"
                          }`}
                        />
                        <div>
                          <p className="font-medium text-sm">{asset.name}</p>
                          <p className="text-xs text-gray-600">
                            {asset.country} • {asset.capacity}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={
                            asset.status === "operational"
                              ? "default"
                              : "secondary"
                          }
                          className="text-xs"
                        >
                          {asset.status}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(asset.id);
                          }}
                          className={
                            bookmarkedAssets.includes(asset.id)
                              ? "text-yellow-600"
                              : "text-gray-400"
                          }
                        >
                          {bookmarkedAssets.includes(asset.id) ? (
                            <BookmarkCheck className="h-4 w-4" />
                          ) : (
                            <Bookmark className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
};

export default EnergyInfrastructureDashboard;
