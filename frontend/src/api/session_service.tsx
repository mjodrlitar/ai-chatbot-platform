import { gqlRequest } from "./graphql_client";
import {
  GET_CHAT_LIST_QUERY,
  GET_CHAT_MESSAGES_QUERY,
  CREATE_NEW_CHAT_MUTATION,
  DELETE_CHAT_MUTATION,
  EDIT_CHAT_MUTATION,
} from "./queries";
import { mockChats, createMockChat, getMockChatById, getMockChatsByBotId, deleteMockChat, getMockMessagesBySessionId, updateMockChat } from "@/data/mock_db";

export default function useSessionService() {
  const createSession = async (persona_id: string, chatbot_id: string) => {
    const result = await gqlRequest<any>(CREATE_NEW_CHAT_MUTATION, {
      fields: {
        id: `chat-${Date.now()}`,
        chatname: "New Chat",
        personaID: persona_id,
        chatbotID: chatbot_id,
      },
    });
    return result.createNewChat;
  };

  const readSessions = async (userId: string) => {
    const result = await gqlRequest<any>(GET_CHAT_LIST_QUERY, { userId });
    return result.getChatList;
  };

  const readBotSessions = async (id: string, userId: string) => {
    const result = await gqlRequest<any>(GET_CHAT_LIST_QUERY, { userId });
    return result.getChatList.filter((c: any) => c.chatbot.id === id);
  };

  const readSession = async (session: string, userId: string) => {
    const result = await gqlRequest<any>(GET_CHAT_MESSAGES_QUERY, { id: session });
    const chatResult = await gqlRequest<any>(GET_CHAT_LIST_QUERY, { userId });
    const chatData = chatResult.getChatList.find((c: any) => c.id === session);
    return { session: chatData, messages: result.getChatMessages };
  };

  const deleteSession = async (session_id: string) => {
    const result = await gqlRequest<any>(DELETE_CHAT_MUTATION, { id: session_id });
    return result.deleteChat;
  };

  const readMessages = async (session: string) => {
    const result = await gqlRequest<any>(GET_CHAT_MESSAGES_QUERY, { id: session });
    return result.getChatMessages;
  };

  const updateGenerationSettings = async (session: string, tokens?: number, temperature?: number) => {
    const result = await gqlRequest<any>(EDIT_CHAT_MUTATION, {
      id: session,
      fields: {},
    });
    return result.editChat;
  };

  return {
    createSession,
    deleteSession,
    readSession,
    readSessions,
    readBotSessions,
    readMessages,
    updateGenerationSettings,
  };
}
