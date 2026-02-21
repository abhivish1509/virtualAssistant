import React, { useContext, useState } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { MdKeyboardBackspace } from "react-icons/md";
import axios from "axios";

function Customize2() {
  const {
    userData,
    setUserData,
    backendImage,
    selectedImage,
    serverUrl,
  } = useContext(userDataContext);

  const navigate = useNavigate();
  const [assistantName, setAssistantName] = useState(
    userData?.assistantName || ""
  );
  const [loading, setLoading] = useState(false);

  const handleUpdateAssistant = async () => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("assistantName", assistantName);

      if (backendImage) {
        formData.append("assistantImage", backendImage);
      } else {
        formData.append("imageUrl", selectedImage);
      }

      const result = await axios.post(
        `${serverUrl}/api/user/update`,
        formData,
        { withCredentials: true }
      );

      setUserData(result.data);
      navigate("/");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden text-white">

      {/* Premium Background Glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full"></div>

      {/* Back Button */}
      <MdKeyboardBackspace
        onClick={() => navigate("/customize")}
        className="absolute top-10 left-10 text-white/50 text-3xl cursor-pointer hover:text-white transition-all"
      />

      {/* Glass Card */}
      <div className="glass-card w-full max-w-lg p-12 text-center space-y-8 z-10 relative">

        {/* Gradient Heading */}
        <h1 className="text-4xl font-extrabold tracking-tight">
          Name Your{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Assistant
          </span>
        </h1>

        {/* Avatar Preview */}
        {selectedImage && (
          <div className="relative w-fit mx-auto">
            <img
              src={
                backendImage
                  ? URL.createObjectURL(backendImage)
                  : selectedImage
              }
              alt="assistant"
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-400 shadow-[0_0_40px_rgba(59,130,246,0.6)]"
            />
            <div className="absolute inset-0 rounded-full border-4 border-blue-500 animate-pulse opacity-40"></div>
          </div>
        )}

        {/* Input (70% width centered) */}
        <input
          type="text"
          placeholder="Eg. Jarvis"
          value={assistantName}
          onChange={(e) => setAssistantName(e.target.value)}
          className="input-glass w-[70%] mx-auto text-center text-lg tracking-wide"
        />

        {/* Button (Same width as input) */}
        {assistantName && (
          <div className="flex justify-center">
            <button
              onClick={handleUpdateAssistant}
              disabled={loading}
              className={`group h-14 w-[70%] rounded-full 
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
                  Launch Assistant
                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Customize2;
