import { gqlRequest } from "./graphql_client";
import { GET_POPULAR_TAGS_QUERY } from "./queries";
import { getMockPopularTags } from "@/data/mock_db";

export default function useTagsService() {
  const getPopularTags = async (amount: number) => {
    // const result = await gqlRequest<any>(GET_POPULAR_TAGS_QUERY, { amount });
    // return result.getTagList;
    return getMockPopularTags(amount);
  };

  return { getPopularTags };
}
