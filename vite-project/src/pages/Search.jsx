import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import youtube from "../api/youtube";
import VideoCard from "../component/VideoCard";
import Sidebar from "../component/Sidebar";

const Search = () => {
  const { query } = useParams();

  const [videos, setVideos] = useState([]);
  const [channelMap, setChannelMap] = useState({});   // ✅ NEW
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSearchResults = async () => {
    if (loading) return;
    setLoading(true);

    try {
      // 1️⃣ SEARCH VIDEOS
      const res = await youtube.get("/search", {
        params: {
          part: "snippet",
          q: query,
          maxResults: 20,
          type: "video",
          pageToken: nextPageToken,
        },
      });

      const newVideos = res.data.items;
      setVideos(prev => [...prev, ...newVideos]);
      setNextPageToken(res.data.nextPageToken || null);

      // 2️⃣ CHANNEL IDS NIKALO
      const channelIds = [
        ...new Set(newVideos.map(v => v.snippet.channelId)),
      ].join(",");

      // 3️⃣ CHANNELS API (AVATAR)
      const channelRes = await youtube.get("/channels", {
        params: {
          part: "snippet",
          id: channelIds,
        },
      });

      // 4️⃣ CHANNEL MAP BANAO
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

  // 🔹 new search → reset
  useEffect(() => {
    setVideos([]);
    setChannelMap({});        // ✅ reset avatars
    setNextPageToken(null);
    fetchSearchResults();
  }, [query]);

  // 🔹 infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        fetchSearchResults();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [nextPageToken, loading]);

  return (
    <div className="flex pt-16">
      <Sidebar />

      <div className="ml-56 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-4">
        {videos.map((video, index) => (
          <VideoCard
            key={`${video.id.videoId}-${index}`}
            video={video}
            avatar={channelMap[video.snippet.channelId]}   // ✅ FIX
          />
        ))}
      </div>
    </div>
  );
};

export default Search;