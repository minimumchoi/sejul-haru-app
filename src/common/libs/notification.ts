import notifee, { RepeatFrequency, TriggerType } from "@notifee/react-native";

const DAILY_DIARY_NOTIFICATION_ID = "daily-diary";

export const notification = {
	async getPermissionStatus() {
		const settings = await notifee.getNotificationSettings();
		return settings.authorizationStatus;
	},

	async scheduleDailyDiaryNotification(date: Date) {
		const triggerDate = new Date(date);

		if (triggerDate.getTime() <= Date.now()) {
			triggerDate.setDate(triggerDate.getDate() + 1);
		}

		await notifee.createTriggerNotification(
			{
				id: DAILY_DIARY_NOTIFICATION_ID,
				title: "오늘의 일기를 써볼까요?",
				body: "하루를 세줄로 기록해보세요 ✍️",
				android: {
					channelId: "sejulharu",
				},
			},
			{
				type: TriggerType.TIMESTAMP,
				timestamp: triggerDate.getTime(),
				repeatFrequency: RepeatFrequency.DAILY,
			},
		);
	},

	async cancelDailyDiaryNotification() {
		await notifee.cancelNotification(DAILY_DIARY_NOTIFICATION_ID);
	},

	async hasScheduledDiaryNotification() {
		const triggers = await notifee.getTriggerNotifications();
		return triggers.some(
			({ notification }) => notification.id === DAILY_DIARY_NOTIFICATION_ID,
		);
	},
};
