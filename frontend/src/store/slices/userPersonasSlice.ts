import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	userPersonas: null,
};

export const userPersonasSlice = createSlice({
	name: "userPersonas",
	initialState,
	reducers: {
		removeUserPersona: (state, { payload }) => {
			state.userPersonas = state.userPersonas.filter((persona) => persona.id != payload.id);
		},
		addUserPersona: (state, { payload }) => {
			state.userPersonas = [...state.userPersonas, payload];
		},
		initUserPersonas: (state, { payload }) => {
			state.userPersonas = payload;
		},
	},
});

export const { removeUserPersona, addUserPersona, initUserPersonas } =
	userPersonasSlice.actions;
export default userPersonasSlice;
