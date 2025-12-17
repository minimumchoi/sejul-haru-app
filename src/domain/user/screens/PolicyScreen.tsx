import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import WebView from "react-native-webview";

const PolicyScreen = () => {
	const url =
		"https://spice-quilt-d56.notion.site/2a6a1b65dae181afa534c3a268cf61e8?pvs=73";

	return (
		<SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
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
		</SafeAreaView>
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
