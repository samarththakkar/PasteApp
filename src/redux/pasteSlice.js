import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-hot-toast';

export const pasteSlice = createSlice({
    name: 'paste',
    initialState: {
        paste: localStorage.getItem("paste")
            ? JSON.parse(localStorage.getItem("paste"))
            : []
    },
    reducers: {
        addToPaste: (state, action) => {
            const paste = action.payload;
            const alreadyExists = state.paste.some(
                (p) =>
                    p.title.trim().toLowerCase() === paste.title.trim().toLowerCase() &&
                    p.content.trim() === paste.content.trim()
            );
            if (alreadyExists) {
                toast.error("Paste already exists!");
                return;
            }
            state.paste.push(paste);
            localStorage.setItem("paste", JSON.stringify(state.paste));
            toast.success("Paste Created Successfully!");
        },
        updateToPaste: (state, action) => {
            const paste = action.payload;
            const index = state.paste.findIndex((item) => item._id === paste._id);
            if (index >= 0) {
                state.paste[index] = paste;
                localStorage.setItem("paste", JSON.stringify(state.paste));
                toast.success("Paste updated");
            }
        },
        resetAllPaste: (state, action) => {
            state.paste = [];
            localStorage.removeItem("paste");
        },
        removeFromPaste: (state, action) => {
            const pasteId = action.payload;
            const index = state.paste.findIndex((item) => item._id === pasteId);
            if (index >= 0) {
                state.paste.splice(index, 1);
                localStorage.setItem("paste", JSON.stringify(state.paste));
            }
        },
    },
})

export const { addToPaste, updateToPaste, resetAllPaste, removeFromPaste } = pasteSlice.actions
export default pasteSlice.reducer
