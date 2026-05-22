import { gqlRequest, gqlUpload } from "./graphql_client";
import {
    GET_CHATBOT_QUERY,
    CREATE_CHATBOT_MUTATION,
    EDIT_CHATBOT_MUTATION,
    DELETE_CHATBOT_MUTATION,
    GET_BOTS_LIST_QUERY,
    UPLOAD_CHATBOT_AVATAR_MUTATION,
} from "./queries";
import { IBot } from "@/interfaces/entries";

export default function useBotService() {
    const createBot = async (fields: IBot) => {
        const result = await gqlRequest<any>(CREATE_CHATBOT_MUTATION, {
            fields: {
                id: fields.id ?? `bot-${Date.now()}`,
                name: fields.name,
                publicDescription: fields.publicDescription ?? "",
                isPublic: fields.is_public ?? false,
                isHiddenInfo: fields.hide_info ?? false,
                localname: fields.name,
                description: fields.description,
                firstMessage: fields.firstMessage,
                scenario: fields.scenario ?? "",
                tags: fields.tags ?? [],
            },
        }, true);

        if (result && fields.avatar) {
            await uploadBotAvatar(result.createChatbot.id, fields.avatar)
        }

                console.log("FIELDS: ", result);
        return result.createChatbot;
    };

    const readBot = async (pk: string) => {
        console.log(pk)
        const result = await gqlRequest<any>(GET_CHATBOT_QUERY, { id: pk }, true);
        return result.getChatBot;
    };

    const uploadBotAvatar = async (
        botId: string,
        file: File,
    ): Promise<boolean> => {
        const result = await gqlUpload<{ uploadChatBotAvatar: boolean }>(
            UPLOAD_CHATBOT_AVATAR_MUTATION,
            { id: botId }, // переменные мутации (кроме файла)
            file, // сам файл
            "image", // имя переменной в мутации ($image: Upload!)
        );
        return result.uploadChatBotAvatar;
    };

    const updateBot = async (fields: IBot, pk: string) => {
        const result = await gqlRequest<any>(EDIT_CHATBOT_MUTATION, {
            fields: {
                id: pk,
                name: fields.name,
                publicDescription: fields.publicDescription,
                description: fields.description,
                firstMessage: fields.firstMessage,
                scenario: fields.scenario,
                isPublic: fields.is_public,
                isHiddenInfo: fields.hide_info,
                tags: fields.tags,
                // avatarURL не передаём — загружаем отдельно
            },
        }, true);

        // 2. Если есть файл — загружаем аватар
        if (fields.avatar && fields.avatar instanceof File) {
            await uploadBotAvatar(pk, fields.avatar);
        }

        return result.editChatbot;
    };

    const deleteBot = async (pk: string) => {
        const result = await gqlRequest<any>(DELETE_CHATBOT_MUTATION, {
            id: pk,
        }, true);
        return result.deleteChatbot;
    };

    const listBot = async (
        next: string,
        method: number = 1,
        sort_by: number = 1,
        userId: string,
    ) => {
        const result = await gqlRequest<any>(GET_BOTS_LIST_QUERY, {
            id: userId,
        }, true);
        return result.getBotsList;
    };

    const listUserBots = async (userId: string) => {
        const result = await gqlRequest<any>(GET_BOTS_LIST_QUERY, {
            id: userId,
        }, true);
        return result.getBotsList;
    };

    return { createBot, readBot, updateBot, deleteBot, listBot, listUserBots };
}
