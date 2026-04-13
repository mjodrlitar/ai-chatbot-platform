import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	userBots: null,
};

export const userBotsSlice = createSlice({
	name: "userBots",
	initialState,
	reducers: {
		removeUserBot: (state, { payload }) => {
			state.userBots = state.userBots.filter((bot) => bot.id != payload.id);
		},
		addUserBot: (state, { payload }) => {
			state.userBots = [...state.userBots, payload];
		},
		initUserBots: (state, { payload }) => {
			state.userBots = payload;
		},
	},
});

export const { removeUserBot, addUserBot, initUserBots } =
	userBotsSlice.actions;
export default userBotsSlice;
