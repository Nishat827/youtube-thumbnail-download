import React, { useState } from "react";
import "remixicon/fonts/remixicon.css";
import "animate.css";
import getYouTubeID from "get-youtube-id";
import { toast, ToastContainer } from "react-toastify";

const App = () => {
  const urlModel = [
    {
      width: 120,
      height: 90,
      url: "https://img.youtube.com/vi",
      fileName: "default.jpg",
    },
    {
      width: 320,
      height: 180,
      url: "https://img.youtube.com/vi",
      fileName: "mqdefault.jpg",
    },
    {
      width: 480,
      height: 360,
      url: "https://img.youtube.com/vi",
      fileName: "hqdefault.jpg",
    },
    {
      width: 640,
      height: 480,
      url: "https://img.youtube.com/vi",
      fileName: "sddefault.jpg",
    },
    {
      width: 1280,
      height: 720,
      url: "https://img.youtube.com/vi",
      fileName: "maxresdefault.jpg",
    },
  ];
  const [url, setUrl] = useState();
  const [thumbnails, setThumbnails] = useState([]);

  const fetchThumbnail = (e) => {
    e.preventDefault();
    const videoId = getYouTubeID(url);

    if (videoId) {
      const model = urlModel.map((item) => {
        return {
          ...item,
          url: `${item.url}/${videoId}/${item.fileName}`,
        };
      });
      setThumbnails(model);
    } else {
      toast.error("Please enter a valid YouTube URL");
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold ">YouTube Thumbnail Downloader</h1>
        <form action="" className="space-x-4 mt-8" onSubmit={fetchThumbnail}>
          <input
            type="url"
            className="bg-white p-3 rounded-lg w-[450px]"
            required
            placeholder="Enter Youtube Video URL"
            onChange={(e) => setUrl(e.target.value)}
          />
          <button className="p-3 text-white font-medium bg-indigo-600 rounded-lg ">
            <i className="mr-1 ri-search-line"></i>
            Search
          </button>
        </form>
      </div>

      <div className="grid grid-cols-3 gap-12 mt-12 w-10/12 mx-auto">
        {thumbnails.map((item, index) => (
          <div className="bg-white rounded-lg" key={index}>
            <img
              src={item.url}
              alt="Thumbnail"
              className="w-full aspect-video object-cover rounded-t-xl"
            />
            <div className="p-3 bg-white rounded-b-xl">
              <h1 className="text-xl font-medium text-gray-500">
                {item.width}x{item.height}
              </h1>
              <a href={item.url} target="_blank">
              <button className="mt-2 py-2 px-4 text-white font-medium bg-green-500 rounded-lg ">
                <i className="mr-1 ri-download-line"></i>
                Download
              </button>
              </a>
            </div>
          </div>
        ))}
      </div>
      <ToastContainer />
    </div>
  );
};

export default App;
