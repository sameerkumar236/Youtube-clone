import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import youtube from "../api/youtube";
import VideoCard from "../component/VideoCard";

const Category = () => {
  const { type } = useParams(); // news | sports | podcasts

  const [videos, setVideos] = useState([]);
  const [channelMap, setChannelMap] = useState({});
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loading, setLoading] = useState(false);

  /* =========================
     FETCH CATEGORY VIDEOS
  ========================== */
  const fetchCategoryVideos = async () => {
    if (loading) return;
    setLoading(true);

    try {
      // 1️⃣ SEARCH VIDEOS
      const res = await youtube.get("/search", {
        params: {
          part: "snippet",
          q: type,
          type: "video",
          maxResults: 20,
          pageToken: nextPageToken,
        },
      });

      const newVideos = res.data.items;
      setVideos(prev => [...prev, ...newVideos]);
      setNextPageToken(res.data.nextPageToken || null);

      // 2️⃣ EXTRACT UNIQUE CHANNEL IDS
      const channelIds = [
        ...new Set(newVideos.map(v => v.snippet.channelId)),
      ].join(",");

      // 3️⃣ FETCH CHANNEL AVATARS
      const channelRes = await youtube.get("/channels", {
        params: {
          part: "snippet",
          id: channelIds,
        },
      });

      // 4️⃣ BUILD CHANNEL MAP (VERY IMPORTANT)
      const map = {};
      channelRes.data.items.forEach(ch => {
        map[ch.id] = ch.snippet.thumbnails.default.url;
      });

      setChannelMap(prev => ({ ...prev, ...map }));
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  /* =========================
     RESET ON CATEGORY CHANGE
  ========================== */
  useEffect(() => {
    setVideos([]);
    setChannelMap({});
    setNextPageToken(null);
    fetchCategoryVideos();
  }, [type]);

  /* =========================
     INFINITE SCROLL
  ========================== */
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        fetchCategoryVideos();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [nextPageToken, loading]);

  return (
    <div className="pt-20 px-4">
      <h1 className="text-xl font-semibold mb-4 capitalize">
        {type}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {videos.map((video, index) => (
          <VideoCard
            key={`${video.id.videoId}-${index}`}
            video={video}
            avatar={channelMap[video.snippet.channelId]}
          />
        ))}
      </div>

      {loading && (
        <p className="text-center text-gray-500 mt-4">
          Loading more videos...
        </p>
      )}
    </div>
  );
};

export default Category;