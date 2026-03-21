import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Search, Edit3, Eye, Trash2, Copy, Share2, Calendar } from "lucide-react";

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
    toast.success("Paste deleted successfully");
  };

  const handleShare = (paste, platform = "general") => {
    const formattedText = `*${"Title: " + paste.title.trim()}*\n\n${"Content: " + paste.content}`;
    const encodedText = encodeURIComponent(formattedText);
    
    switch (platform) {
      case "whatsapp":
        window.open(`https://wa.me/?text=${encodedText}`, "_blank");
        break;
      case "twitter":
        window.open(`https://twitter.com/intent/tweet?text=${encodedText}`, "_blank");
        break;
      default:
        if (navigator.share) {
          navigator.share({
            title: paste.title,
            text: formattedText,
          }).catch(() => {
            navigator.clipboard.writeText(formattedText);
            // toast.success("Formatted content copied!");
          });
        } else {
          navigator.clipboard.writeText(formattedText);
          // toast.success("Formatted content copied!");
        }
    }
  };

  return (
    <div className="flex flex-col items-center pt-20 md:pt-32 pb-20 px-4 md:px-6 min-h-screen text-white">
      <div className="w-full max-w-5xl space-y-8 md:space-y-12">
        {/* Header & Search Section (Compact & Centered) */}
        <div className="flex flex-col items-center text-center space-y-6 md:space-y-8">
          
          <div className="relative w-full max-w-xl group px-2">
            <Search 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-400 transition-colors z-20" 
              size={18} 
            />
            <input
              className="relative w-full pl-12 md:pl-16 pr-6 py-3 md:py-4 rounded-xl md:rounded-2xl bg-white/[0.02] border border-white/10 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/40 outline-none placeholder-gray-600 text-base md:text-lg transition-all duration-300 backdrop-blur-xl"
              type="search"
              placeholder="Search your pastes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredData.length > 0 ? (
            filteredData.map((paste) => (
              <div
                key={paste._id}
                className="group flex flex-col bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 md:p-5 transition-all duration-300 hover:bg-white/[0.03] hover:border-white/10 hover:shadow-2xl relative overflow-hidden"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-1 max-w-[70%]">
                    <h2 className="text-lg md:text-xl font-bold text-white truncate group-hover:text-indigo-400 transition-colors">
                      {paste.title.trim()}
                    </h2>
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <Calendar size={10} />
                      <span className="text-[10px] font-bold uppercase tracking-wider leading-none">
                        {new Date(paste.createdAt).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleShare(paste, "whatsapp")}
                      className="p-1.5 rounded-full hover:bg-emerald-500/20 text-gray-600 hover:text-emerald-500 transition-all active:scale-90"
                      title="Share to WhatsApp"
                    >
                      <svg size={14} viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    </button>
                    <button
                      onClick={() => handleShare(paste, "twitter")}
                      className="p-1.5 rounded-full hover:bg-slate-700 text-gray-600 hover:text-white transition-all active:scale-90"
                      title="Share to X (Twitter)"
                    >
                      <svg size={14} viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </button>
                    <button
                      onClick={() => handleShare(paste)}
                      className="p-1.5 rounded-full hover:bg-indigo-500/20 text-gray-600 hover:text-indigo-400 transition-all active:scale-90"
                      title="General Share"
                    >
                      <Share2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="relative mb-4">
                  <p className="text-gray-400 text-xs line-clamp-3 leading-relaxed font-mono bg-black/40 p-3 md:p-4 rounded-xl border border-white/[0.02]">
                    {paste.content}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-white/[0.03]">
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/pastes/edit/${paste._id}`)}
                      className="p-2 rounded-lg bg-white/[0.03] hover:bg-indigo-600 text-white/50 hover:text-white border border-white/5 transition-all"
                      title="Edit"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => navigate(`/pastes/${paste._id}`)}
                      className="p-2 rounded-lg bg-white/[0.03] hover:bg-emerald-600 text-white/50 hover:text-white border border-white/5 transition-all"
                      title="View"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(paste._id)}
                      className="p-2 rounded-lg bg-white/[0.03] hover:bg-red-600 text-white/50 hover:text-white border border-white/5 transition-all"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste.content);
                      toast.success("Copied!");
                    }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] hover:bg-amber-600 text-white/50 hover:text-white border border-white/5 transition-all group/copy"
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 flex flex-col items-center justify-center space-y-6">
              <div className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/10 text-gray-700 shadow-xl">
                <Search size={48} strokeWidth={1.5} className="opacity-20" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-xl font-bold text-white">No results found</p>
                <p className="text-gray-500 max-w-sm mx-auto text-sm">Maybe it's time to create your next masterpiece?</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Paste;
