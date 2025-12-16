import { StyleSheet, View } from "react-native";

const SettingItemWrapper = ({ children }: { children: React.ReactNode }) => {
	return <View style={styles.itemWrapper}>{children}</View>;
};

const styles = StyleSheet.create({
	itemWrapper: {
		backgroundColor: "#ffffff",
		borderRadius: 10,
		shadowColor: "rgba(0,0,0,0.1)",
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 1,
		shadowRadius: 2,
		paddingHorizontal: 4,
	},
});
export default SettingItemWrapper;
