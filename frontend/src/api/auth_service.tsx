import { gqlRequest } from "./graphql_client";
import {
  LOGIN_USER_MUTATION,
  REGISTER_USER_MUTATION,
  EDIT_USER_MUTATION,
} from "./queries";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "./consts";

export function useAuth() {
  const login = async (email: string, password: string) => {
    // const result = await gqlRequest<any>(LOGIN_USER_MUTATION, {
    //   email,
    //   password,
    // });
    // if (!result.loginUser?.token) throw new Error("No token in response");
    // localStorage.setItem(ACCESS_TOKEN, result.loginUser.token);
    // localStorage.setItem("userID", result.loginUser.user.id);
    // localStorage.setItem("username", result.loginUser.user.username);
    // localStorage.setItem("avatarUrl", result.loginUser.user.avatarURL ?? "");
    // return 200;
    // TODO: replace with mock function
    localStorage.setItem(ACCESS_TOKEN, "mock_token");
    localStorage.setItem("userID", "user-1");
    localStorage.setItem("username", "demo_user");
    localStorage.setItem("avatarUrl", "https://via.placeholder.com/100");
    return 200;
  };

  const register = async (username: string, email: string, password: string) => {
    // const result = await gqlRequest<any>(REGISTER_USER_MUTATION, {
    //   username,
    //   email,
    //   password,
    // });
    // if (result.registerUser) {
    //   return "Успешно";
    // } else {
    //   throw new Error("Registration failed");
    // }
    // TODO: replace with mock function
    return "Успешно";
  };

  return { login, register };
}
