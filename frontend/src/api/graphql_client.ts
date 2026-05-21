// lib/graphql_client.ts
"use server";

import { GraphQLClient, RequestDocument } from "graphql-request";
import { ACCESS_TOKEN, env_api } from "./consts";
import { cookies } from "next/headers";

// Инициализация клиента для обычных JSON запросов
const client = new GraphQLClient(env_api ?? "");

/**
 * Обычный GraphQL запрос (JSON)
 */
export async function gqlRequest<T = any>(
    document: RequestDocument,
    variables?: Record<string, any>,
    required: boolean = false,
): Promise<T> {

    console.log("API: ", process.env.NEXT_PUBLIC_API_URL)
    if (required) {
        const cookieStore = await cookies();
        const token = cookieStore.get(ACCESS_TOKEN);

        if (!token) throw new Error("No Access Token");

        client.setHeader("Authorization", `Bearer ${token.value}`);
    }

    console.log(100000)
    try {
        return await client.request<T>(document, variables);
    } catch (error: any) {
        // Здесь можно добавить обработку 401 для логаута
        throw error;
    }
}

/**
 * GraphQL запрос с загрузкой файла (Multipart/form-data)
 * Реализовано через fetch, так как graphql-request не поддерживает upload scalar нативно в Node.js среде без сложных полифилов.
 */
export async function gqlUpload<T = any>(
    query: string,
    variables: Record<string, any>,
    file: File,
    fileKey: string = "image",
): Promise<T> {
    const cookieStore = await cookies();
    const token = cookieStore.get(ACCESS_TOKEN);

    if (!token) throw new Error("No Access Token");

    // 1. Формируем тело запроса по спецификации GraphQL Multipart Request Spec
    const operations = JSON.stringify({
        query,
        variables: {
            ...variables,
            [fileKey]: null, // Файл заменяется на null в JSON части
        },
    });

    const map = JSON.stringify({
        [fileKey]: [`variables.${fileKey}`],
    });

    const formData = new FormData();
    formData.append("operations", operations);
    formData.append("map", map);
    formData.append(fileKey, file);

    // 2. Отправляем через fetch
    // Важно: НЕ устанавливайте Content-Type вручную, браузер/node сам добавит boundary
    const response = await fetch(env_api ?? "", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token.value}`,
        },
        body: formData,
    });

    const result = await response.json();

    if (result.errors) {
        console.error("GraphQL Upload Errors:", result.errors);
        throw new Error(result.errors[0].message || "Upload failed");
    }

    return result.data as T;
}

export async function clearCookie() {
    const cookieStore = await cookies();
    const token = cookieStore.get(ACCESS_TOKEN);

    if (token) cookieStore.delete(ACCESS_TOKEN)
}
