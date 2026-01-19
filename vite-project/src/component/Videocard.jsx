import { useNavigate } from "react-router-dom";

const VideoCard = ({ video, avatar }) => {
  const navigate = useNavigate();
  const videoId = video.id?.videoId || video.id;

  return (
    <div
      onClick={() => navigate(`/watch/${videoId}`)}
      className="cursor-pointer"
    >
      <img
        src={video.snippet.thumbnails.medium.url}
        alt={video.snippet.title}
        className="w-full rounded-xl aspect-video object-cover"
      />

      <div className="flex gap-3 mt-3">
        <img
          src={avatar || "https://i.pravatar.cc/40"}
          alt="channel"
          className="w-9 h-9 rounded-full object-cover"
        />

        <div>
          <h3 className="text-sm font-semibold line-clamp-2">
            {video.snippet.title}
          </h3>

          <p className="text-xs text-gray-500 mt-1">
            {video.snippet.channelTitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
