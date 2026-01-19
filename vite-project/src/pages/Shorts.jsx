import { useEffect, useState, useRef } from "react";
import youtube from "../api/youtube";

const Shorts = () => {
  const [shorts, setShorts] = useState([]);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef(null);

  const fetchShorts = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const res = await youtube.get("/search", {
        params: {
          part: "snippet",
          q: "shorts",
          type: "video",
          maxResults: 10,
          pageToken: nextPageToken,
          regionCode: "IN",
        },
      });

      setShorts(prev => [...prev, ...res.data.items]);
      setNextPageToken(res.data.nextPageToken);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchShorts();
  }, []);

  // 🔥 disable body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  // 🔥 container scroll listener
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onScroll = () => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 200) {
        fetchShorts();
      }
    };

    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, [nextPageToken, loading]);

  return (
    <div
      ref={containerRef}
      className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-white"
    >
      {shorts.map((item, index) => (
       <div
  key={item.id.videoId + index}
  className="h-screen flex justify-center items-center snap-start"
>
  {/* 👇 WRAPPER */}
  <div className="h-full w-full max-w-[420px] rounded-4xl overflow-hidden shadow-lg">
    <iframe
      className="h-full w-full"
      src={`https://www.youtube.com/embed/${item.id.videoId}?autoplay=1&mute=1&controls=0`}
      allow="autoplay; fullscreen"
    />
  </div>
</div>

      ))}
    </div>
  );
};

export default Shorts;