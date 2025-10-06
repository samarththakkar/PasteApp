import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const paste = useSelector((state) =>
    state.paste.paste.find((p) => p._id === id)
  );

  if (!paste) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#232324] text-white">
        <h2 className="text-2xl font-bold">Paste not found.</h2>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(paste.content);
    toast.success("Content copied");
  };

  return (
    <div className="min-h-screen flex justify-center py-2 px-2">
      <div className="w-full max-w-7xl mt-4 sm:mt-6 p-4 sm:p-8  rounded-2xl ">
        <div className="flex flex-col md:flex-row gap-3 md:gap-5 w-full mb-6">
          <input
            className="p-3 rounded-2xl bg-black w-full md:w-[70%] text-white shadow-md text-lg md:text-xl border-none outline-none transition focus:ring-2 focus:ring-indigo-500"
            type="text"
            placeholder="enter title here"
            value={paste.title}
            disabled
          />
          <button
            onClick={handleCopy}
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-indigo-600 text-white text-base md:text-lg font-semibold hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            Copy
          </button>
        </div>
        <textarea
          className="bg-black rounded-2xl w-full min-h-[160px] sm:min-h-[240px] md:min-h-[340px] xl:min-h-[500px] max-h-[70vh] p-4 sm:p-6 text-white shadow-md text-base md:text-lg border-none outline-none transition focus:ring-2 focus:ring-indigo-500"
          value={paste.content}
          disabled
          placeholder="Enter content here"
          style={{ resize: "vertical" }}
        />
      </div>
    </div>
  );
};

export default ViewPaste;
