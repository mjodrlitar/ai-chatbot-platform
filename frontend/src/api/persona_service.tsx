import apiClient from "./api_client";
import { IPersona } from "@/interfaces/entries";

export default function usePersonaService() {
	const createPersona = async (fields: IPersona) => {
		const formData = new FormData();
		if (fields.name === undefined) {
			throw new Error("NAME_REQUIRED");
		}
		formData.append("name", fields.name);

		if (fields.description === undefined) {
			throw new Error("DESC_REQUIRED");
		}
		formData.append("description", fields.description);

		if (fields.avatar instanceof File) {
			formData.append("avatar", fields.avatar);
		} else if (fields.avatar === null) {
			formData.append("avatar", "");
		}

		try {
			const res = await apiClient.post("p/create", formData);
			return res.data;
		} catch {
			throw new Error("P_ERROR_CREATE");
		}
	};

	const readPersona = async (pk: string) => {
		try {
			const res = await apiClient.get(`p/read/${pk}`);
			return res.data;
		} catch (error: unknown) {
			if ((error as { response?: { status?: number } })?.response?.status === 404) {
				throw new Error("NOT_FOUND");
			}
			throw new Error("P_ERROR_READ");
		}
	};

	const deletePersona = async (pk: string) => {
		try {
			const res = await apiClient.delete(`p/delete/${pk}`);
			return res.status; // обычно 204
		} catch (error: unknown) {
			if ((error as { response?: { status?: number } })?.response?.status === 404) {
				throw new Error("NOT_FOUND");
			}
			throw new Error("P_ERROR_DELETE");
		}
	};

	const updatePersona = async (fields: IPersona, pk: string) => {
		const formData = new FormData();
		if (fields.name !== undefined) {
			formData.append("name", fields.name);
		}
		if (fields.description !== undefined) {
			formData.append("description", fields.description);
		}
		if (fields.avatar instanceof File) {
			formData.append("avatar", fields.avatar);
		} else if (fields.avatar === null) {
			formData.append("avatar", "");
		}

		try {
			const res = await apiClient.patch(`p/update/${pk}`, formData);
			return res.data;
		} catch (error: unknown) {
			if ((error as { response?: { status?: number } })?.response?.status === 404) {
				throw new Error("NOT_FOUND");
			}
			throw new Error("P_ERROR_UPDATE");
		}
	};

	const listPersonas = async () => {
		// Возвращает список (примерный вывод):
		/*
        [
            {
                "id": "0c679e89-9d67-4dbd-b451-1403d8ee4fc8",
                "name": "trash",
                "avatar": "http://localhost:8000/media/Default_Avatar.svg",
                "description": "actually"
            },
            {
                "id": "eeb0255a-145c-4deb-aa0e-73ff47354837",
                "name": "hello world",
                "avatar": "http://localhost:8000/media/Default_Avatar.svg",
                "description": "actually"
            }
        ]
        */
		try {
			const res = await apiClient.get("p/list");
			return res.data;
		} catch (error: unknown) {
			if ((error as { response?: { status?: number } })?.response?.status === 404) {
				throw new Error("NOT_FOUND");
			}
			throw new Error("P_ERROR_LIST");
		}
	};

	return {
		createPersona,
		readPersona,
		updatePersona,
		deletePersona,
		listPersonas,
	};
}
