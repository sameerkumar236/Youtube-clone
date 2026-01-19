import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Search from "./pages/Search";
import Shorts from "./pages/Shorts";
import History from "./pages/History";
import Liked from "./pages/Liked";
import Category from "./pages/Category";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      {/* 🔴 ROOT DARK MODE WRAPPER */}
      <div className="min-h-screen bg-white dark:bg-[#0f0f0f] text-black dark:text-white transition-colors duration-300">
        
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watch/:id" element={<Watch />} />
          <Route path="/search/:query" element={<Search />} />
          <Route path="/shorts" element={<Shorts />} />
          <Route path="/history" element={<History />} />
          <Route path="/liked" element={<Liked />} />
          <Route path="/category/:type" element={<Category />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;