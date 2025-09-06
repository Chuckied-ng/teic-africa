import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  Send,
  Bot,
  User,
  Lightbulb,
  Clock,
  Zap,
  MapPin,
  DollarSign,
  HelpCircle,
} from "lucide-react";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Hello! I'm your TEIC AI Assistant. I can help you with questions about oil & gas infrastructure, production data, investment opportunities, and more. How can I assist you today?",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    {
      icon: Zap,
      question: "What's the current oil production status in Nigeria?",
      category: "Production Status",
    },
    {
      icon: DollarSign,
      question: "What are the latest oil & gas investment opportunities?",
      category: "Investment",
    },
    {
      icon: MapPin,
      question: "Show me nearby oil & gas infrastructure",
      category: "Infrastructure",
    },
    {
      icon: Clock,
      question: "When is the next FPSO maintenance scheduled?",
      category: "Maintenance",
    },
  ];

  const recentQueries = [
    {
      question: "Pipeline capacity in Niger Delta",
      time: "2 hours ago",
      status: "answered",
    },
    {
      question: "How to invest in oil & gas infrastructure",
      time: "1 day ago",
      status: "answered",
    },
    {
      question: "FPSO operations best practices",
      time: "3 days ago",
      status: "answered",
    },
  ];

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(content);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: aiResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes("oil") && lowerQuestion.includes("production")) {
      return "Based on current data, Nigeria's oil production is at 1.8 million barrels per day. The Niger Delta region accounts for 85% of total production. Major producing fields include Bonny Light, Forcados, and Qua Iboe. Current production is below OPEC quota due to infrastructure challenges.";
    }

    if (
      lowerQuestion.includes("investment") ||
      lowerQuestion.includes("opportunity")
    ) {
      return "Current oil & gas investment opportunities include: 1) Deepwater exploration projects in the Gulf of Guinea, 2) Gas processing and LNG facilities, 3) Pipeline infrastructure development, 4) FPSO leasing and operations. The government offers attractive fiscal incentives for upstream investments.";
    }

    if (
      lowerQuestion.includes("infrastructure") ||
      lowerQuestion.includes("map")
    ) {
      return "In Nigeria, there are 47 active FPSO units, 12 major gas processing plants, and over 4,600km of subsea infrastructure. The Niger Delta hosts the majority of oil & gas infrastructure. You can view the detailed infrastructure map in the Oil & Gas Infrastructure Dashboard section.";
    }

    if (
      lowerQuestion.includes("maintenance") ||
      lowerQuestion.includes("fpso")
    ) {
      return "Scheduled FPSO maintenance: 1) Bonny Island FPSO maintenance on January 20th, 2024 (5-7 days), 2) Forcados Terminal upgrade on January 28th, 2024 (3-4 days). You'll receive notifications 48 hours before any scheduled maintenance affecting production.";
    }

    if (
      lowerQuestion.includes("pipeline") &&
      lowerQuestion.includes("capacity")
    ) {
      return "Nigeria's pipeline network includes: 1) Trans-Niger Pipeline (180,000 bpd capacity), 2) Escravos-Lagos Pipeline (275,000 bpd), 3) Nembe Creek Trunk Line (150,000 bpd). Total pipeline capacity is approximately 2.5 million bpd, though utilization varies due to maintenance and security issues.";
    }

    return "Thank you for your question. I'm here to help with information about oil & gas infrastructure, production data, investment opportunities, and industry-related queries. Could you please provide more specific details so I can give you a more accurate response?";
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Interface */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bot className="h-5 w-5" />
              <span>AI Assistant Chat</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Messages */}
            <div className="h-96 overflow-y-auto space-y-4 mb-4 p-4 bg-gray-50 rounded-lg">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start space-x-3 ${
                    message.type === "user"
                      ? "flex-row-reverse space-x-reverse"
                      : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === "user"
                        ? "bg-gradient-to-r from-primary-grad-start to-primary-grad-end"
                        : "bg-gradient-to-r from-blue-1 to-blue-2"
                    }`}
                  >
                    {message.type === "user" ? (
                      <User className="h-4 w-4 text-white" />
                    ) : (
                      <Bot className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.type === "user"
                        ? "bg-gradient-to-r from-primary-grad-start to-primary-grad-end text-white"
                        : "bg-white border shadow-sm"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.type === "user"
                          ? "text-white/70"
                          : "text-gray-500"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-1 to-blue-2 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-white border shadow-sm px-4 py-2 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && handleSendMessage(inputMessage)
                }
                placeholder="Ask me anything about oil & gas infrastructure..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button
                onClick={() => handleSendMessage(inputMessage)}
                disabled={!inputMessage.trim() || isTyping}
                className="px-4"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Questions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5" />
                <span>Quick Questions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {quickQuestions.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start h-auto p-3 text-left hover:bg-gray-50"
                    onClick={() => handleQuickQuestion(item.question)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-text-muted mb-1">
                          {item.category}
                        </p>
                        <p className="text-sm font-medium text-text-strong">
                          {item.question}
                        </p>
                      </div>
                    </div>
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          {/* Recent Queries */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Recent Queries</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentQueries.map((query, index) => (
                <div
                  key={index}
                  className="p-3 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => handleQuickQuestion(query.question)}
                >
                  <p className="text-sm font-medium text-text-strong mb-1">
                    {query.question}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-text-muted">{query.time}</p>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                      {query.status}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Help */}
          <Card>
            <CardContent className="p-4 text-center">
              <HelpCircle className="h-8 w-8 text-text-muted mx-auto mb-2" />
              <p className="text-sm text-text-muted mb-3">
                Need more help? Contact our support team.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
