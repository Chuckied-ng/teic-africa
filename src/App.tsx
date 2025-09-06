import { Suspense, useState, createContext, useContext } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import UserDashboard from "./components/UserDashboard/UserDashboard";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard";
import SignIn from "./components/SignIn";
import WhoWeAre from "./components/WhoWeAre";
import WhyTeicMatters from "./components/WhyTeicMatters";
import EsgImpact from "./components/EsgImpact";
import News from "./components/News";
// @ts-ignore
import routes from "tempo-routes";

interface User {
  id: string;
  name: string;
  email: string;
  tier: "freemium" | "premium";
  joinDate: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: User | null;
  signIn: (email: string, password: string) => Promise<boolean>;
  signOut: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

function App() {
  const [user, setUser] = useState<User | null>(null);

  const signIn = async (email: string, password: string): Promise<boolean> => {
    // Simulate authentication
    if (email && password) {
      // Check if it's an admin user
      const isAdmin = email.includes("admin");

      const mockUser: User = {
        id: isAdmin ? "admin-123" : "user-123",
        name: isAdmin ? "Admin User" : "John Doe",
        email: email,
        tier: email.includes("premium") ? "premium" : "freemium",
        joinDate: "2023-01-15",
        role: isAdmin ? "admin" : "user",
      };
      setUser(mockUser);
      return true;
    }
    return false;
  };

  const signOut = () => {
    setUser(null);
  };

  const authValue: AuthContextType = {
    user,
    signIn,
    signOut,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={authValue}>
      <Suspense fallback={<p>Loading...</p>}>
        <>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/why-teic-matters" element={<WhyTeicMatters />} />
            <Route path="/esg-impact" element={<EsgImpact />} />
            <Route path="/news" element={<News />} />
          </Routes>
          {import.meta.env.VITE_TEMPO && useRoutes(routes)}
        </>
      </Suspense>
    </AuthContext.Provider>
  );
}

export default App;
