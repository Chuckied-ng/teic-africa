import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../App";
import AdminDashboardLayout from "./AdminDashboardLayout";
import Overview from "./Overview";
import Users from "./Users";
import Organizations from "./Organizations";
import Assets from "./Assets";
import SpatialData from "./SpatialData";
import Projects from "./Projects";
import Dashboards from "./Dashboards";
import Reports from "./Reports";
import InfrastructureManagement from "./InfrastructureManagement";
import NewsManagement from "./NewsManagement";
import EventsWebinarsManagement from "./EventsWebinarsManagement";
import RequestsManagement from "./RequestsManagement";
import Notifications from "./Notifications";
import Audit from "./Audit";
import Settings from "./Settings";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("analytics");
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  // Check if user has admin role
  const isAdmin = user?.role === "admin" || user?.email?.includes("admin");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/signin");
    } else if (!isAdmin) {
      navigate("/dashboard"); // Redirect non-admin users to regular dashboard
    }
  }, [isAuthenticated, isAdmin, navigate]);

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "analytics":
        return <Overview />;
      case "users":
        return <Users />;
      case "organizations":
        return <Organizations />;
      case "assets":
        return <Assets />;
      case "spatial":
        return <SpatialData />;
      case "projects":
        return <Projects />;
      case "dashboards":
        return <Dashboards />;
      case "reports":
        return <Reports />;
      case "infrastructure":
        return <InfrastructureManagement />;
      case "news":
        return <NewsManagement />;
      case "events":
        return <EventsWebinarsManagement />;
      case "requests":
        return <RequestsManagement />;
      case "notifications":
        return <Notifications />;
      case "audit":
        return <Audit />;
      case "settings":
        return <Settings />;
      default:
        return <Overview />;
    }
  };

  return (
    <AdminDashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AdminDashboardLayout>
  );
};

export default AdminDashboard;
