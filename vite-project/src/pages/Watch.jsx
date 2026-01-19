import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import youtube from "../api/youtube";

const Watch = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentVideo, setCurrentVideo] = useState(null);
  const [channelAvatar, setChannelAvatar] = useState("");
  const [suggested, setSuggested] = useState([]);
  const [channelMap, setChannelMap] = useState({});
  const [nextPageToken, setNextPageToken] = useState(null);
  const [loading, setLoading] = useState(false);

  // 👍 like / dislike
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  /* =========================
     1️⃣ CURRENT VIDEO + CHANNEL
  ========================== */
  useEffect(() => {
    const fetchCurrentVideo = async () => {
      try {
        const res = await youtube.get("/videos", {
          params: {
            part: "snippet,statistics",
            id,
          },
        });

        const video = res.data.items[0];
        if (!video) return;

        setCurrentVideo(video);

        // 🔹 channel avatar
        const chRes = await youtube.get("/channels", {
          params: {
            part: "snippet",
            id: video.snippet.channelId,
          },
        });

        setChannelAvatar(
          chRes.data.items[0]?.snippet?.thumbnails?.default?.url
        );

        // 🔹 restore like state
        const saved = JSON.parse(localStorage.getItem(`likes-${id}`));

        if (saved) {
          setLiked(saved.liked);
          setDisliked(saved.disliked);
          setLikesCount(saved.likesCount);
        } else {
          setLikesCount(Number(video.statistics.viewCount) % 1000);
        }

        // 🔹 save history
        const history = JSON.parse(localStorage.getItem("history")) || [];
        const filtered = history.filter(v => v.videoId !== id);

        localStorage.setItem(
          "history",
          JSON.stringify([
            {
              videoId: id,
              title: video.snippet.title,
              channel: video.snippet.channelTitle,
              channelId: video.snippet.channelId,
              thumbnail: video.snippet.thumbnails.medium.url,
              time: new Date().toLocaleString(),
            },
            ...filtered,
          ])
        );
      } catch (err) {
        console.error(err);
      }
    };

    fetchCurrentVideo();
  }, [id]);

  /* =========================
     2️⃣ LIKE / DISLIKE + LIKED PAGE SYNC
  ========================== */
  const handleLike = () => {
    const newLiked = !liked;

    setLiked(newLiked);
    setDisliked(false);
    setLikesCount(p => (newLiked ? p + 1 : p - 1));

    // 🔹 save per-video like state
    localStorage.setItem(
      `likes-${id}`,
      JSON.stringify({
        liked: newLiked,
        disliked: false,
        likesCount: newLiked ? likesCount + 1 : likesCount - 1,
      })
    );

    // 🔹 update liked videos list
    let likedVideos =
      JSON.parse(localStorage.getItem("likedVideos")) || [];

    if (newLiked) {
      likedVideos = likedVideos.filter(v => v.videoId !== id);
      likedVideos.unshift({
        videoId: id,
        title: currentVideo.snippet.title,
        channel: currentVideo.snippet.channelTitle,
        thumbnail: currentVideo.snippet.thumbnails.medium.url,
        time: new Date().toLocaleString(),
      });
    } else {
      likedVideos = likedVideos.filter(v => v.videoId !== id);
    }

    localStorage.setItem(
      "likedVideos",
      JSON.stringify(likedVideos)
    );
  };

  const handleDislike = () => {
    setDisliked(!disliked);
    setLiked(false);

    localStorage.setItem(
      `likes-${id}`,
      JSON.stringify({
        liked: false,
        disliked: !disliked,
        likesCount,
      })
    );

    // remove from liked list
    let likedVideos =
      JSON.parse(localStorage.getItem("likedVideos")) || [];
    likedVideos = likedVideos.filter(v => v.videoId !== id);

    localStorage.setItem(
      "likedVideos",
      JSON.stringify(likedVideos)
    );
  };

  /* =========================
     3️⃣ SUGGESTED VIDEOS
  ========================== */
  const fetchSuggested = async () => {
    if (!currentVideo || loading) return;
    setLoading(true);

    try {
      const searchRes = await youtube.get("/search", {
        params: {
          part: "snippet",
          q: currentVideo.snippet.title
            .split(" ")
            .slice(0, 4)
            .join(" "),
          type: "video",
          maxResults: 10,
          pageToken: nextPageToken,
        },
      });

      setNextPageToken(searchRes.data.nextPageToken || null);

      const ids = searchRes.data.items.map(v => v.id.videoId).join(",");
      const channelIds = [
        ...new Set(searchRes.data.items.map(v => v.snippet.channelId)),
      ].join(",");

      const videosRes = await youtube.get("/videos", {
        params: {
          part: "snippet,statistics",
          id: ids,
        },
      });

      const channelRes = await youtube.get("/channels", {
        params: {
          part: "snippet",
          id: channelIds,
        },
      });

      const map = {};
      channelRes.data.items.forEach(c => {
        map[c.id] = c.snippet.thumbnails.default.url;
      });

      setChannelMap(prev => ({ ...prev, ...map }));
      setSuggested(prev => [...prev, ...videosRes.data.items]);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    setSuggested([]);
    setNextPageToken(null);
    if (currentVideo) fetchSuggested();
  }, [currentVideo]);

  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
      ) {
        fetchSuggested();
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [nextPageToken, loading, currentVideo]);

  if (!currentVideo) return null;

  return (
    <div className="pt-20 px-6">
      <div className="flex gap-6 items-start">

        {/* LEFT */}
        <div className="flex-[7]">
          <iframe
            className="w-full aspect-video rounded-xl"
            src={`https://www.youtube.com/embed/${id}`}
            title="YouTube player"
            allowFullScreen
          />

          <h1 className="mt-4 text-lg font-semibold">
            {currentVideo.snippet.title}
          </h1>

          {/* CHANNEL + LIKE SIDE BY SIDE */}
          <div className="flex justify-between items-center mt-4">

            <div className="flex items-center gap-3">
              <img
                src={channelAvatar}
                className="w-10 h-10 rounded-full"
                alt="channel"
              />
              <div>
                <p className="font-medium">
                  {currentVideo.snippet.channelTitle}
                </p>
                <p className="text-sm text-gray-500">
                  {Number(
                    currentVideo.statistics.viewCount
                  ).toLocaleString()} views
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleLike}
                className={`px-4 py-2 rounded-full flex items-center gap-2
                ${liked ? "bg-black text-white" : "bg-gray-200 hover:bg-gray-300"}
                shadow-md shadow-black/30`}
              >
                <i className="fa-solid fa-thumbs-up"></i>
                {likesCount.toLocaleString()}
              </button>

              <button
                onClick={handleDislike}
                className={`px-4 py-2 rounded-full
                ${disliked ? "bg-black text-white" : "bg-gray-200 hover:bg-gray-300"}
                shadow-md shadow-black/30`}
              >
                <i className="fa-solid fa-thumbs-down"></i>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex-[3] space-y-4 sticky top-20">
          {suggested.map(video => (
            <div
              key={video.id}
              onClick={() => navigate(`/watch/${video.id}`)}
              className="flex gap-3 cursor-pointer"
            >
              <img
                src={video.snippet.thumbnails.medium.url}
                className="w-40 h-24 rounded-lg object-cover"
              />

              <div>
                <p className="text-sm font-semibold line-clamp-2">
                  {video.snippet.title}
                </p>

                <div className="flex items-center gap-2 mt-1">
                  {channelMap[video.snippet.channelId] && (
                    <img
                      src={channelMap[video.snippet.channelId]}
                      className="w-6 h-6 rounded-full"
                    />
                  )}
                  <p className="text-xs text-gray-500">
                    {video.snippet.channelTitle}
                  </p>
                </div>

                <p className="text-xs text-gray-400">
                  {Number(video.statistics.viewCount).toLocaleString()} views
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <p className="text-center text-sm text-gray-500">
              Loading more videos…
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

export default Watch;