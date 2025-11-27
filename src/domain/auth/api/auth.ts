import apiClient from "../../../common/libs/apiClient";

export type SignUpRequest = {
	email: string;
	password: string;
	name: string;
};

export type SignUpResponse = {
	accessToken: string;
};

export const signUp = async (
	params: SignUpRequest,
): Promise<SignUpResponse> => {
	const response = await apiClient.post("/auth/sign-up", params);

	return response.data;
};

export type SignInRequest = {
	email: string;
	password: string;
};

export type SignInResponse = {
	accessToken: string;
};

export const signIn = async (
	params: SignInRequest,
): Promise<SignInResponse> => {
	const response = await apiClient.post("/auth/sign-in", params);

	return response.data;
};
