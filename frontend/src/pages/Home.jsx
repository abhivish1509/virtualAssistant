import React, { useContext, useEffect, useRef, useState } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FiLogOut } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } =
    useContext(userDataContext);

  const navigate = useNavigate();

  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");

  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const isRecognizingRef = useRef(false);

  const synth = window.speechSynthesis;

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      console.log(error);
    }
  };

  const speak = (text) => {
    if (!text) return;

    const utterence = new SpeechSynthesisUtterance(text);
    utterence.lang = "en-US";

    isSpeakingRef.current = true;

    utterence.onend = () => {
      isSpeakingRef.current = false;
      startRecognition();
    };

    synth.cancel();
    synth.speak(utterence);
  };

  const startRecognition = () => {
    if (!isSpeakingRef.current && !isRecognizingRef.current) {
      try {
        recognitionRef.current?.start();
      } catch (error) {
        if (error.name !== "InvalidStateError") {
          console.error(error);
        }
      }
    }
  };

  const handleCommand = (data) => {
    if (!data) return;

    const { type, userInput, response } = data;

    setAiText(response);
    speak(response);

    if (type === "google-search") {
      window.open(
        `https://www.google.com/search?q=${encodeURIComponent(userInput)}`,
        "_blank"
      );
    }

    if (type === "youtube-search" || type === "youtube-play") {
      window.open(
        `https://www.youtube.com/results?search_query=${encodeURIComponent(
          userInput
        )}`,
        "_blank"
      );
    }

    if (type === "calculator-open") {
      window.open(
        `https://www.google.com/search?q=calculator`,
        "_blank"
      );
    }

    if (type === "instagram-open") {
      window.open("https://www.instagram.com", "_blank");
    }

    if (type === "facebook-open") {
      window.open("https://www.facebook.com", "_blank");
    }

    if (type === "weather-show") {
      window.open(
        `https://www.google.com/search?q=weather`,
        "_blank"
      );
    }
  };

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      isRecognizingRef.current = true;
      setListening(true);
    };

    recognition.onend = () => {
      isRecognizingRef.current = false;
      setListening(false);

      if (!isSpeakingRef.current) {
        setTimeout(() => {
          startRecognition();
        }, 1000);
      }
    };

    recognition.onerror = () => {
      isRecognizingRef.current = false;
      setListening(false);
    };

    recognition.onresult = async (e) => {
      const transcript =
        e.results[e.results.length - 1][0].transcript.trim();

      if (
        transcript
          .toLowerCase()
          .includes(userData?.assistantName?.toLowerCase())
      ) {
        setUserText(transcript);
        recognition.stop();

        const data = await getGeminiResponse(transcript);
        handleCommand(data);

        setUserText("");
      }
    };

    setTimeout(() => startRecognition(), 1000);

    return () => recognition.stop();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative text-white">

      {/* Top Buttons */}
      <div className="absolute top-6 right-6 flex gap-4">
        <button onClick={handleLogOut} className="btn-danger">
          <FiLogOut /> Logout
        </button>

        <button
          onClick={() => navigate("/customize")}
          className="btn-outline"
        >
          <IoSettingsOutline /> Customize
        </button>
      </div>

      {/* Main Assistant Glass Card */}
      <div className="relative glass-card w-[420px] p-12 text-center space-y-6">

        {/* Glow Aura */}
        <div className="absolute inset-0 rounded-3xl bg-blue-500/10 blur-3xl -z-10"></div>

        {/* Assistant Image */}
        <div className="relative mx-auto w-fit">
          <img
            src={userData?.assistantImage}
            className="w-48 h-48 rounded-full object-cover border-4 border-blue-400 shadow-[0_0_40px_rgba(59,130,246,0.6)]"
          />

          {listening && (
            <div className="absolute inset-0 rounded-full border-4 border-blue-500 animate-ping"></div>
          )}
        </div>

        <h1 className="text-2xl font-semibold tracking-tight">
          I'm {userData?.assistantName}
        </h1>

        {listening && (
          <p className="text-blue-400 animate-pulse">
            🎤 Listening...
          </p>
        )}

        <div className="min-h-[70px] transition-all duration-300">
          <p className="text-gray-300 text-sm leading-relaxed">
            {userText || aiText}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
