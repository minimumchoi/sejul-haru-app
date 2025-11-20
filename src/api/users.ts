import apiClient from "./apiClient";

type GetUserResponse = {
	id: string;
	email: string;
	name: string;
	createdAt: string;
	updatedAt: string;
};

export const getMyUserData = async (): Promise<GetUserResponse | null> => {
	try {
		const response = await apiClient.get("/users/me");
		return response.data;
	} catch {
		return null;
	}
};
