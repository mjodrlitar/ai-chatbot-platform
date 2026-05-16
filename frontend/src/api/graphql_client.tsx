import { GraphQLClient, RequestDocument } from "graphql-request";
import { getValidAccessToken, logoutApi } from "./token_service";
import { env_api } from "./consts";

const client = new GraphQLClient(env_api ?? "");

/**
 * Выполняет GraphQL запрос с автоматическим добавлением токена.
 * При получении 401 вызывает logoutApi.
 */
export async function gqlRequest<T = any>(
	document: RequestDocument,
	variables?: Record<string, any>
): Promise<T> {
	const token = await getValidAccessToken();
	console.log(token)
	
	client.setHeader("Authorization", `Bearer ${token}`);
	try {
		return await client.request<T>(document, variables);
	} catch (error: any) {
		if (error.response?.status === 401) {
			await logoutApi();
		}
		throw error;
	}
}
