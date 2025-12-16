import { ActivityIndicator, StyleSheet, View } from "react-native";
import WebView from "react-native-webview";

const PolicyScreen = () => {
	const url =
		"https://spice-quilt-d56.notion.site/2a6a1b65dae181afa534c3a268cf61e8?pvs=73";

	return (
		<View style={{ flex: 1, paddingHorizontal: 25 }}>
			<WebView
				source={{ uri: url }}
				startInLoadingState={true}
				renderLoading={() => (
					<View style={styles.loadingOverlay}>
						<ActivityIndicator size="large" color="#8ACCDB" />
					</View>
				)}
			/>
		</View>
	);
};

const styles = StyleSheet.create({
	loadingOverlay: {
		position: "absolute",
		inset: 0,
		justifyContent: "center",
		alignItems: "center",
	},
});

export default PolicyScreen;
