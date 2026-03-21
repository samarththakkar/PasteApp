import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateToPaste } from "../redux/pasteSlice";
import { Save, ArrowLeft, Clock } from "lucide-react";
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
      <div className="flex flex-col items-center justify-center min-h-screen text-white space-y-4">
        <h2 className="text-3xl font-bold text-red-400 tracking-tight">Paste not found</h2>
        <button 
          onClick={() => navigate("/pastes")}
          className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to all pastes
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center pt-24 md:pt-32 pb-12 px-4 md:px-6 min-h-screen text-white">
      <div className="w-full max-w-4xl space-y-6 md:space-y-8">
        <div className="text-center space-y-2 mb-4 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center justify-center gap-3">
            <Clock className="text-indigo-400" size={28} md={36} />
            Edit your Paste
          </h1>
          <p className="text-gray-400 text-sm md:text-lg">Update your title or content below</p>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              className="flex-1 px-6 py-3.5 md:py-4 rounded-xl md:rounded-2xl bg-slate-900/50 border border-white/10 text-white placeholder-gray-500 text-base md:text-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              type="text"
              placeholder="Title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button
              onClick={handleUpdate}
              className="px-8 py-3.5 md:py-4 rounded-xl md:rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-base md:text-lg font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 active:scale-95"
            >
              <Save size={20} md={22} />
              Save Changes
            </button>
          </div>

          <textarea
            className="w-full h-80 md:h-96 px-6 py-6 rounded-xl md:rounded-2xl bg-slate-900/50 border border-white/10 text-white text-base md:text-lg font-mono focus:ring-2 focus:ring-indigo-500 outline-none placeholder-gray-500 transition-all"
            placeholder="Content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ resize: "none" }}
          />
        </div>
        
        <div className="flex justify-center pt-2 md:pt-4">
          <button 
            onClick={() => navigate("/pastes")}
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Cancel and go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditPaste;

