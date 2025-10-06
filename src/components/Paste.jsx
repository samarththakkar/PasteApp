import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Paste = () => {
  const paste = useSelector((state) => state.paste.paste);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filteredData = paste.filter((p) =>
    p.title.trim().toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const handleDelete = (id) => {
    dispatch(removeFromPaste(id));
    toast.success("Paste deleted", { id: "delete-toast" });
  };

  const handleShare = (paste) => {
    const shareUrl = `${window.location.origin}/paste/${paste._id}`;
    if (navigator.share) {
      navigator.share({
        title: paste.title,
        text: "Check this paste",
        url: shareUrl,
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied!");
    }
  };

  return (
    <div className="flex flex-col items-center px-2 py-10 min-h-screen bg-[#232324] text-white">
      <input
        className="p-3 w-full max-w-lg mb-8 rounded-2xl bg-black border-none focus:ring-2 focus:ring-indigo-500 outline-none placeholder-gray-400 text-lg"
        type="search"
        placeholder="🔍 Search your pastes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-2 w-full max-w-6xl mx-auto">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste._id}
              className="group flex flex-col justify-between bg-black border border-[#242428] rounded-2xl p-6 md:p-10 transition-all duration-200 hover:border-indigo-600"
            >
              <h2 className="text-lg font-semibold mb-3 text-indigo-400 truncate tracking-normal">
                {paste.title.trim()}
              </h2>

              <p className="text-sm text-gray-300 mb-6 line-clamp-4 leading-relaxed">
                {paste.content}
              </p>

              <div className="flex flex-col gap-4 mt-auto pt-3 border-t border-[#242428]">
                <div className="flex flex-col sm:flex-row flex-wrap justify-between w-full gap-2 md:gap-3">
                  <button
                    onClick={() => navigate(`/pastes/edit/${paste._id}`)}
                    className="flex-1 min-w-[85px] px-4 py-2 rounded-lg bg-[#232324] hover:bg-indigo-600 transition text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => navigate(`/pastes/${paste._id}`)}
                    className="flex-1 min-w-[85px] px-4 py-2 rounded-lg bg-[#232324] hover:bg-green-600 transition text-sm font-medium"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDelete(paste._id)}
                    className="flex-1 min-w-[85px] px-4 py-2 rounded-lg bg-[#232324] hover:bg-red-600 transition text-sm font-medium"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste.content);
                      toast.success("Copied!");
                    }}
                    className="flex-1 min-w-[85px] px-4 py-2 rounded-lg bg-[#232324] hover:bg-yellow-500 hover:text-black transition text-sm font-medium"
                  >
                    Copy
                  </button>
                  <button
                    onClick={() => handleShare(paste)}
                    className="flex-1 min-w-[85px] px-4 py-2 rounded-lg bg-[#232324] hover:bg-purple-600 transition text-sm font-medium"
                  >
                    Share
                  </button>
                </div>
                <div className="text-xs text-gray-500 text-center md:text-right mt-2">
                  {isNaN(new Date(paste.createdAt).getTime())
                    ? ""
                    : new Date(paste.createdAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-2 flex flex-col items-center justify-center mt-20">
            <p className="text-indigo-400 text-center text-lg md:text-xl font-semibold mb-2">No pastes found 😢</p>
            <p className="text-gray-500 text-center mt-2">Try creating a new paste or check your search term.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Paste;
