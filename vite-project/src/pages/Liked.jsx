import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Liked = () => {
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("likedVideos")) || [];
    setVideos(data);
  }, []);

  if (videos.length === 0) {
    return (
      <div className="pt-20 text-center text-gray-500">
        No liked videos yet
      </div>
    );
  }

  return (
    
    <div className="pt-20 px-6">
      <h1 className="text-xl font-semibold mb-6">
        Liked Videos
      </h1>

      <div className="space-y-4">
        {videos.map(video => (
          <div
            key={video.videoId}
            onClick={() =>
              navigate(`/watch/${video.videoId}`)
            }
            className="flex gap-4 p-3 rounded-lg cursor-pointer hover:bg-gray-100"
          >
            {/* Thumbnail */}
            <img
              src={video.thumbnail}
              className="w-40 h-24 rounded-lg object-cover"
            />

            {/* Info */}
            <div>
              <p className="font-medium line-clamp-2">
                {video.title}
              </p>
              <p className="text-sm text-gray-500">
                {video.channel}
              </p>
              <p className="text-xs text-gray-400">
                Liked on {video.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Liked;