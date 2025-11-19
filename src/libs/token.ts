import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "accessToken";

export const setToken = async (token: string): Promise<boolean> => {
	try {
		await AsyncStorage.setItem(TOKEN_KEY, token);
		return true;
	} catch {
		return false;
	}
};

export const getToken = async (): Promise<string | null> => {
	try {
		const token = await AsyncStorage.getItem(TOKEN_KEY);
		return token;
	} catch {
		return null;
	}
};

export const clearToken = async (): Promise<boolean> => {
	try {
		await AsyncStorage.removeItem(TOKEN_KEY);
		return true;
	} catch {
		return false;
	}
};
