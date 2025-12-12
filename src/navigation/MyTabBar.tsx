import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { PlatformPressable } from "@react-navigation/elements";
import { StyleSheet, Text, View } from "react-native";

function MyTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
	return (
		<View style={styles.tabBar}>
			{state.routes.map((route, index) => {
				const { options } = descriptors[route.key];
				const label = options.title;

				const isFocused = state.index === index;

				const onPress = () => {
					const event = navigation.emit({
						type: "tabPress",
						target: route.key,
						canPreventDefault: true,
					});

					if (!isFocused && !event.defaultPrevented) {
						navigation.navigate(route.name);
					}
				};

				return (
					<PlatformPressable
						onPress={onPress}
						style={styles.tabButton}
						key={route.name}
					>
						{!!options.tabBarIcon &&
							options.tabBarIcon({
								focused: isFocused,
								color: isFocused ? "#8ACCDB" : "#000000",
								size: 24,
							})}
						<Text
							style={{
								color: isFocused ? "#8ACCDB" : "#000000",
								fontWeight: isFocused ? "700" : "normal",
							}}
						>
							{label}
						</Text>
					</PlatformPressable>
				);
			})}
		</View>
	);
}

const styles = StyleSheet.create({
	tabBar: {
		flexDirection: "row",
		backgroundColor: "#ffffff",
		borderTopWidth: 1,
		borderTopColor: "#e0e0e0",
		paddingBottom: 8,
		paddingTop: 8,
	},
	tabButton: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		paddingVertical: 15,
	},
});

export default MyTabBar;
