// Dashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

export default function Dashboard() {

  // FIXED — mount delay logic INSIDE component
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setMounted(true), 75);
    return () => clearTimeout(t);
  }, []);

  const navigate = useNavigate();
  const name = localStorage.getItem("userName") || "User";

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/logout",
        {},
        { headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` } }
      );
    } catch {}

    localStorage.clear();
    navigate("/login");
  };

  // FIXED — don’t render UI until mounted
  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen w-full flex items-center justify-center bg-gray-900 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-60 bg-linear-to-br from-purple-700 via-indigo-600 to-blue-500" />

      <div className="relative z-10 p-10 bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 w-full max-w-lg text-center">
        <h1 className="text-4xl font-bold mb-4">Dashboard</h1>
        <p className="text-lg mb-6 opacity-80">Welcome, {name} 👋</p>

        <button
          onClick={handleLogout}
          className="px-6 py-3 bg-red-500 hover:bg-red-600 transition rounded-lg font-semibold"
        >
          Logout
        </button>
      </div>
    </motion.div>
  );
}
