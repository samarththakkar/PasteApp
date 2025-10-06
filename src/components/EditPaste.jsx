import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateToPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";

const EditPaste = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const paste = useSelector((state) =>
    state.paste.paste.find((p) => p._id === id)
  );

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (paste) {
      setTitle(paste.title);
      setContent(paste.content);
    }
  }, [paste]);

  const handleUpdate = () => {
    if (!title.trim() || !content.trim()) {
      toast.error("Title and content cannot be empty!");
      return;
    }
    dispatch(updateToPaste({ _id: id, title, content }));
    navigate("/pastes");
  };

  if (!paste) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#232324] text-white">
        <h2 className="text-2xl font-bold text-red-400">Paste not found.</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen  flex justify-center py-6 px-2">
      <div className="w-full max-w-5xl mt-4 sm:mt-6 p-5 sm:p-8  rounded-2xl">
        <div className="flex flex-col md:flex-row gap-3 md:gap-6 w-full mb-6">
          <input
            className="p-3 rounded-2xl bg-black w-full md:w-[70%] text-white shadow-md text-base md:text-lg border-none outline-none transition focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            type="text"
            placeholder="enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={handleUpdate}
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-indigo-600 text-white text-base md:text-lg font-semibold hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            Update Paste
          </button>
        </div>
        <textarea
          className="bg-black rounded-2xl w-full min-h-[160px] sm:min-h-[240px] md:min-h-[360px] xl:min-h-[500px] max-h-[70vh] p-4 sm:p-6 text-white shadow-md text-base md:text-lg border-none outline-none transition focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 resize-vertical"
          placeholder="Enter content here"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
    </div>
  );
};

export default EditPaste;
