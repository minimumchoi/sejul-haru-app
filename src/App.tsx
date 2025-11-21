/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from "@react-navigation/native";
import { StatusBar, useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import RootStack from "./navigation/RootStack";

function App() {
	const isDarkMode = useColorScheme() === "dark";

	return (
		<SafeAreaProvider>
			<StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
			<NavigationContainer>
				<RootStack />
			</NavigationContainer>
			<Toast />
		</SafeAreaProvider>
	);
}

export default App;
