import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const History = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(data);
  }, []);

  // 🔥 Clear history
  const clearHistory = () => {
    localStorage.removeItem("history");
    setHistory([]);
  };

  if (history.length === 0) {
    return (
      <div className="pt-20 text-center text-gray-500">
        No watch history yet
      </div>
    );
  }

  return (
    <div className="pt-20 px-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Watch History</h1>

        {/* CLEAR BUTTON */}
        <button
          onClick={clearHistory}
          className="text-sm text-white bg-red-600 border-2  p-2 rounded-xl  hover:bg-red-500 cursor-pointer"
        >
          Clear history
        </button>
      </div>

      <div className="space-y-4">
        {history.map(video => (
          <div
            key={video.videoId}
            onClick={() => navigate(`/watch/${video.videoId}`)}
            className="flex gap-4 cursor-pointer hover:bg-gray-900  p-3 rounded-lg"
          >
            {/* THUMBNAIL */}
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-40 h-24 rounded object-cover"
            />

            <div>
              <p className="font-medium line-clamp-2">
                {video.title}
              </p>
              <p className="text-sm text-gray-500">
                {video.channel}
              </p>
              <p className="text-xs text-gray-400">
                Watched on {video.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;