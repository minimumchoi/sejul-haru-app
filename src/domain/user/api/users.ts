import apiClient from "../../../common/libs/apiClient";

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
