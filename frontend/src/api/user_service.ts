import { gqlRequest, gqlUpload } from "./graphql_client";
import {
    GET_USER_QUERY,
    EDIT_USER_MUTATION,
    DELETE_USER_MUTATION,
    UPLOAD_USER_AVATAR_MUTATION,
} from "./queries";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "./consts";
interface UserFields {
    username?: string;
    password?: string;
    email?: string;
    avatar?: File | string | null;
    description?: string;
}

export default function useUserService() {
    const readUser = async (id: string) => {
        const result = await gqlRequest<any>(GET_USER_QUERY, { id }, true);
        console.log(result);
        return result.getUser;
    };

    const updateUser = async (data: {
        username: string;
        email: string;
        description: string;
        avatarFile?: File | null;
    }) => {
        // 1. Обновляем текстовые данные (JSON запрос)
        const result = await gqlRequest(EDIT_USER_MUTATION, {
            fields: {
                username: data.username,
                email: data.email,
                description: data.description,
            },
            
        }, true);

        // 2. Если есть файл, загружаем его (Multipart запрос)
        if (data.avatarFile && data.avatarFile instanceof File) {
            try {
                await gqlUpload(
                    UPLOAD_USER_AVATAR_MUTATION,
                    {}, // Другие переменные, если есть
                    data.avatarFile,
                    'image' // Ключ переменной в мутации ($image: Upload!)
                );
            } catch (error) {
                console.error("Avatar upload failed", error);
                // Решите, что делать: откатить изменения пользователя или просто сообщить об ошибке аватара
                throw new Error("Failed to upload avatar");
            }
        }

        return result.editUser;
    };

    const deleteUser = async () => {
        const result = await gqlRequest<any>(DELETE_USER_MUTATION, {
            id: "user-1",
        }, true);
        localStorage.removeItem(ACCESS_TOKEN);
        localStorage.removeItem(REFRESH_TOKEN);
        localStorage.removeItem("userID");
        localStorage.removeItem("username");
        localStorage.removeItem("avatarUrl");
        return result.deleteUser;
    };

    return { readUser, updateUser, deleteUser };
}
