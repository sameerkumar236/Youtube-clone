import axios from "axios";

const youtube = axios.create({
  baseURL: "https://www.googleapis.com/youtube/v3",
  params: {
    key: "AIzaSyC60hRL1cZjuPtzcMXQM9AGAbL3J-N0-Zk", // 🔴 yahan apni NEW key daalna
  },
});

export default youtube;