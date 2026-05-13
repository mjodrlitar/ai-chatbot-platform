import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	chats: null,
	selectedChat: null,
};

export const chatsSlice = createSlice({
	name: "chats",
	initialState,
	reducers: {
		initChats: (state, { payload }) => {
			state.chats = payload;
		},
		removeChat: (state, { payload }) => {
			state.chats = state.chats.filter((chat) => chat.id != payload.id);
		},
		addChat: (state, { payload }) => {
			state.chats = [...state.chats, payload];
		},
		setSelectedChat: (state, { payload }) => {
			state.selectedChat = payload;
		},
	},
});

export const { removeChat, addChat, setSelectedChat, initChats } =
	chatsSlice.actions;
export default chatsSlice;
