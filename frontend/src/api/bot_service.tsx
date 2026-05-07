import apiClient from "./api_client";
import { IBot } from "@/interfaces/entries";
import { mockBots, getMockBotById } from "@/data/mock-bots";
// === MOCK: для возврата к серверу — раскомментируй код ниже и удали мок-блок ===

export default function useBotService() {

	const createBot = async (fields: IBot) => {
		/* ======================== MOCK ======================== */
		const newBot: IBot = {
			...fields,
			id: `bot-mock-${Date.now()}`,
			user: {
				id: "user-1",
				username: "demo_user",
				date_joined: new Date().toISOString(),
				avatar: "https://via.placeholder.com/50/7c3aed/ffffff?text=DU",
				description: ""
			},
			session_count: 0,
			rate: 0,
			created_at: new Date().toISOString(),
			updated_at: new Date().toISOString()
		};
		mockBots.push(newBot);
		return newBot;
		/* ======================== MOCK END ======================== */

		/*
		if (fields.name === undefined) throw new Error("NAME_REQUIRED");
		if (fields.description === undefined) throw new Error("DESC_REQUIRED");
		if (fields.first_message === undefined) throw new Error("FSTMESSAGE_REQUIRED");

		const formData = new FormData();
		formData.append("name", fields.name);
		formData.append("chatname", fields.chatname ?? fields.name);
		formData.append("description", fields.description);
		formData.append("public_description", fields.public_description ?? "");
		formData.append("first_message", fields.first_message);
		formData.append("scenario", fields.scenario ?? "");
		formData.append("is_public", String(Boolean(fields.is_public)));
		formData.append("hide_info", String(Boolean(fields.hide_info)));
		if (fields.tags !== undefined) {
			formData.append("tags", Array.isArray(fields.tags) ? fields.tags.join(",") : fields.tags);
		}
		if (fields.avatar !== undefined) {
			formData.append("avatar", fields.avatar instanceof File ? fields.avatar : "");
		}

		try {
			const res = await apiClient.post("b/create", formData);
			return res.data;
		} catch {
			throw new Error("B_ERROR_CREATE");
		}
		*/
	};

	const readBot = async (pk: string) => {
		/* ======================== MOCK ======================== */
		const bot = getMockBotById(pk);
		if (!bot) throw new Error("NOT_FOUND");
		return bot;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get(`b/read/${pk}`, {
				headers: { Authorization: "" }
			});
			return res.data;
		} catch {
			throw new Error("B_ERROR_READ");
		}
		*/
	};

	const updateBot = async (fields: IBot, pk: string) => {
		/* ======================== MOCK ======================== */
		const idx = mockBots.findIndex(b => b.id === pk);
		if (idx === -1) throw new Error("NOT_FOUND");
		mockBots[idx] = { ...mockBots[idx], ...fields, updated_at: new Date().toISOString() };
		return mockBots[idx];
		/* ======================== MOCK END ======================== */

		/*
		const formData = new FormData();
		if (fields.name !== undefined) formData.append("name", fields.name);
		if (fields.chatname !== undefined) formData.append("chatname", fields.chatname);
		if (fields.description !== undefined) formData.append("description", fields.description);
		if (fields.public_description !== undefined) formData.append("public_description", fields.public_description);
		if (fields.first_message !== undefined) formData.append("first_message", fields.first_message);
		if (fields.scenario !== undefined) formData.append("scenario", fields.scenario);
		if (fields.is_public !== undefined) formData.append("is_public", String(Boolean(fields.is_public)));
		if (fields.hide_info !== undefined) formData.append("hide_info", String(Boolean(fields.hide_info)));
		if (fields.avatar !== undefined) {
			formData.append("avatar", fields.avatar instanceof File ? fields.avatar : "");
		}

		try {
			const res = await apiClient.patch(`b/update/${pk}`, formData);
			return res.data;
		} catch {
			throw new Error("B_ERROR_UPDATE");
		}
		*/
	};

	const deleteBot = async (pk: string) => {
		/* ======================== MOCK ======================== */
		const idx = mockBots.findIndex(b => b.id === pk);
		if (idx === -1) throw new Error("NOT_FOUND");
		mockBots.splice(idx, 1);
		return 204;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.delete(`b/delete/${pk}`);
			return res.status;
		} catch {
			throw new Error("B_ERROR_DELETE");
		}
		*/
	};

	const listBot = async (next: string, method: number = 1, sort_by: number = 1) => {
		/* ======================== MOCK ======================== */
		const filtered = [...mockBots];
		if (sort_by === 1) filtered.sort((a, b) => (b.rate ?? 0) - (a.rate ?? 0));
		if (method === 0) filtered.reverse();
		return { count: filtered.length, next: null, previous: null, results: filtered };
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get(next, {
				params: { sort_by, method },
				headers: { Authorization: "" }
			});
			return res.data;
		} catch {
			throw new Error("B_ERROR_LIST");
		}
		*/
	};

	const listUserBots = async () => {
		/* ======================== MOCK ======================== */
		return { count: mockBots.length, next: null, previous: null, results: mockBots };
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get("b/list/user");
			return res.data;
		} catch {
			throw new Error("B_ERROR_LIST_USER");
		}
		*/
	};

	return {
		createBot,
		readBot,
		updateBot,
		deleteBot,
		listBot,
		listUserBots,
	};
}
