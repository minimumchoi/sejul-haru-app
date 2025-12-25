import notifee, { AuthorizationStatus } from "@notifee/react-native";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { notification } from "../../../common/libs/notification";
import SettingItem from "../components/SettingItem";
import SettingItemWrapper from "../components/SettingItemWrapper";

const SettingScreen = () => {
	const [isNotificationEnabled, setIsNotificationEnabled] =
		useState<boolean>(false);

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

			await notification.scheduleDailyDiaryNotification();
			setIsNotificationEnabled(true);
		} else {
			await notification.cancelDailyDiaryNotification();
			setIsNotificationEnabled(false);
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
				<SettingItem subtitle="매일 오후 9시 마다 알림이 울립니다">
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
					<SettingItem>
						<Text style={styles.titleText}>알림 시간</Text>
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
