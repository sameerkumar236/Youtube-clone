import React, { useEffect, useState } from "react";
import youtube from "../api/youtube";
import VideoCard from "./VideoCard";

const Videogrid = () => {
  const [videos, setVideos] = useState([]);
  const [channelMap, setChannelMap] = useState({});
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchVideos = async () => {
    if (loading) return;
    setLoading(true);

    try {
      // 1️⃣ fetch videos
      const res = await youtube.get("/videos", {
        params: {
          part: "snippet,statistics",
          chart: "mostPopular",
          regionCode: "IN",
          maxResults: 20,
          pageToken: nextPageToken,
        },
      });

      const newVideos = res.data.items;
      setVideos(prev => [...prev, ...newVideos]);
      setNextPageToken(res.data.nextPageToken || null);

      // 2️⃣ extract channel IDs
      const channelIds = [
        ...new Set(newVideos.map(v => v.snippet.channelId)),
      ].join(",");

      // 3️⃣ fetch channel avatars
      const channelRes = await youtube.get("/channels", {
        params: {
          part: "snippet",
          id: channelIds,
        },
      });

      // 4️⃣ build channel map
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

  useEffect(() => {
    fetchVideos();
  }, []);

  // infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        fetchVideos();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [nextPageToken, loading]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-4">
      {videos.map(video => (
        <VideoCard
          key={video.id}
          video={video}
          avatar={channelMap[video.snippet.channelId]}
        />
      ))}
    </div>
  );
};

export default Videogrid;