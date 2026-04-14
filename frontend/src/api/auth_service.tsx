import apiClient from "./api_client";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "./consts";
// === MOCK: для возврата к серверу — раскомментируй код ниже и удали мок-блок ===

export function useAuth() {
	const login = async (email: string, password: string) => {
		/* ======================== MOCK ======================== */
		const mockUserId = "user-1";
		const mockUsername = "demo_user";
		const mockAvatar = "https://via.placeholder.com/50/7c3aed/ffffff?text=DU";

		localStorage.setItem(ACCESS_TOKEN, "mock-access-token");
		localStorage.setItem(REFRESH_TOKEN, "mock-refresh-token");
		localStorage.setItem("userID", mockUserId);
		localStorage.setItem("username", mockUsername);
		localStorage.setItem("avatarUrl", mockAvatar);
		return 200;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.post("a/api-token", {
				email: email,
				password: password,
			});
			if (res.status === 200) {
				localStorage.setItem(ACCESS_TOKEN, res.data.access);
				localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
				localStorage.setItem("userID", res.data.user.id);
				localStorage.setItem("username", res.data.user.username);
				localStorage.setItem("avatarUrl", res.data.user.avatar);
				return 200;
			} else if (res.status === 401) {
				return 401;
			} else if (res.status >= 500) {
				return 500;
			} else {
				return -1;
			}
		} catch {
			throw new Error("U_ERROR_LOGIN");
		}
		*/
	};

	const register = async (
		username: string,
		email: string,
		password: string
	) => {
		/* ======================== MOCK ======================== */
		return "Успешно";
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.post("u/create", {
				username: username,
				email: email,
				password: password,
			});
			if (res.status === 201) {
				return "Успешно";
			} else {
				switch (res.status) {
					case 409: return "Пользователь с таким email уже существует";
					case 400: return "Некорректные данные для регистрации";
					default: return "Ошибка при регистрации";
				}
			}
		} catch {
			throw new Error("U_ERROR_REGISTER");
		}
		*/
	};

	return { login, register };
}
