import React, { useContext, useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";
import axios from "axios";

function SignUp() {
  const { serverUrl, setUserData } = useContext(userDataContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { name, email, password },
        { withCredentials: true }
      );

      setUserData(result.data);
      navigate("/customize");
    } catch (error) {
      setErr(error.response?.data?.message || "Signup failed");
      setUserData(null);
    }

    setLoading(false);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden text-white">

      {/* Background Glow Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full"></div>

      {/* Glass Card */}
      <form
        onSubmit={handleSignUp}
        className="glass-card w-full max-w-md p-12 space-y-8 relative z-10"
      >
        <h1 className="text-4xl font-extrabold text-center tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Create Account
        </h1>

        {/* Name */}
        <input
          type="text"
          placeholder="Full Name"
          className="input-glass w-full text-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email Address"
          className="input-glass w-full text-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="input-glass w-full text-lg pr-12"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {showPassword ? (
            <IoEyeOff
              onClick={() => setShowPassword(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 cursor-pointer hover:text-white transition-all"
              size={22}
            />
          ) : (
            <IoEye
              onClick={() => setShowPassword(true)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 cursor-pointer hover:text-white transition-all"
              size={22}
            />
          )}
        </div>

        {/* Error */}
        {err && (
          <p className="text-red-400 text-sm text-center">
            {err}
          </p>
        )}

        {/* PREMIUM CONTINUE BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className={`group relative w-full h-14 rounded-full 
          bg-gradient-to-r from-blue-500 to-purple-600 
          text-white font-semibold text-lg 
          flex items-center justify-center gap-2
          shadow-[0_0_40px_rgba(99,102,241,0.5)]
          hover:shadow-[0_0_60px_rgba(168,85,247,0.7)]
          transition-all duration-300
          hover:scale-[1.03] active:scale-[0.98]
          ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
        >
          {loading ? (
            "Creating..."
          ) : (
            <>
              Continue
              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </>
          )}
        </button>

        {/* Navigate */}
        <p
          onClick={() => navigate("/signin")}
          className="text-center text-gray-400 cursor-pointer hover:text-blue-400 transition-all"
        >
          Already have an account?{" "}
          <span className="text-blue-400 font-medium">
            Sign In
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignUp;
