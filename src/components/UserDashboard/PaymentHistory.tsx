import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CreditCard,
  Download,
  Filter,
  Search,
  CheckCircle,
  Clock,
  XCircle,
  DollarSign,
  Calendar,
  Receipt,
} from "lucide-react";

const PaymentHistory = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const payments = [
    {
      id: "PAY-2024-001",
      date: "2024-01-15",
      description: "Monthly Electricity Bill - January 2024",
      amount: 12450,
      status: "completed",
      method: "Bank Transfer",
      reference: "TXN-789456123",
      provider: "Ikeja Electric",
    },
    {
      id: "PAY-2024-002",
      date: "2024-01-10",
      description: "Prepaid Token Purchase",
      amount: 5000,
      status: "completed",
      method: "Card Payment",
      reference: "TXN-789456124",
      provider: "Eko Electricity",
    },
    {
      id: "PAY-2024-003",
      date: "2024-01-08",
      description: "Infrastructure Development Fee",
      amount: 2500,
      status: "pending",
      method: "Bank Transfer",
      reference: "TXN-789456125",
      provider: "TEIC Platform",
    },
    {
      id: "PAY-2024-004",
      date: "2023-12-15",
      description: "Monthly Electricity Bill - December 2023",
      amount: 11200,
      status: "completed",
      method: "Card Payment",
      reference: "TXN-789456126",
      provider: "Ikeja Electric",
    },
    {
      id: "PAY-2024-005",
      date: "2023-12-10",
      description: "Emergency Power Restoration Fee",
      amount: 3500,
      status: "failed",
      method: "Bank Transfer",
      reference: "TXN-789456127",
      provider: "Eko Electricity",
    },
    {
      id: "PAY-2024-006",
      date: "2023-11-15",
      description: "Monthly Electricity Bill - November 2023",
      amount: 10800,
      status: "completed",
      method: "Card Payment",
      reference: "TXN-789456128",
      provider: "Ikeja Electric",
    },
  ];

  const totalPaid = payments
    .filter((p) => p.status === "completed")
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingAmount = payments
    .filter((p) => p.status === "pending")
    .reduce((sum, p) => sum + p.amount, 0);

  const filteredPayments = payments.filter((payment) => {
    const periodMatch =
      selectedPeriod === "all" ||
      (selectedPeriod === "2024" && payment.date.startsWith("2024")) ||
      (selectedPeriod === "2023" && payment.date.startsWith("2023"));

    const statusMatch =
      selectedStatus === "all" || payment.status === selectedStatus;

    return periodMatch && statusMatch;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "pending":
        return <Clock className="h-5 w-5 text-orange-600" />;
      case "failed":
        return <XCircle className="h-5 w-5 text-red-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-orange-100 text-orange-700";
      case "failed":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-muted mb-1">Total Paid</p>
                <p className="text-2xl font-bold text-text-strong">
                  ₦{totalPaid.toLocaleString()}
                </p>
                <p className="text-sm text-green-600 font-medium">
                  {payments.filter((p) => p.status === "completed").length}{" "}
                  transactions
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-muted mb-1">Pending</p>
                <p className="text-2xl font-bold text-text-strong">
                  ₦{pendingAmount.toLocaleString()}
                </p>
                <p className="text-sm text-orange-600 font-medium">
                  {payments.filter((p) => p.status === "pending").length}{" "}
                  transactions
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-muted mb-1">This Month</p>
                <p className="text-2xl font-bold text-text-strong">
                  ₦
                  {payments
                    .filter(
                      (p) =>
                        p.date.startsWith("2024-01") &&
                        p.status === "completed",
                    )
                    .reduce((sum, p) => sum + p.amount, 0)
                    .toLocaleString()}
                </p>
                <p className="text-sm text-blue-600 font-medium">
                  {payments.filter((p) => p.date.startsWith("2024-01")).length}{" "}
                  transactions
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-1 to-blue-2 rounded-xl flex items-center justify-center">
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="outline" className="flex items-center space-x-2">
                <Search className="h-4 w-4" />
                <span>Search</span>
              </Button>

              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Periods</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <Button className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Payment History Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Receipt className="h-5 w-5" />
            <span>Payment History</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredPayments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-lg flex items-center justify-center">
                    <CreditCard className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-text-strong">
                      {payment.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-text-muted">
                      <span>{payment.date}</span>
                      <span>•</span>
                      <span>{payment.method}</span>
                      <span>•</span>
                      <span>{payment.provider}</span>
                    </div>
                    <p className="text-xs text-text-muted mt-1">
                      Ref: {payment.reference}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-text-strong">
                    ₦{payment.amount.toLocaleString()}
                  </p>
                  <div className="flex items-center justify-end space-x-2 mt-1">
                    {getStatusIcon(payment.status)}
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        payment.status,
                      )}`}
                    >
                      {payment.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPayments.length === 0 && (
            <div className="text-center py-12">
              <Receipt className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-muted">
                No payments found for the selected filters.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentHistory;
