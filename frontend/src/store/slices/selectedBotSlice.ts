import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	selectedBot: null,
};

export const selectedBotSlice = createSlice({
	name: "selectedBot",
	initialState,
	reducers: {
		removeSelectedBot: (state) => {
			state.selectedBot = null;
		},
		addSelectedBot: (state, { payload }) => {
			state.selectedBot = payload;
		},
	},
});

export const { removeSelectedBot, addSelectedBot } = selectedBotSlice.actions;
export default selectedBotSlice;
