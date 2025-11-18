import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "accessToken";

export const setToken = async (token: string): Promise<boolean> => {
	try {
		await AsyncStorage.setItem(TOKEN_KEY, token);
		return true;
	} catch (error) {
		console.error("setToken failed", error);
		return false;
	}
};

export const getToken = async (): Promise<string | null> => {
	try {
		const token = await AsyncStorage.getItem(TOKEN_KEY);
		return token;
	} catch (error) {
		console.error("getToken failed", error);
		return null;
	}
};

export const clearToken = async (): Promise<boolean> => {
	try {
		await AsyncStorage.removeItem(TOKEN_KEY);
		return true;
	} catch (error) {
		console.error("clearToken failed", error);
		return false;
	}
};
