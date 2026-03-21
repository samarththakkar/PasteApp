import React from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { Copy, ArrowLeft, Calendar } from "lucide-react";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const paste = useSelector((state) =>
    state.paste.paste.find((p) => p._id === id)
  );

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

  const handleCopy = () => {
    navigator.clipboard.writeText(paste.content);
    toast.success("Content copied to clipboard!");
  };

  return (
    <div className="flex flex-col items-center pt-20 md:pt-32 pb-12 px-4 md:px-6 min-h-screen text-white">
      <div className="w-full max-w-4xl space-y-6 md:space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
          <div className="space-y-1.5 text-center md:text-left">
            <button 
              onClick={() => navigate("/pastes")}
              className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-400 transition-colors text-xs font-semibold mb-1"
            >
              <ArrowLeft size={14} />
              Back to pastes
            </button>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{paste.title}</h1>
            <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600 text-[10px] md:text-xs">
              <Calendar size={12} />
              <span>{new Date(paste.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
            </div>
          </div>
          <button
            onClick={handleCopy}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all active:scale-95"
          >
            <Copy size={18} />
            Copy
          </button>
        </div>

        <div className="bg-white/[0.02] rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/[0.05]">
          <textarea
            className="w-full h-[350px] md:h-[450px] bg-black/40 rounded-xl md:rounded-2xl p-4 md:p-6 text-white text-sm md:text-base font-mono outline-none border border-white/5 cursor-default"
            value={paste.content}
            readOnly
            style={{ resize: "none" }}
          />
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;

