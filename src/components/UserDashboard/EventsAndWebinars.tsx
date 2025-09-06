import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Calendar, Clock, Users, ExternalLink } from "lucide-react";

const EventsAndWebinars = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "Nigeria Oil & Gas Infrastructure Summit 2024",
      date: "2024-03-15",
      time: "09:00 AM WAT",
      type: "Conference",
      attendees: 250,
      description:
        "Join industry leaders to discuss the future of oil and gas infrastructure across Nigeria.",
      status: "upcoming",
    },
    {
      id: 2,
      title: "Pipeline Development & Maintenance Webinar",
      date: "2024-03-22",
      time: "02:00 PM WAT",
      type: "Webinar",
      attendees: 150,
      description:
        "Technical deep-dive into oil and gas pipeline infrastructure development and financing.",
      status: "upcoming",
    },
    {
      id: 3,
      title: "FPSO Operations & Maintenance Workshop",
      date: "2024-03-28",
      time: "10:00 AM WAT",
      type: "Workshop",
      attendees: 75,
      description:
        "Hands-on workshop covering FPSO operations and maintenance best practices for offshore oil production.",
      status: "upcoming",
    },
  ];

  const pastEvents = [
    {
      id: 4,
      title: "LNG Export Strategies & Market Dynamics Forum",
      date: "2024-02-20",
      time: "11:00 AM WAT",
      type: "Forum",
      attendees: 200,
      description:
        "Strategic discussion on LNG export opportunities and global market dynamics for Nigerian gas.",
      status: "completed",
      recording: true,
    },
    {
      id: 5,
      title: "Upstream Oil & Gas Development Seminar",
      date: "2024-02-15",
      time: "03:00 PM WAT",
      type: "Seminar",
      attendees: 180,
      description:
        "Exploring upstream oil and gas development opportunities and investment strategies in Nigeria.",
      status: "completed",
      recording: true,
    },
  ];

  return (
    <div className="bg-white min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Oil & Gas Events & Webinars
          </h1>
          <p className="text-gray-600">
            Stay connected with the latest oil and gas industry events,
            webinars, and educational opportunities.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Upcoming Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card
                key={event.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {event.type}
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                      Upcoming
                    </span>
                  </div>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                  <CardDescription>{event.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="w-4 h-4 mr-2" />
                      {event.attendees} expected attendees
                    </div>
                    <Button className="w-full mt-4">Register Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Events */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Past Events
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pastEvents.map((event) => (
              <Card
                key={event.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                      {event.type}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full">
                      Completed
                    </span>
                  </div>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                  <CardDescription>{event.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="w-4 h-4 mr-2" />
                      {event.attendees} attendees
                    </div>
                    {event.recording && (
                      <Button variant="outline" className="w-full mt-4">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Recording
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsAndWebinars;
