export interface IMessage {
	id: number;
	session: string;
	role: string;
	name: string;
	avatar: File | string | null;
	content: string;
	timestamp: Date;
	eval_count: number;
	status?: "pending" | "send" | "error";
}

export interface Chat {
	id: string;
	name: string;
	botId: string;
	messages: IMessage[];
	createdAt: string;
	updatedAt: string;
	isPinned: boolean;
}
