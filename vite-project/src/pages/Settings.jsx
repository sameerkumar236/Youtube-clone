import { useTheme } from "../context/ThemeContext";

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="
      pt-20 px-6 min-h-screen
      bg-white dark:bg-[#0f0f0f]
      text-black dark:text-white
      transition-colors duration-300
    ">
      <h1 className="text-xl font-semibold mb-6">Settings</h1>

      <div className="flex items-center justify-between p-4 rounded-lg bg-gray-100 dark:bg-gray-800">
        <span className="text-lg">Dark Mode</span>

        <button
          onClick={toggleTheme}
          className={`
            px-4 py-2 rounded-full font-medium transition
            ${theme === "dark"
              ? "bg-blue-600 text-white"
              : "bg-gray-300 text-black dark:bg-gray-600 dark:text-white"}
          `}
        >
          {theme === "dark" ? "ON" : "OFF"}
        </button>
      </div>
    </div>
  );
};

export default Settings;
