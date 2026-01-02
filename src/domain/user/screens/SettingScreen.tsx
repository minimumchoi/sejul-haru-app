import notifee, { AuthorizationStatus } from "@notifee/react-native";
import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import DatePicker from "react-native-date-picker";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { notification } from "../../../common/libs/notification";
import {
	clearNotificationTime,
	getNotificationTime,
	setNotificationTime,
} from "../../../common/libs/notificationTime";
import { formatTime } from "../../../common/utils/formatTime";
import SettingItem from "../components/SettingItem";
import SettingItemWrapper from "../components/SettingItemWrapper";

const DEFAULT_NOTIFICATION_TIME = () => {
	const date = new Date();
	date.setHours(21, 0, 0, 0);
	return date;
};

const SettingScreen = () => {
	const [isNotificationEnabled, setIsNotificationEnabled] =
		useState<boolean>(false);
	const [open, setOpen] = useState<boolean>(false);
	const [selectedNotificationTime, setSelectedNotificationTime] =
		useState<Date>(DEFAULT_NOTIFICATION_TIME);
	const navigation = useAppNavigation();

	useEffect(() => {
		const initNotificationEnabled = async () => {
			const permission = await notification.getPermissionStatus();

			if (permission !== AuthorizationStatus.AUTHORIZED) {
				setIsNotificationEnabled(false);
				return;
			}

			const hasTrigger = await notification.hasScheduledDiaryNotification();

			setIsNotificationEnabled(hasTrigger);
		};

		initNotificationEnabled();
	}, []);

	useEffect(() => {
		const restoreNotificationTime = async () => {
			const time = await getNotificationTime();

			if (time && isNotificationEnabled) {
				setSelectedNotificationTime(time);
			}
		};

		restoreNotificationTime();
	}, [isNotificationEnabled]);

	const { period, hour, minute } = useMemo(() => {
		return formatTime(
			selectedNotificationTime.getHours(),
			selectedNotificationTime.getMinutes(),
		);
	}, [selectedNotificationTime]);

	const handlePressAccount = () => {
		navigation.push("AccountSetting");
	};
	const handlePressPolicy = () => {
		navigation.push("Policy");
	};

	const handleToggleNotification = async () => {
		if (!isNotificationEnabled) {
			const status = await notification.getPermissionStatus();

			if (status === AuthorizationStatus.NOT_DETERMINED) {
				const result = await notifee.requestPermission();
				if (result.authorizationStatus !== AuthorizationStatus.AUTHORIZED) {
					return;
				}
			}

			if (status === AuthorizationStatus.DENIED) {
				await notifee.openNotificationSettings();
				return;
			}

			await notification.scheduleDailyDiaryNotification(
				selectedNotificationTime,
			);
			setIsNotificationEnabled(true);
		} else {
			setIsNotificationEnabled(false);
			setSelectedNotificationTime(DEFAULT_NOTIFICATION_TIME);

			await notification.cancelDailyDiaryNotification();
			await clearNotificationTime();
		}
	};

	return (
		<View style={styles.container}>
			<SettingItemWrapper>
				<SettingItem
					icon={"profile"}
					subtitle="프로필 및 개인정보 관리"
					onPress={handlePressAccount}
					iconColor="#8ACCDB"
				>
					<Text style={styles.titleText}>계정 정보 수정</Text>
				</SettingItem>
			</SettingItemWrapper>

			<SettingItemWrapper>
				<SettingItem subtitle="설정한 시간에 매일 알림이 울립니다">
					<Text style={styles.titleText}>일기 알림</Text>
					<Pressable
						onPress={handleToggleNotification}
						style={[styles.toggle, isNotificationEnabled && styles.toggleOn]}
					>
						<View
							style={[
								styles.toggleIndicator,
								isNotificationEnabled && styles.toggleIndicatorOn,
							]}
						></View>
					</Pressable>
				</SettingItem>
				{isNotificationEnabled && (
					<SettingItem
						onPress={() => {
							setOpen(true);
						}}
					>
						<Text style={styles.titleText}>알림 시간</Text>
						<Text style={styles.timeText}>{`${period} ${hour}:${minute}`}</Text>
						<DatePicker
							modal
							title={null}
							confirmText="확인"
							cancelText="취소"
							dividerColor="#8ACCDB"
							open={open}
							date={selectedNotificationTime}
							mode="time"
							locale="ko-KR"
							onConfirm={async (date) => {
								setOpen(false);
								setSelectedNotificationTime(date);
								await setNotificationTime(date);

								if (isNotificationEnabled) {
									await notification.cancelDailyDiaryNotification();
									await notification.scheduleDailyDiaryNotification(date);
								}
							}}
							onCancel={() => {
								setOpen(false);
							}}
						/>
					</SettingItem>
				)}
			</SettingItemWrapper>

			<SettingItemWrapper>
				<SettingItem
					icon={"document"}
					subtitle="개인정보 처리방침 및 이용약관"
					onPress={handlePressPolicy}
					iconColor="#8ACCDB"
				>
					<Text style={styles.titleText}>약관 및 정책</Text>
				</SettingItem>
				<SettingItem icon={"info"} subtitle="버전 1.0.0" iconColor="#8ACCDB">
					<Text style={styles.titleText}>앱 정보</Text>
				</SettingItem>
			</SettingItemWrapper>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		paddingTop: 20,
		paddingHorizontal: 35,
		backgroundColor: "#FAFAFA",
		flex: 1,
		gap: 35,
	},
	titleText: {
		fontSize: 16,
		fontWeight: "500",
	},
	timeText: {
		fontSize: 16,
		fontWeight: "500",
		color: "#424242ff",
	},
	toggle: {
		width: 36,
		height: 20,
		borderRadius: 10,
		padding: 2,
		justifyContent: "center",
		backgroundColor: "#E5E5EA",
	},
	toggleOn: {
		backgroundColor: "#8ACCDB",
	},
	toggleIndicator: {
		width: 16,
		height: 16,
		borderRadius: 8,
		backgroundColor: "#FFFFFF",
	},
	toggleIndicatorOn: {
		alignSelf: "flex-end",
	},
});

export default SettingScreen;
