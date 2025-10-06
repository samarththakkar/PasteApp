import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPaste, updateToPaste } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();

  function createPaste() {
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
    setTitle('');
    setValue('');
    setSearchParams({});
  }

  return (
    <div className="flex flex-col items-center min-h-screen mt-2">
      <div className="w-full max-w-3xl">
        <div className="flex flex-row gap-6 mb-10">
          <input
            className="p-3 rounded-2xl bg-black w-[62%] text-white placeholder-gray-400 text-lg border-none outline-none mt-2"
            type="text"
            placeholder="Enter title here"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={createPaste}
            className="p-3 rounded-2xl bg-black text-white mt-2 text-lg font-medium hover:bg-indigo-600 transition w-[38%]"
          >
            {pasteId ? "Update Paste" : "Create My Paste"}
          </button>
        </div>
        <div>
          <textarea
            className="bg-black rounded-2xl min-w-full w-full min-h-[350px] p-4 text-white text-lg border-none outline-none placeholder-gray-400"
            value={value}
            placeholder="Enter content here"
            onChange={(e) => setValue(e.target.value)}
            rows={16}
            style={{ resize: "vertical" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
