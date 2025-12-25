import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UI_CONFIG } from "../../config/uiConfig";
import { useAuth } from "../../contexts/AuthContext";
import Footer from "../../components/Footer/Footer";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [remember, setRemember] = useState(false);
  const nav = useNavigate();

  const backdrop = UI_CONFIG.signin.backdrop;
  const { signin } = useAuth();

  const validateEmail = (value) => /^\S+@\S+\.\S+$/.test(value);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!email.trim()) {
      setError("Please enter your email");
      setLoading(false);
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }
    if (!pw) {
      setError("Please enter your password");
      setLoading(false);
      return;
    }

    try {
      const res = await signin(email, pw);
      if (res?.error) setError(res.error);
      else nav("/");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-cover bg-center relative"
      style={{
        backgroundImage: `
          linear-gradient(180deg, rgba(0,0,0,0.65), rgba(0,0,0,0.8)),
          url(${backdrop})
        `,
      }}
    >
      {/* HEADER */}
      <header className="absolute top-2 left-2 right-2 p-6 flex items-center justify-between z-20">
        <h1 className="text-3xl font-bold text-red-600">MyFlix</h1>
      </header>

      {/* CENTER FORM */}
      <div className="flex-1 flex items-center justify-center md:py-30">
        <form
          onSubmit={submit}
          className="relative z-30 w-full max-w-md bg-black/60 p-8 rounded-md text-white shadow-lg"
        >
          <h2 className="text-3xl font-semibold mb-6">Sign In</h2>

          {error && (
            <div className="mb-3 text-sm text-red-400">{error}</div>
          )}

          <label className="block mb-2 text-sm text-gray-300">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter your email"
            required
            className="w-full p-3 mb-4 bg-gray-800 border border-gray-700 rounded focus:ring-2 focus:ring-red-600"
          />

          <label className="block mb-2 text-sm text-gray-300">Password</label>
          <input
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            type="password"
            placeholder="Enter your password"
            required
            className="w-full p-3 mb-4 bg-gray-800 border border-gray-700 rounded focus:ring-2 focus:ring-red-600"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 py-3 rounded font-semibold"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <div className="mt-4 text-center">
            <button type="button" className="text-sm underline">
              Forgot Password?
            </button>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 accent-red-600 cursor-pointer"
            />
            <label className="text-sm text-gray-300 cursor-pointer">
              Remember me
            </label>
          </div>

          <Link
            to="/signup"
            className="hidden md:block text-white px-4 py-2 rounded mt-4"
          >
            New to MyFlix?{" "}
            <span className="font-bold hover:underline cursor-pointer">
              Sign up
            </span>.
          </Link>

          <div className="hidden md:block text-gray-400 text-xs mt-2 max-w-xs">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <span className="text-blue-500 hover:underline cursor-pointer">
              Learn more.
            </span>
          </div>
        </form>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
