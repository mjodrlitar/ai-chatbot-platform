import { gqlRequest } from "./graphql_client";
import {
	GET_PERSONA_LIST_QUERY,
	GET_PERSONA_QUERY,
	CREATE_PERSONA_MUTATION,
	EDIT_PERSONA_MUTATION,
	DELETE_PERSONA_MUTATION,
} from "./queries";
import { IPersona } from "@/interfaces/entries";

export default function usePersonaService() {
	const createPersona = async (fields: IPersona) => {
		const result = await gqlRequest<any>(CREATE_PERSONA_MUTATION, {
			fields: {
				id: fields.id ?? `persona-${Date.now()}`,
				belongsToID: "user-1",
				name: fields.name,
				description: fields.description,
				avatarURL: fields.avatar ?? "",
			},
		});
		return result.createPersona;
	};

	const readPersona = async (pk: string) => {
		const result = await gqlRequest<any>(GET_PERSONA_QUERY, { id: pk });
		return result.getPersona;
	};

	const deletePersona = async (pk: string) => {
		const result = await gqlRequest<any>(DELETE_PERSONA_MUTATION, { id: pk });
		return result.deletePersona;
	};

	const updatePersona = async (fields: IPersona, pk: string) => {
		const result = await gqlRequest<any>(EDIT_PERSONA_MUTATION, {
			fields: {
				id: pk,
				name: fields.name,
				description: fields.description,
				avatarURL: fields.avatar ?? "",
			},
		});
		return result.editPersona;
	};

	const listPersonas = async () => {
		const result = await gqlRequest<any>(GET_PERSONA_LIST_QUERY, { userId: "user-1" });
		return result.getPersonaList;
	};

	return { createPersona, readPersona, updatePersona, deletePersona, listPersonas };
}
