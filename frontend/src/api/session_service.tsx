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
    // const result = await gqlRequest<any>(CREATE_NEW_CHAT_MUTATION, {
    //   fields: {
    //     id: `chat-${Date.now()}`,
    //     chatname: "New Chat",
    //     personaID: persona_id,
    //     chatbotID: chatbot_id,
    //   },
    // });
    // return result.createNewChat;
    return createMockChat({
      id: `chat-${Date.now()}`,
      user_id: "user-1",
      last_message: "",
      chatbot: {
        id: chatbot_id,
        name: "New Bot",
        chatname: "New Bot",
        avatar: "https://via.placeholder.com/50/default",
        public_description: "",
        description: "",
        scenario: "",
        first_message: "",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        rate: 0,
        hide_info: false,
        is_public: true,
        tags: [],
        user: {
          id: "user-1",
          username: "demo_user",
          date_joined: new Date().toISOString(),
          avatar: "",
          description: "",
        },
      },
      persona: {
        id: persona_id,
        name: "New Persona",
        avatar: "https://via.placeholder.com/50/default",
        description: "",
      },
      tokens: 1000,
      temperature: 0.7,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
  };

  const readSessions = async () => {
    // const result = await gqlRequest<any>(GET_CHAT_LIST_QUERY, { userId: "user-1" });
    // return result.getChatList;
    return require("@/data/mock_db").mockChats;
  };

  const readBotSessions = async (id: string) => {
    // const result = await gqlRequest<any>(GET_CHAT_LIST_QUERY, { userId: "user-1" });
    // return result.getChatList.filter((c: any) => c.chatbot.id === id);
    return getMockChatsByBotId(id);
  };

  const readSession = async (session: string) => {
    // const result = await gqlRequest<any>(GET_CHAT_MESSAGES_QUERY, { id: session });
    // const chatResult = await gqlRequest<any>(GET_CHAT_LIST_QUERY, { userId: "user-1" });
    // const chatData = chatResult.getChatList.find((c: any) => c.id === session);
    // return { session: chatData, messages: result.getChatMessages };
    const chatData = getMockChatById(session);
    const messages = getMockMessagesBySessionId(session);
    return { session: chatData, messages };
  };

  const deleteSession = async (session_id: string) => {
    // const result = await gqlRequest<any>(DELETE_CHAT_MUTATION, { id: session_id });
    // return result.deleteChat;
    return deleteMockChat(session_id);
  };

  const readMessages = async (session: string) => {
    // const result = await gqlRequest<any>(GET_CHAT_MESSAGES_QUERY, { id: session });
    // return result.getChatMessages;
    return getMockMessagesBySessionId(session);
  };

  const updateGenerationSettings = async (session: string, tokens?: number, temperature?: number) => {
    // const result = await gqlRequest<any>(EDIT_CHAT_MUTATION, {
    //   id: session,
    //   fields: {},
    // });
    // return result.editChat;
    const chat = getMockChatById(session);
    if (chat) {
      return updateMockChat({
        ...chat,
        tokens: tokens ?? chat.tokens,
        temperature: temperature ?? chat.temperature,
      });
    }
    return null;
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
