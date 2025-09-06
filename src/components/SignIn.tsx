import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "../App";
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Check for admin credentials
      const adminCredentials = [
        { email: "admin@teic.com", password: "adminpassword" },
        { email: "superadmin@teic.com", password: "adminpassword" },
      ];

      // Check for user credentials
      const userCredentials = [
        { email: "test@teic.com", password: "testpassword" },
        { email: "premium@teic.com", password: "testpassword" },
        { email: "user@demo.com", password: "password" },
        { email: "premium@demo.com", password: "password" },
      ];

      const isAdminCredential = adminCredentials.some(
        (cred) => cred.email === email && cred.password === password,
      );

      const isUserCredential = userCredentials.some(
        (cred) => cred.email === email && cred.password === password,
      );

      if (isAdminCredential || isUserCredential) {
        const success = await signIn(email, password);
        if (success) {
          // Redirect based on user type
          if (isAdminCredential) {
            navigate("/admin");
          } else {
            navigate("/dashboard");
          }
        } else {
          setError("Authentication failed. Please try again.");
        }
      } else {
        setError(
          "Invalid email or password. Please use the test credentials provided below.",
        );
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-purple-50 to-blue-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Back to Home */}
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6 flex items-center space-x-2 text-text-muted hover:text-text-strong"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Button>

        <Card className="glass-card">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary-grad-start to-primary-grad-end rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">T</span>
            </div>
            <CardTitle className="text-2xl font-bold text-text-strong">
              Welcome Back
            </CardTitle>
            <p className="text-text-muted">
              Sign in to access your TEIC dashboard
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-text-strong mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-strong mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="ml-2 text-sm text-text-muted">
                    Remember me
                  </span>
                </label>
                <a
                  href="#"
                  className="text-sm text-primary hover:text-primary/80"
                >
                  Forgot password?
                </a>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full gradient-button h-12 text-base"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-text-muted">
                Don't have an account?{" "}
                <a
                  href="#"
                  className="text-primary hover:text-primary/80 font-medium"
                >
                  Sign up for free
                </a>
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="mt-6 space-y-3">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm font-medium text-blue-800 mb-2">
                  User Test Credentials:
                </p>
                <div className="text-xs text-blue-700 space-y-1">
                  <p>Freemium User: test@teic.com / testpassword</p>
                  <p>Premium User: premium@teic.com / testpassword</p>
                </div>
                <p className="text-xs text-blue-600 mt-2">
                  Use these credentials to access the user dashboard
                </p>
              </div>

              <div className="p-4 bg-red-50 rounded-lg">
                <p className="text-sm font-medium text-red-800 mb-2">
                  Admin Test Credentials:
                </p>
                <div className="text-xs text-red-700 space-y-1">
                  <p>Admin: admin@teic.com / adminpassword</p>
                  <p>Super Admin: superadmin@teic.com / adminpassword</p>
                </div>
                <p className="text-xs text-red-600 mt-2">
                  Use these credentials to access the admin dashboard
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignIn;
