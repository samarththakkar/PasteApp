import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";
import { addToPaste, updateToPaste } from "../redux/pasteSlice";
import { Copy, Plus, Clock, ExternalLink, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const allPastes = useSelector((state) => state.paste.paste);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    } else {
      setTitle("");
      setValue("");
    }
  }, [pasteId, allPastes]);

  function createPaste() {
    if (!title.trim() || !value.trim()) {
      toast.error("Title and content are required.");
      return;
    }

    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPaste(paste));
    } else {
      dispatch(addToPaste(paste));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }

  const recentPastes = allPastes.slice(-4).reverse();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex flex-col items-center min-h-screen pt-20 md:pt-32 pb-20 px-4 md:px-6 text-white">
      {/* Mobile Drawer Toggle */}
      <button 
        onClick={() => setIsDrawerOpen(true)}
        className="fixed bottom-6 left-6 z-40 md:hidden p-4 rounded-full bg-indigo-600 shadow-xl text-white active:scale-95 transition-transform"
      >
        <Clock size={20} />
      </button>

      {/* Mobile Sidebar / Drawer (Compact - Left Side) */}
      <div className={`fixed inset-0 z-[60] md:hidden transition-all duration-300 ${isDrawerOpen ? "visible" : "invisible"}`}>
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isDrawerOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setIsDrawerOpen(false)}
        />
        <div className={`absolute top-0 left-0 h-full w-[70%] max-w-[280px] bg-[#0f172a] border-r border-white/10 p-6 flex flex-col gap-6 transition-transform duration-300 transform ${isDrawerOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Clock size={18} className="text-indigo-400" />
              Recent
            </h2>
            <button onClick={() => setIsDrawerOpen(false)} className="p-2 text-gray-500 hover:text-white">
              <Plus size={20} className="rotate-45" />
            </button>
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar">
            {recentPastes.map((p) => (
              <div 
                key={p._id}
                onClick={() => {
                  navigate(`/pastes/${p._id}`);
                  setIsDrawerOpen(false);
                }}
                className="p-4 rounded-xl bg-white/5 border border-white/5 active:bg-white/10"
              >
                <h3 className="font-bold text-xs truncate mb-1">{p.title}</h3>
                <p className="text-[10px] text-gray-500 line-clamp-2">{p.content}</p>
              </div>
            ))}
            <button 
              onClick={() => {
                navigate("/pastes");
                setIsDrawerOpen(false);
              }}
              className="mt-2 w-full py-2.5 rounded-lg bg-white/5 text-[10px] font-bold text-indigo-400 border border-indigo-400/10"
            >
              View All
            </button>
          </div>
        </div>
      </div>

      <div className="w-full max-w-4xl space-y-10 md:space-y-16">
        {/* Input Form Section (Compact) */}
        <div className="glass-card rounded-3xl p-6 md:p-8 space-y-4 md:space-y-6 relative overflow-hidden group flex flex-col">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              className="flex-1 px-5 py-3 md:py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-600 text-base md:text-lg font-semibold focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
              type="text"
              placeholder="Title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            {/* Desktop Button (Hidden on Mobile) */}
            <button
              onClick={createPaste}
              className="hidden md:flex px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-base font-bold transition-all items-center justify-center gap-2 active:scale-95"
            >
              {pasteId ? <Clock size={18} /> : <Plus size={18} />}
              {pasteId ? "Update" : "Create"}
            </button>
          </div>

          <textarea
            className="w-full h-64 md:h-80 px-6 py-5 rounded-2xl bg-black/40 border border-white/10 text-white text-sm md:text-base font-mono focus:ring-2 focus:ring-indigo-500/20 outline-none placeholder-gray-600 transition-all font-medium"
            value={value}
            placeholder="Start typing your thoughts..."
            onChange={(e) => setValue(e.target.value)}
            style={{ resize: "none" }}
          />

          {/* Mobile Button (Smaller, Right-aligned, Below Textarea) */}
          <button
            onClick={createPaste}
            className="md:hidden self-end px-6 py-2.5 rounded-full bg-indigo-600 text-white text-xs font-bold transition-all flex items-center gap-2 active:scale-95 shadow-lg shadow-indigo-600/20"
          >
            {pasteId ? <Clock size={16} /> : <Plus size={16} />}
            {pasteId ? "Update" : "Create"}
          </button>
        </div>

        {/* Recent Pastes Section (Desktop - Compact) */}
        {!pasteId && recentPastes.length > 0 && (
          <div className="hidden md:block space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/5 flex items-center justify-center text-indigo-400 border border-white/5">
                  <Clock size={20} />
                </div>
                <h2 className="text-xl font-bold text-white tracking-tight">Recent Pastes</h2>
              </div>
              <button 
                onClick={() => navigate("/pastes")}
                className="text-gray-500 hover:text-white transition-colors text-xs font-bold"
              >
                View all
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentPastes.map((p) => (
                <div 
                  key={p._id} 
                  className="group flex flex-col justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:border-indigo-500/20 hover:bg-white/[0.04] transition-all duration-300 cursor-pointer overflow-hidden transform hover:-translate-y-1"
                  onClick={() => navigate(`/pastes/${p._id}`)}
                >
                  <div className="space-y-3">
                    <h3 className="font-bold text-white truncate text-base group-hover:text-indigo-400 transition-colors">{p.title}</h3>
                    <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed font-medium">
                      {p.content}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[9px] text-gray-600 font-bold uppercase tracking-widest leading-none">
                      {new Date(p.createdAt).toLocaleDateString(undefined, { day: '2-digit', month: 'short' })}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-indigo-500/20 group-hover:bg-indigo-500"></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;


