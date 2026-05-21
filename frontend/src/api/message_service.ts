import { gqlRequest } from "./graphql_client";
import {
    SEND_MESSAGE_MUTATION,
    DELETE_MESSAGE_MUTATION,
    EDIT_MESSAGE_MUTATION,
} from "./queries";

export default function useMessageService() {
    const sendMessage = async (
        session: string,
        id: string,
        content: string,
    ) => {
        const result = await gqlRequest<any>(
            SEND_MESSAGE_MUTATION,
            {
                chatId: session,
                messageContent: {
                    role: "user",
                    content: content,
                },
            },
            true,
        );
        return result.sendMessage;
    };

    const deleteMessage = async (pk: string) => {
        const result = await gqlRequest<any>(
            DELETE_MESSAGE_MUTATION,
            {
                messageId: pk,
            },
            true,
        );
        return result.deleteMessage;
    };

    const updateMessage = async (pk: string, content: string) => {
        const result = await gqlRequest<any>(
            EDIT_MESSAGE_MUTATION,
            {
                messageId: pk,
                messageContent: {
                    role: "user",
                    content: content,
                },
            },
            true,
        );
        return result.editMessage;
    };

    return { sendMessage, deleteMessage, updateMessage };
}
