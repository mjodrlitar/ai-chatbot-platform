import { gqlRequest } from "./graphql_client";
import { SEND_MESSAGE_MUTATION, DELETE_MESSAGE_MUTATION, EDIT_MESSAGE_MUTATION } from "./queries";
import { createMockMessage, updateMockMessage, deleteMockMessage, getMockMessagesBySessionId } from "@/data/mock_db";

export default function useMessageService() {
  const sendMessage = async (session: string, content: string) => {
    // const result = await gqlRequest<any>(SEND_MESSAGE_MUTATION, {
    //   chatId: session,
    //   messageContent: {
    //     role: "user",
    //     content: content,
    //   },
    // });
    // return result.sendMessage;
    return createMockMessage(session, {
      id: Date.now(),
      session: session,
      role: "user",
      name: "User",
      avatar: "https://via.placeholder.com/50/default",
      content: content,
      timestamp: new Date(),
      eval_count: 0,
    });
  };

  const deleteMessage = async (pk: string) => {
    // const result = await gqlRequest<any>(DELETE_MESSAGE_MUTATION, {
    //   messageId: pk,
    // });
    // return result.deleteMessage;
    // Note: pk is message ID, need to find session ID
    // For simplicity, we'll just return true if any deletion succeeds
    const sessions = ["chat-1", "chat-2", "chat-3"];
    for (const session of sessions) {
      if (deleteMockMessage(session, parseInt(pk))) {
        return true;
      }
    }
    return false;
  };

  const updateMessage = async (pk: string, content: string) => {
    // const result = await gqlRequest<any>(EDIT_MESSAGE_MUTATION, {
    //   messageId: pk,
    //   messageContent: {
    //     role: "user",
    //     content: content,
    //   },
    // });
    // return result.editMessage;
    // Note: pk is message ID, need to find session ID
    const sessions = ["chat-1", "chat-2", "chat-3"];
    for (const session of sessions) {
      if (updateMockMessage(session, parseInt(pk), content)) {
        return true;
      }
    }
    return false;
  };

  return { sendMessage, deleteMessage, updateMessage };
}
