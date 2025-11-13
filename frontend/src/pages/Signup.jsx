// Signup.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", form);
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      localStorage.setItem("userName", form.name);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen w-full flex items-center justify-center bg-gray-900 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-60 bg-linear-to-br from-purple-700 via-indigo-600 to-blue-500" />

      <div className="relative z-10 p-10 w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20">
        <h1 className="text-3xl font-bold text-center mb-6">Create Account</h1>

        {error && (
          <p className="mb-4 text-red-300 text-center font-medium">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full px-4 py-3 rounded-lg bg-white/20 focus:bg-white/30 outline-none"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-lg bg-white/20 focus:bg-white/30 outline-none"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg bg-white/20 focus:bg-white/30 outline-none"
            onChange={handleChange}
            required
          />

          <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 transition rounded-lg font-semibold">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-white/80">
          Already have an account?{" "}
          <Link className="text-indigo-300 hover:underline" to="/login">
            Login
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
