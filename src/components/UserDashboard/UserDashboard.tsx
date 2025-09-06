import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../App";
import UserDashboardLayout from "./UserDashboardLayout";
import Overview from "./Overview";
import EnergyInfrastructureDashboard from "./EnergyInfrastructureDashboard";
import PaymentHistory from "./PaymentHistory";
import AIAssistant from "./AIAssistant";
import ProfileSettings from "./ProfileSettings";
import ReportsAndSavedItems from "./ReportsAndSavedItems";
import ActivityAndUsage from "./ActivityAndUsage";
import Notifications from "./Notifications";
import EventsAndWebinars from "./EventsAndWebinars";
import SupportAndHelp from "./SupportAndHelp";

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/signin");
    } else if (user?.role === "admin") {
      // Redirect admin users to admin dashboard
      navigate("/admin");
    }
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated || user?.role === "admin") {
    return null;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "infrastructure":
        return <EnergyInfrastructureDashboard />;
      case "reports":
        return <ReportsAndSavedItems />;
      case "ai-assistant":
        return <AIAssistant />;
      case "payments":
        return <PaymentHistory />;
      case "activity":
        return <ActivityAndUsage />;
      case "notifications":
        return <Notifications />;
      case "events":
        return <EventsAndWebinars />;
      case "profile":
        return <ProfileSettings />;
      case "support":
        return <SupportAndHelp />;
      default:
        return <Overview />;
    }
  };

  return (
    <UserDashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </UserDashboardLayout>
  );
};

export default UserDashboard;
