import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "../../../common/components/Icon";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import apiClient from "../../../common/libs/apiClient";
import { showToast } from "../../../common/libs/toast";
import { clearToken } from "../../../common/libs/token";
import SettingItem from "../components/SettingItem";
import SettingItemWrapper from "../components/SettingItemWrapper";
import useDeleteMyUserData from "../queries/useDeleteMyUserData";
import { useUserStore } from "../stores/userStore";

const AccountSettingScreen = () => {
	const navigation = useAppNavigation();
	const { user, clearUser } = useUserStore();

	const resetAuth = async () => {
		await clearToken();
		apiClient.clearToken();

		clearUser();
	};

	const { mutate: _deleteMyUserData, isPending: isDeleteUserPending } =
		useDeleteMyUserData({
			onSuccess: async () => {
				showToast("회원 탈퇴 처리 되었습니다", "success");
				await resetAuth();
				navigation.reset({
					index: 0,
					routes: [{ name: "AuthCheck" }],
				});
			},
			onError: () => {
				showToast("회원 탈퇴에 실패하였습니다. 다시 시도해 주세요", "error");
			},
		});

	const handlePressEditName = () => {
		navigation.push("EditUserName");
	};
	const handlePressEditPassword = () => {
		navigation.push("EditUserPassword");
	};

	const handlePressSignOut = () => {
		Alert.alert(
			"로그아웃",
			"로그아웃 하시겠습니까?",
			[
				{ text: "취소", style: "cancel" },
				{
					text: "확인",
					onPress: async () => {
						await resetAuth();
						navigation.reset({
							index: 0,
							routes: [{ name: "AuthCheck" }],
						});
					},
					style: "destructive",
				},
			],
			{
				cancelable: true,
			},
		);
	};

	const handlePressDeleteAccount = () => {
		if (isDeleteUserPending) return;

		Alert.alert(
			"회원 탈퇴",
			"탈퇴하시면 일기를 복구할 수 없습니다. 탈퇴하시겠습니까?",
			[
				{ text: "취소", style: "cancel" },
				{
					text: "확인",
					onPress: () => {
						_deleteMyUserData();
					},
					style: "destructive",
				},
			],
			{
				cancelable: true,
			},
		);
	};

	if (!user) {
		return (
			<View style={styles.loadingOverlay}>
				<ActivityIndicator size="large" color="#8ACCDB" />
			</View>
		);
	}

	return (
		<SafeAreaView
			style={{ flex: 1, backgroundColor: "#FAFAFA" }}
			edges={["bottom"]}
		>
			<View style={styles.container}>
				<SettingItemWrapper>
					<SettingItem subtitle={user.email} onPress={handlePressEditName}>
						<View style={styles.nameContainer}>
							<Text style={styles.nameText}>{user.name}</Text>
							<Icon name="create" size={19} color="#605F5F" />
						</View>
					</SettingItem>
				</SettingItemWrapper>
				<SettingItemWrapper>
					<SettingItem onPress={handlePressEditPassword}>
						<Text style={styles.accountEditText}>비밀번호 변경</Text>
					</SettingItem>
					<SettingItem onPress={handlePressSignOut}>
						<Text style={styles.accountEditText}>로그아웃</Text>
					</SettingItem>
					<SettingItem onPress={handlePressDeleteAccount}>
						<Text style={[styles.accountEditText, styles.textRed]}>
							회원 탈퇴
						</Text>
					</SettingItem>
				</SettingItemWrapper>
			</View>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	loadingOverlay: {
		position: "absolute",
		inset: 0,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#FAFAFA",
	},
	container: {
		paddingTop: 20,
		paddingHorizontal: 35,
		backgroundColor: "#FAFAFA",
		flex: 1,
		gap: 35,
	},
	nameContainer: { flexDirection: "row", alignItems: "center", gap: 5 },
	nameText: {
		fontSize: 19,
		fontWeight: "500",
	},
	accountEditText: {
		fontSize: 16,
		fontWeight: "500",
	},

	textRed: { color: "#FF383C" },
});

export default AccountSettingScreen;
