import { useState } from "react";
import { useNavigate } from "react-router-dom";
import youtubelogo from "../assets/youtubelogo.png";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (text = query) => {
    if (!text.trim()) return;
    navigate(`/search/${text}`);
    setQuery("");
  };

  // 🎤 MIC LOGIC
  const handleMic = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    setListening(true);
    recognition.start();

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setQuery(text);
      setListening(false);
      handleSearch(text);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
  };

  return (
    <div
      className="
        fixed top-0 left-0 right-0 h-16 z-50
        flex items-center justify-between px-4
        bg-white dark:bg-[#0f0f0f]
        text-black dark:text-white
   border-gray-200 dark:border-gray-800
      "
    >
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          <i className="fa-solid fa-bars text-xl"></i>
        </button>
        <img src={youtubelogo} className="h-20" />
      </div>

      {/* SEARCH BAR */}
      <div className="flex items-center w-[45%] max-w-2xl mt-2 relative left-6">
        <input
          className="
            w-full px-4 py-2 rounded-l-full outline-none
            border-2 border-gray-400 dark:border-gray-600
            bg-white dark:bg-[#121212]
            text-black dark:text-white
            focus:border-blue-500 focus:ring-1 focus:ring-blue-500
          "
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <button
          onClick={() => handleSearch()}
          className="
            px-5 py-2 rounded-r-full border border-l-0
            border-gray-400 dark:border-gray-600
            bg-gray-100 dark:bg-[#1f1f1f]
            hover:bg-gray-300 dark:hover:bg-gray-700
          "
        >
          <i className="fa-solid fa-magnifying-glass text-lg"></i>
        </button>
      </div>

      {/* 🎤 MIC */}
      <button
        onClick={handleMic}
        className={`
          w-11 h-11 p-2 mt-2 rounded-full
          transition relative right-30
          ${
            listening
              ? "bg-blue-500 text-white animate-pulse"
              : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
          }
        `}
      >
        <span className="material-symbols-outlined text-4xl">mic</span>
      </button>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          <i className="fa-solid fa-bell text-xl"></i>
        </button>

        <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
          <i className="fa-solid fa-user text-xl"></i>
        </div>
      </div>
    </div>
  );
};

export default Navbar;