import apiClient from "./apiClient";

type SignUpRequest = {
	email: string;
	password: string;
	name: string;
};

type SignUpResponse = {
	accessToken: string;
};

export const signUp = async (
	params: SignUpRequest,
): Promise<SignUpResponse> => {
	const response = await apiClient.post("/auth/sign-up", params);

	return response.data;
};
