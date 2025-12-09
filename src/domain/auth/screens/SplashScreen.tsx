import { StyleSheet, Text, View } from "react-native";
import Icon from "../../../common/components/Icon";

const SplashScreen = () => {
	return (
		<View style={styles.container}>
			<View style={styles.logoWrapper}>
				<Icon name="logo" color="#ffffff" size={140}></Icon>
				<Text style={styles.text}>세줄 하루</Text>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	logoWrapper: {
		justifyContent: "center",
		alignItems: "center",
		paddingBottom: 90,
	},
	text: {
		fontSize: 33,
		fontWeight: "bold",
		color: "#45907cff",
		marginTop: 30,
	},
});

export default SplashScreen;
