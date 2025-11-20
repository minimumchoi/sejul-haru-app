import apiClient from "./apiClient";

type SignUpRequest = {
	email: string;
	password: string;
	name: string;
};

type SignUpResponse = {
	accessToken: string;
};

type SignInRequest = {
	email: string;
	password: string;
};

type SignInResponse = {
	accessToken: string;
};

export const signUp = async (
	params: SignUpRequest,
): Promise<SignUpResponse> => {
	const response = await apiClient.post("/auth/sign-up", params);

	return response.data;
};

export const signIn = async (
	params: SignInRequest,
): Promise<SignInResponse> => {
	const response = await apiClient.post("/auth/sign-in", params);

	return response.data;
};
