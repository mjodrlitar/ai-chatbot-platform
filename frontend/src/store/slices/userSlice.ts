import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	user: null,
	isAuth: false,
};

export const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		auth: (state, { payload }) => {
			state.user = payload;
			state.isAuth = true

			console.log(state.isAuth)
		},
		logout: (state) => {
			state.user = null;
			state.isAuth = false

			console.log(state.isAuth)
		},

		showAuth: (state, { payload }) => {
			state.isAuth = payload;
		},
	},
});

export const { auth, logout, showAuth } = userSlice.actions;
export default userSlice;
