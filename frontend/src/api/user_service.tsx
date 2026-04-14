import { useCallback } from "react";
import apiClient from "./api_client";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "./consts";
import { mockUser } from "@/data/mock-bots";
// === MOCK: для возврата к серверу — раскомментируй код ниже и удали мок-блок ===

interface UserFields {
	username?: string;
	password?: string;
	email?: string;
	avatar?: File | null;
	description?: string;
}

export default function useUserService() {
	const readUser = useCallback(async (id: string) => {
		/* ======================== MOCK ======================== */
		return {
			user: {
				id: mockUser.id.toString(),
				username: mockUser.name,
				name: mockUser.name,
				email: mockUser.email,
				date_joined: mockUser.createDate.toISOString(),
				avatar: mockUser.image,
				image: mockUser.image,
				description: mockUser.description,
				bots: mockUser.bots,
				personas: mockUser.personas,
				createDate: mockUser.createDate,
			},
			bots: [],
			description: mockUser.description,
		};
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get(`u/read/${id}`);
			if (res.status === 200 && res.data?.user) {
				return res.data;
			} else {
				console.warn("Пользователь не найден или ответ не содержит user");
				return null;
			}
		} catch (error: unknown) {
			if ((error as { response?: { status?: number } })?.response?.status === 404) {
				return null;
			}
			throw new Error("U_ERROR_READ");
		}
		*/
	}, []);

	const updateUser = useCallback(async (fields: UserFields) => {
		/* ======================== MOCK ======================== */
		const updated = {
			id: mockUser.id.toString(),
			username: fields.username ?? mockUser.name,
			email: fields.email ?? mockUser.email,
			avatar: mockUser.image,
			description: fields.description ?? mockUser.description,
		};
		mockUser.name = updated.username;
		mockUser.email = updated.email;
		mockUser.description = updated.description;
		return updated;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const formData = new FormData();
			if (fields.username !== undefined) formData.append("username", fields.username);
			if (fields.password !== undefined) formData.append("password", fields.password);
			if (fields.email !== undefined) formData.append("email", fields.email);
			if (fields.description !== undefined) formData.append("description", fields.description);
			if (fields.avatar instanceof File) {
				formData.append("avatar", fields.avatar);
			} else if (fields.avatar === null) {
				formData.append("avatar", "");
			}

			const res = await apiClient.patch("u/update", formData, {
				headers: { "Content-Type": "multipart/form-data" },
			});

			localStorage.setItem("username", res.data.username);
			localStorage.setItem("avatarUrl", res.data.avatar);
			return res.data;
		} catch {
			throw new Error("U_ERROR_UPDATE");
		}
		*/
	}, []);

	const deleteUser = useCallback(async () => {
		/* ======================== MOCK ======================== */
		localStorage.removeItem(ACCESS_TOKEN);
		localStorage.removeItem(REFRESH_TOKEN);
		localStorage.removeItem("userID");
		localStorage.removeItem("username");
		localStorage.removeItem("avatarUrl");
		return 204;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.delete("u/delete");
			localStorage.removeItem(ACCESS_TOKEN);
			localStorage.removeItem(REFRESH_TOKEN);
			localStorage.removeItem("userID");
			localStorage.removeItem("username");
			localStorage.removeItem("avatarUrl");
			return res.status;
		} catch {
			throw new Error("U_ERROR_DELETE");
		}
		*/
	}, []);

	return {
		readUser,
		updateUser,
		deleteUser,
	};
}
