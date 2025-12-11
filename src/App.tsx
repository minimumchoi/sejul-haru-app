/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { StatusBar, useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { hideSplash, showSplash } from "react-native-splash-view";
import Toast from "react-native-toast-message";
import RootStack from "./navigation/RootStack";

function App() {
	const isDarkMode = useColorScheme() === "dark";
	const queryClient = new QueryClient();

	showSplash();

	useEffect(() => {
		setTimeout(() => {
			hideSplash();
		}, 2000);
	}, []);

	return (
		<SafeAreaProvider>
			<StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
			<QueryClientProvider client={queryClient}>
				<NavigationContainer>
					<RootStack />
				</NavigationContainer>
				<Toast />
			</QueryClientProvider>
		</SafeAreaProvider>
	);
}

export default App;
