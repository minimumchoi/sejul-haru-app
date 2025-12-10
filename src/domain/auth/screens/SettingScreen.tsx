import { StyleSheet, View } from "react-native";
import SettingItem from "../components/SettingItem";

const SettingScreen = () => {
	const handleOnClick = () => {};

	return (
		<View style={styles.container}>
			<View style={styles.itemContainer}>
				<SettingItem
					icon={"profile"}
					title="계정 정보 수정"
					subtitle="프로필 및 개인정보 관리"
					onClick={handleOnClick}
				/>
			</View>
			<View style={styles.itemContainer}>
				<SettingItem
					icon={"document"}
					title="이용약관"
					subtitle="서비스 이용약관 및 정책"
					onClick={handleOnClick}
				/>
				<SettingItem
					icon={"info"}
					iconColor="#ffffff"
					title="앱 정보"
					subtitle="버전 1.0.0"
					onClick={handleOnClick}
				/>
			</View>
			<View style={styles.itemContainer}>
				<SettingItem
					icon={"signOut"}
					title="로그아웃"
					onClick={handleOnClick}
					textColor="#EE7000"
				/>
				<SettingItem
					icon={"trash"}
					iconColor="#ffffff"
					title="회원 탈퇴"
					onClick={handleOnClick}
					textColor="#FF383C"
				/>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 35,
		backgroundColor: "#F7F7F7",
		flex: 1,
		gap: 35,
	},
	itemContainer: {
		backgroundColor: "#ffffff",
		borderRadius: 10,
		shadowColor: "rgba(0,0,0,0.1)",
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 1,
		shadowRadius: 2,
	},
});

export default SettingScreen;
