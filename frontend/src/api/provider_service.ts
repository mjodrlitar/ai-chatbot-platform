import { gqlRequest } from "./graphql_client";
import { ADD_PROVIDER_MUTATION, GET_PROVIDER_LIST_QUERY } from "./queries";

export default function useProvidersService() {
    async function getProvidersList(userId: string) {
        const response = await gqlRequest(GET_PROVIDER_LIST_QUERY, { userId }, true);

        return response.getProviderList;
    }

    async function addProvider() {
        const response = await gqlRequest(ADD_PROVIDER_MUTATION, {}, true);

        return response;
    }

    return { getProvidersList, addProvider };
}
