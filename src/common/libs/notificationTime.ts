import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "daily-diary-notification_time";

export const setTime = async (date: Date) => {
	try {
		await AsyncStorage.setItem(TOKEN_KEY, date.toISOString());
	} catch {
		return false;
	}
};

export const getTime = async (): Promise<Date | null> => {
	try {
		const time = await AsyncStorage.getItem(TOKEN_KEY);
		return time ? new Date(time) : null;
	} catch {
		return null;
	}
};

export const clearTime = async (): Promise<boolean> => {
	try {
		await AsyncStorage.removeItem(TOKEN_KEY);
		return true;
	} catch {
		return false;
	}
};
