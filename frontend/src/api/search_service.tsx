import { ITag } from "@/interfaces/interfaces";
import { gqlRequest } from "./graphql_client";
import { SEARCH_BOTS_QUERY } from "./queries";
import { searchMockBots } from "@/data/mock_db";

export default function useSearchService() {
  const searchBots = async (
    url: string,
    query?: string,
    page?: number,
    pageSize?: number,
    sortBy?: number,
    method?: number,
    tags?: ITag[]
  ) => {
    const result = await gqlRequest<any>(SEARCH_BOTS_QUERY, {
      filter: query ?? "",
      pagination: {
        offset: (page ?? 0) * (pageSize ?? 20),
        limit: pageSize ?? 20,
      },
    });

    console.log("RESULT: ", result)

    return result.searchBots;
  };

  return { searchBots };
}
