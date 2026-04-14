import axios from "axios";
import { ACCESS_TOKEN, REFRESH_TOKEN, env_api } from "./consts";
// === MOCK: для возврата к серверу — раскомментируй код ниже и удали мок-блок ===

function AuthClean() {
	localStorage.removeItem(ACCESS_TOKEN);
	localStorage.removeItem(REFRESH_TOKEN);
	localStorage.removeItem("username");
	localStorage.removeItem("userID");
	localStorage.removeItem("avatarUrl");
}

export const verifyToken = async (token: string): Promise<boolean> => {
	/* ======================== MOCK ======================== */
	return true;
	/* ======================== MOCK END ======================== */

	/*
	try {
		const res = await axios.post(`${env_api}a/api-token/`, { token });
		return res.status === 200;
	} catch {
		return false;
	}
	*/
};

export const refreshToken = async (): Promise<string | null> => {
	/* ======================== MOCK ======================== */
	return "mock-access-token";
	/* ======================== MOCK END ======================== */

	/*
	try {
		const refreshTokenValue = localStorage.getItem(REFRESH_TOKEN);
		if (!refreshTokenValue) return null;
		const res = await axios.post(`${env_api}a/api-token/refresh`, {
			refresh: refreshTokenValue,
		});
		if (res.status === 200) {
			localStorage.setItem(ACCESS_TOKEN, res.data.access);
			return res.data.access;
		}
		return null;
	} catch {
		AuthClean();
		return null;
	}
	*/
};

export const getValidAccessToken = async (): Promise<string | null> => {
	/* ======================== MOCK ======================== */
	return "mock-access-token";
	/* ======================== MOCK END ======================== */

	/*
	const accessToken = localStorage.getItem(ACCESS_TOKEN);
	if (!accessToken) return null;
	const isValid = await verifyToken(accessToken);
	if (isValid) return accessToken;
	return await refreshToken();
	*/
};

export const isAuthenticated = async (): Promise<boolean> => {
	/* ======================== MOCK ======================== */
	return true;
	/* ======================== MOCK END ======================== */

	/*
	const token = await getValidAccessToken();
	return token !== null;
	*/
};

export const logoutApi = async (): Promise<void> => {
	/* ======================== MOCK ======================== */
	AuthClean();
	return;
	/* ======================== MOCK END ======================== */

	/*
	try {
		const res = await axios.post(`${env_api}a/api-token/logout`, {
			refresh: localStorage.getItem(REFRESH_TOKEN),
		});
		if (res.status === 205) {
			console.log("Completed");
			AuthClean();
		} else {
			console.warn(`Something went wrong with server: ${res.status} - but data cleaned`);
			AuthClean();
			return;
		}
	} catch {
		console.warn(`Serious error occured - but data cleaned`);
		AuthClean();
		return;
	}
	*/
};
