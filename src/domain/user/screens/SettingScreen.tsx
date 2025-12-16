import { StyleSheet, Text, View } from "react-native";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import SettingItem from "../components/SettingItem";
import SettingItemWrapper from "../components/SettingItemWrapper";

const SettingScreen = () => {
	const navigation = useAppNavigation();

	const handlePressAccount = () => {
		// navigation.push("AccountSetting");
	};
	const handlePressPolicy = () => {
		navigation.push("Policy");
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
});

export default SettingScreen;
