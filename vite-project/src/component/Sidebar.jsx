import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div
      className="
        fixed top-4 left-0 h-screen w-56 pt-16
        bg-white dark:bg-[#0f0f0f]
        text-black dark:text-white
       border-gray-200 dark:border-gray-800
      "
    >
      <ul className="space-y-2 px-3">

        {/* HOME */}
        <li
          onClick={() => navigate("/")}
          className="
            flex items-center gap-4 p-3 rounded-lg cursor-pointer
            bg-gray-200 dark:bg-gray-800
            hover:bg-gray-300 dark:hover:bg-gray-700
          "
        >
          <i className="fa-solid fa-house"></i>
          <span>Home</span>
        </li>

        {/* SHORTS */}
        <li
          onClick={() => navigate("/shorts")}
          className="
            flex items-center gap-4 p-3 rounded-lg cursor-pointer
            hover:bg-gray-200 dark:hover:bg-gray-700
          "
        >
          <i className="fa-solid fa-fire"></i>
          <span>Shorts</span>
        </li>

        <hr className="border-gray-300 dark:border-gray-700" />

        {/* HISTORY */}
        <li
          onClick={() => navigate("/history")}
          className="
            flex items-center gap-4 p-3 rounded-lg cursor-pointer
            hover:bg-gray-200 dark:hover:bg-gray-700
          "
        >
          <i className="fa-solid fa-clock-rotate-left"></i>
          <span>History</span>
        </li>

        {/* LIKED */}
        <li
          onClick={() => navigate("/liked")}
          className="
            flex items-center gap-4 p-3 rounded-lg cursor-pointer
            hover:bg-gray-200 dark:hover:bg-gray-700
          "
        >
          <i className="fa-solid fa-thumbs-up"></i>
          <span>Liked videos</span>
        </li>

        {/* NEWS */}
        <li
          onClick={() => navigate("/category/news")}
          className="
            flex items-center gap-4 p-3 rounded-lg cursor-pointer
            hover:bg-gray-200 dark:hover:bg-gray-700
          "
        >
          <i className="fa-regular fa-newspaper"></i>
          <span>News</span>
        </li>

        {/* SPORTS */}
        <li
          onClick={() => navigate("/category/sports")}
          className="
            flex items-center gap-4 p-3 rounded-lg cursor-pointer
            hover:bg-gray-200 dark:hover:bg-gray-700
          "
        >
          <i className="fa-solid fa-football"></i>
          <span>Sports</span>
        </li>

        {/* PODCASTS */}
        <li
          onClick={() => navigate("/category/podcasts")}
          className="
            flex items-center gap-4 p-3 rounded-lg cursor-pointer
            hover:bg-gray-200 dark:hover:bg-gray-700
          "
        >
          <i className="fa-solid fa-microphone"></i>
          <span>Podcasts</span>
        </li>

        <hr className="border-gray-300 dark:border-gray-700" />

        {/* SETTINGS */}
        <li
          onClick={() => navigate("/settings")}
          className="
            flex items-center gap-4 p-3 rounded-lg cursor-pointer
            hover:bg-gray-200 dark:hover:bg-gray-700
          "
        >
          <i className="fa-solid fa-gear"></i>
          <span>Settings</span>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;
