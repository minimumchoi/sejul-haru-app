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

import { GestureHandlerRootView } from "react-native-gesture-handler";

function App() {
	const isDarkMode = useColorScheme() === "dark";
	const queryClient = new QueryClient();

	useEffect(() => {
		const initNotification = async () => {
			await notifee.requestPermission();

			await notifee.createChannel({
				id: "sejulharu",
				name: "세줄하루",
				importance: 4,
			});
		};

		initNotification();
	}, []);

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<SafeAreaProvider>
				<StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
				<QueryClientProvider client={queryClient}>
					<NavigationContainer>
						<RootStack />
					</NavigationContainer>
					<Toast />
				</QueryClientProvider>
			</SafeAreaProvider>
		</GestureHandlerRootView>
	);
}

export default App;
