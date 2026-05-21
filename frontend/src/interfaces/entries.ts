import { Dispatch, SetStateAction } from "react";

export interface IUser {
	id: number | string;
	username: string;
	email: string;
	description: string;
	avatar: File;
	avatarURL?: {
		id: string,
		link: string
	}
	bots: IBot[];
	personas: IPersona[];
	createdAt: string;
}
export interface IBotUser {
	id: string;
	username: string;
	date_joined: string;
	avatar: string;
	description: string;
}

export interface IBot {
	id?: number | string;
	name?: string;
	chatname?: string;
	description?: string;
	publicDescription?: string;
	firstMessage?: string;
	scenario?: string;

	avatarURL?: {
		id: string,
		link: string
	} | null;
	avatar?: File | null;

	is_public?: boolean | false;
	hide_info?: boolean | false;

	tags?: string[];

	user?: IBotUser;
	session_count?: number;
	rate?: number;
	created_at?: string;
	updated_at?: string;
}

export interface IPersona {
	id: number;
	name?: string;
	description?: string;
	avatarURL?: {
		id: string,
		link: string
	} | null;
	avatar?: File | null
}

export interface ISelectedBot extends IBot {
	setSelectedBot: Dispatch<SetStateAction<IBot | null>>;
}
