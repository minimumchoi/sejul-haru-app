import apiClient from "../../common/libs/apiClient";

export type GetUserResponse = {
	id: string;
	email: string;
	name: string;
	createdAt: string;
	updatedAt: string;
};

export const getMyUserData = async (): Promise<GetUserResponse> => {
	const response = await apiClient.get("/users/me");

	return response.data;
};

export type UpdateNameVariables = {
	name: string;
};

export const updateMyUserName = async (
	params: UpdateNameVariables,
): Promise<GetUserResponse> => {
	const response = await apiClient.patch("/users/me", { name: params.name });

	return response.data;
};

export type UpdatePasswordResponse = {
	message: string;
};

export type UpdatePasswordVariables = {
	password: string;
};

export const updateMyUserPassword = async (
	params: UpdatePasswordVariables,
): Promise<UpdatePasswordResponse> => {
	const response = await apiClient.patch("/users/me/password", params.password);

	return response.data;
};

export const deleteMyUserData = async (): Promise<void> => {
	await apiClient.delete("/users/me");
};
