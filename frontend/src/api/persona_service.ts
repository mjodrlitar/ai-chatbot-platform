import { gqlRequest, gqlUpload } from "./graphql_client";
import {
    GET_PERSONA_LIST_QUERY,
    GET_PERSONA_QUERY,
    CREATE_PERSONA_MUTATION,
    EDIT_PERSONA_MUTATION,
    DELETE_PERSONA_MUTATION,
    UPLOAD_PERSONA_AVATAR_MUTATION,
} from "./queries";
import { IPersona } from "@/interfaces/entries";

export default function usePersonaService() {
    const createPersona = async (
        fields: Omit<IPersona, "id">,
        userId: string,
    ) => {
        const result = await gqlRequest<any>(CREATE_PERSONA_MUTATION, {
            fields: {
                belongsToID: userId,
                name: fields.name,
                description: fields.description,
            },
        });
        
        if (result && fields.avatar) {
            await uploadPersonaAvatar(result.createPersona.id, fields.avatar)
        }

        return result.createPersona;
    };

    const readPersona = async (pk: string) => {
        const result = await gqlRequest<any>(GET_PERSONA_QUERY, { id: pk });
        return result.getPersona;
    };

    const deletePersona = async (pk: string) => {
        const result = await gqlRequest<any>(DELETE_PERSONA_MUTATION, {
            id: pk,
        });
        return result.deletePersona;
    };

    const uploadPersonaAvatar = async (
        personaId: string,
        file: File,
    ): Promise<boolean> => {
        const result = await gqlUpload<{ uploadPersonaAvatar: boolean }>(
            UPLOAD_PERSONA_AVATAR_MUTATION,
            { id: personaId },
            file,
            "image",
        );
        return result.uploadPersonaAvatar;
    };

    const updatePersona = async (
        fields: IPersona,
        pk: number,
        userId: string,
    ) => {
        const result = await gqlRequest<any>(EDIT_PERSONA_MUTATION, {
            fields: {
                id: pk,
                name: fields.name,
                description: fields.description,
                belongsToID: userId,
                // avatarURL не передаём — загружаем отдельно
            },
        });

        // 2. Если есть файл — загружаем аватар
        if (fields.avatar && fields.avatar instanceof File) {
            await uploadPersonaAvatar(pk.toString(), fields.avatar);
        }

        return result.editPersona;
    };

    const listPersonas = async (userId: string) => {
        const result = await gqlRequest<any>(GET_PERSONA_LIST_QUERY, {
            userId,
        });

        return result.getPersonaList;
    };

    return {
        createPersona,
        readPersona,
        deletePersona,
        updatePersona,
        listPersonas,
    };
}
