/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar, useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import RootStack from "./navigation/RootStack";

import notifee from "@notifee/react-native";
import { useEffect } from "react";

function App() {
	const isDarkMode = useColorScheme() === "dark";
	const queryClient = new QueryClient();

	useEffect(() => {
		const initNotificationChannel = async () => {
			await notifee.createChannel({
				id: "default",
				name: "Default Notifications",
				importance: 4,
			});
		};

		initNotificationChannel();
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
