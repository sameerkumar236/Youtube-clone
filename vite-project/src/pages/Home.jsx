import Sidebar from "../component/Sidebar";
import VideoGrid from "../component/Videogrid";

const Home = () => {
  return (
    <div className="flex pt-16">
      <Sidebar />

      <div className="ml-56 w-full">
        <VideoGrid />
      </div>
    </div>
  );
};

export default Home;