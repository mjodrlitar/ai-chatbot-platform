import { IBot } from "./entries";

export interface IMessage {
	id: string;
	session: string;
	role: string;
	name: string;
	avatar: File | string | null;
	content: string;
	createdAt: string;
	eval_count: number;
	status?: "pending" | "send" | "error";
}

export interface IChat {
	id: string;
	name: string;
	botId: string;
	messages: IMessage[];
	createdAt: string;
	updatedAt: string;
	isPinned: boolean;
	chatbot: IBot
}
