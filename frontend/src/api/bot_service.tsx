import { gqlRequest } from "./graphql_client";
import {
  GET_CHATBOT_QUERY,
  CREATE_CHATBOT_MUTATION,
  EDIT_CHATBOT_MUTATION,
  DELETE_CHATBOT_MUTATION,
  GET_BOTS_LIST_QUERY,
} from "./queries";
import { IBot } from "@/interfaces/entries";
import { mockBots, getMockBotById, createMockBot, updateMockBot, deleteMockBot } from "@/data/mock_db";

export default function useBotService() {
  const createBot = async (fields: IBot) => {
    // const result = await gqlRequest<any>(CREATE_CHATBOT_MUTATION, {
    //   fields: {
    //     id: fields.id ?? `bot-${Date.now()}`,
    //     name: fields.name,
    //     publicDescription: fields.public_description ?? "",
    //     avatarURL: fields.avatar ?? "",
    //     isPublic: fields.is_public ?? false,
    //     isHiddenInfo: fields.hide_info ?? false,
    //     localname: fields.name,
    //     description: fields.description,
    //     firstMessage: fields.first_message,
    //     scenario: fields.scenario ?? "",
    //     tags: fields.tags ?? [],
    //   },
    // });
    // return result.createChatbot;
    return createMockBot(fields);
  };

  const readBot = async (pk: string) => {
    // const result = await gqlRequest<any>(GET_CHATBOT_QUERY, { id: pk });
    // return result.getChatBot;
    return getMockBotById(pk);
  };

  const updateBot = async (fields: IBot, pk: string) => {
    // const result = await gqlRequest<any>(EDIT_CHATBOT_MUTATION, {
    //   fields: {
    //     id: pk,
    //     name: fields.name,
    //     publicDescription: fields.public_description,
    //     description: fields.description,
    //     firstMessage: fields.first_message,
    //     scenario: fields.scenario,
    //     isPublic: fields.is_public,
    //     isHiddenInfo: fields.hide_info,
    //     tags: fields.tags,
    //   },
    // });
    // return result.editChatbot;
    return updateMockBot({ ...fields, id: pk });
  };

  const deleteBot = async (pk: string) => {
    // const result = await gqlRequest<any>(DELETE_CHATBOT_MUTATION, { id: pk });
    // return result.deleteChatbot;
    return deleteMockBot(pk);
  };

  const listBot = async (
    next: string,
    method: number = 1,
    sort_by: number = 1
  ) => {
    // const result = await gqlRequest<any>(GET_BOTS_LIST_QUERY, { id: "user-1" });
    // return result.getBotsList;
    return mockBots;
  };

  const listUserBots = async () => {
    // const result = await gqlRequest<any>(GET_BOTS_LIST_QUERY, { id: "user-1" });
    // return result.getBotsList;
    return mockBots;
  };

  return { createBot, readBot, updateBot, deleteBot, listBot, listUserBots };
}
