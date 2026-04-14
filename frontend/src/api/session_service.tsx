import apiClient from "./api_client";
import { mockChats, getMockChatById, getMockChatsByBotId, getMockMessagesBySessionId, mockMessages } from "@/data/mock-bots";
// === MOCK: для возврата к серверу — раскомментируй код ниже и удали мок-блок ===

export default function useSessionService() {
	const createSession = async (persona_id: string, chatbot_id: string) => {
		/* ======================== MOCK ======================== */
		const bot = mockChats.find(c => c.chatbot.id === chatbot_id)?.chatbot;
		if (!bot) throw new Error("BOT_NOT_FOUND");
		const newChat = {
			id: `chat-mock-${Date.now()}`,
			user_id: "user-1",
			last_message: bot.first_message,
			chatbot: bot,
			persona: {
				id: persona_id,
				name: "Demo Persona",
				avatar: "https://via.placeholder.com/50/7c3aed/ffffff?text=DP",
				description: ""
			},
			tokens: 1000,
			temperature: 0.7,
			created_at: new Date().toISOString(),
			updated_at: new Date().toISOString()
		};
		mockChats.push(newChat);
		mockMessages[newChat.id] = [{
			id: Date.now(),
			session: newChat.id,
			role: "assistant",
			name: bot.name,
			avatar: bot.avatar,
			content: bot.first_message,
			timestamp: new Date(),
			eval_count: 0
		}];
		return newChat;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.post("c/create", {
				persona: persona_id,
				chatbot: chatbot_id,
			});
			return res.data;
		} catch {
			throw new Error("S_ERROR_CREATE");
		}
		*/
	};

	const readSessions = async () => {
		/* ======================== MOCK ======================== */
		return mockChats;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get("c/list/chats");
			return res.data;
		} catch {
			throw new Error("S_ERROR_READ");
		}
		*/
	};

	const readBotSessions = async (id: string) => {
		/* ======================== MOCK ======================== */
		return getMockChatsByBotId(id);
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get(`c/list/bot/${id}`);
			return res.data;
		} catch {
			throw new Error("S_ERROR_READ_BOT_SESSIONS");
		}
		*/
	};

	const readSession = async (session: string) => {
		/* ======================== MOCK ======================== */
		const chat = getMockChatById(session);
		if (!chat) throw new Error("NOT_FOUND");
		return {
			session: chat,
			messages: getMockMessagesBySessionId(session)
		};
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get(`c/list/chats/${session}`);
			return res.data;
		} catch {
			throw new Error("S_ERROR_GET_SESSION");
		}
		*/
	};

	const deleteSession = async (session_id: string) => {
		/* ======================== MOCK ======================== */
		const idx = mockChats.findIndex(c => c.id === session_id);
		if (idx === -1) throw new Error("NOT_FOUND");
		mockChats.splice(idx, 1);
		delete mockMessages[session_id];
		return 204;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.delete(`c/delete/${session_id}`);
			return res.status;
		} catch {
			throw new Error("S_ERROR_DELETE");
		}
		*/
	};

	const readMessages = async (session: string) => {
		/* ======================== MOCK ======================== */
		return getMockMessagesBySessionId(session);
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get(`c/list/messages/${session}`);
			return res.data;
		} catch {
			throw new Error("M_ERROR_GET_MESSAGES");
		}
		*/
	};

	const updateGenerationSettings = async (
		session: string,
		tokens?: number,
		temperature?: number
	) => {
		/* ======================== MOCK ======================== */
		const chat = mockChats.find(c => c.id === session);
		if (!chat) throw new Error("NOT_FOUND");
		if (tokens !== undefined) chat.tokens = tokens;
		if (temperature !== undefined) chat.temperature = temperature;
		return chat;
		/* ======================== MOCK END ======================== */

		/*
		const data = new FormData();
		if (tokens !== undefined) data.append("tokens", String(tokens));
		if (temperature !== undefined) data.append("temperature", String(temperature));
		try {
			const res = await apiClient.patch(`c/update/${session}`, data);
			return res.data;
		} catch {
			throw new Error("S_ERROR_UPDATE_SETTINGS_GENERATION");
		}
		*/
	};

	return {
		createSession,
		deleteSession,
		readSession,
		readSessions,
		readMessages,
		readBotSessions,
		updateGenerationSettings,
	};
}
