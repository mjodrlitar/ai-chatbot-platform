"use server";
import { gqlRequest } from "./graphql_client";
import { LOGIN_USER_MUTATION, REGISTER_USER_MUTATION } from "./queries";
import { ACCESS_TOKEN } from "./consts";
import { cookies } from "next/headers";

export const login = async (email: string, password: string) => {
    const result = await gqlRequest<any>(LOGIN_USER_MUTATION, {
        email,
        password,
    });
    console.log("LOGIN: ", result);

    if (!result.loginUser?.token) throw new Error("No token in response");
    (await cookies()).set(ACCESS_TOKEN, result.loginUser.token, {
        httpOnly: true,
        secure: true,
        maxAge: 60 * 60 * 24 * 7,
        sameSite: "lax"
    });

    return { status: 200, result };
};

export const register = async (
    username: string,
    email: string,
    password: string,
) => {
    const result = await gqlRequest<any>(REGISTER_USER_MUTATION, {
        username,
        email,
        password,
    });
    if (result.registerUser) {
        return "Успешно";
    } else {
        throw new Error("Registration failed");
    }
};
