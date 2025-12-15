import { useEffect } from "react";
import LoginForm from "./components/LoginForm";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import { useAuth } from "./contexts/AuthContext";
import { initStorage } from "./utils/storage";

export default function App() {
  const { user } = useAuth();

  // ✅ Initialize localStorage once
  useEffect(() => {
    initStorage();
  }, []);

  if (!user) return <LoginForm />;

  return user.role === "admin"
    ? <AdminDashboard />
    : <UserDashboard />;
}
