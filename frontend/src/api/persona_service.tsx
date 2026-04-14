import apiClient from "./api_client";
import { IPersona } from "@/interfaces/entries";
import { mockPersonas, getMockPersonaById } from "@/data/mock-bots";
// === MOCK: для возврата к серверу — раскомментируй код ниже и удали мок-блок ===

export default function usePersonaService() {
	const createPersona = async (fields: IPersona) => {
		/* ======================== MOCK ======================== */
		const newPersona: IPersona = {
			...fields,
			id: Date.now(),
		};
		mockPersonas.push(newPersona);
		return newPersona;
		/* ======================== MOCK END ======================== */

		/*
		const formData = new FormData();
		if (fields.name === undefined) throw new Error("NAME_REQUIRED");
		formData.append("name", fields.name);
		if (fields.description === undefined) throw new Error("DESC_REQUIRED");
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
		*/
	};

	const readPersona = async (pk: string) => {
		/* ======================== MOCK ======================== */
		const persona = getMockPersonaById(pk);
		if (!persona) throw new Error("NOT_FOUND");
		return persona;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get(`p/read/${pk}`);
			return res.data;
		} catch (error: unknown) {
			if ((error as { response?: { status?: number } })?.response?.status === 404) {
				throw new Error("NOT_FOUND");
			}
			throw new Error("P_ERROR_READ");
		}
		*/
	};

	const deletePersona = async (pk: string) => {
		/* ======================== MOCK ======================== */
		const idx = mockPersonas.findIndex(p => p.id.toString() === pk);
		if (idx === -1) throw new Error("NOT_FOUND");
		mockPersonas.splice(idx, 1);
		return 204;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.delete(`p/delete/${pk}`);
			return res.status;
		} catch (error: unknown) {
			if ((error as { response?: { status?: number } })?.response?.status === 404) {
				throw new Error("NOT_FOUND");
			}
			throw new Error("P_ERROR_DELETE");
		}
		*/
	};

	const updatePersona = async (fields: IPersona, pk: string) => {
		/* ======================== MOCK ======================== */
		const idx = mockPersonas.findIndex(p => p.id.toString() === pk);
		if (idx === -1) throw new Error("NOT_FOUND");
		mockPersonas[idx] = { ...mockPersonas[idx], ...fields };
		return mockPersonas[idx];
		/* ======================== MOCK END ======================== */

		/*
		const formData = new FormData();
		if (fields.name !== undefined) formData.append("name", fields.name);
		if (fields.description !== undefined) formData.append("description", fields.description);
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
		*/
	};

	const listPersonas = async () => {
		/* ======================== MOCK ======================== */
		return mockPersonas;
		/* ======================== MOCK END ======================== */

		/*
		try {
			const res = await apiClient.get("p/list");
			return res.data;
		} catch (error: unknown) {
			if ((error as { response?: { status?: number } })?.response?.status === 404) {
				throw new Error("NOT_FOUND");
			}
			throw new Error("P_ERROR_LIST");
		}
		*/
	};

	return {
		createPersona,
		readPersona,
		updatePersona,
		deletePersona,
		listPersonas,
	};
}
