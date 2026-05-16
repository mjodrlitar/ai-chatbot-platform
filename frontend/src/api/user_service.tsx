import { gqlRequest } from "./graphql_client";
import { GET_USER_QUERY, EDIT_USER_MUTATION, DELETE_USER_MUTATION } from "./queries";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "./consts";
import { mockUser, getMockUserById, updateMockUser, deleteMockUser } from "@/data/mock_db";

interface UserFields {
  username?: string;
  password?: string;
  email?: string;
  avatar?: File | string | null;
  description?: string;
}

export default function useUserService() {
  const readUser = async (id: string) => {
    const result = await gqlRequest<any>(GET_USER_QUERY, { id });
    console.log(result)
    return result.getUser;
  };

  const updateUser = async (fields: UserFields) => {
    const result = await gqlRequest<any>(EDIT_USER_MUTATION, {
      fields: {
        username: fields.username,
        email: fields.email,
        description: fields.description,
      },
    });
    localStorage.setItem("username", result.editUser.username);
    localStorage.setItem("avatarUrl", result.editUser.avatarURL ?? "");
    return result.editUser;
  };

  const deleteUser = async () => {
    const result = await gqlRequest<any>(DELETE_USER_MUTATION, { id: "user-1" });
    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(REFRESH_TOKEN);
    localStorage.removeItem("userID");
    localStorage.removeItem("username");
    localStorage.removeItem("avatarUrl");
    return result.deleteUser;
  };

  return { readUser, updateUser, deleteUser };
}
