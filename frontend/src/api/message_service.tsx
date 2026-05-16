import { gqlRequest } from "./graphql_client";
import { SEND_MESSAGE_MUTATION, DELETE_MESSAGE_MUTATION, EDIT_MESSAGE_MUTATION } from "./queries";
import { createMockMessage, updateMockMessage, deleteMockMessage, getMockMessagesBySessionId } from "@/data/mock_db";

export default function useMessageService() {
  const sendMessage = async (session: string, id: string, content: string) => {
    const result = await gqlRequest<any>(SEND_MESSAGE_MUTATION, {
      chatId: session,
      messageContent: {
        role: "user",
        content: content,
      },
    });
    return result.sendMessage;
  };

  const deleteMessage = async (pk: string) => {
    const result = await gqlRequest<any>(DELETE_MESSAGE_MUTATION, {
      messageId: pk,
    });
    return result.deleteMessage;
  };

  const updateMessage = async (pk: string, content: string) => {
    const result = await gqlRequest<any>(EDIT_MESSAGE_MUTATION, {
      messageId: pk,
      messageContent: {
        role: "user",
        content: content,
      },
    });
    return result.editMessage;
  };

  return { sendMessage, deleteMessage, updateMessage };
}
