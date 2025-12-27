import AsyncStorage from "@react-native-async-storage/async-storage";

const DAILY_DIARY_NOTIFICATION_TIME_KEY = "daily-diary-notification_time";

export const setNotificationTime = async (date: Date) => {
	try {
		await AsyncStorage.setItem(
			DAILY_DIARY_NOTIFICATION_TIME_KEY,
			date.toISOString(),
		);
	} catch {
		return false;
	}
};

export const getNotificationTime = async (): Promise<Date | null> => {
	try {
		const time = await AsyncStorage.getItem(DAILY_DIARY_NOTIFICATION_TIME_KEY);
		return time ? new Date(time) : null;
	} catch {
		return null;
	}
};

export const clearNotificationTime = async (): Promise<boolean> => {
	try {
		await AsyncStorage.removeItem(DAILY_DIARY_NOTIFICATION_TIME_KEY);
		return true;
	} catch {
		return false;
	}
};
