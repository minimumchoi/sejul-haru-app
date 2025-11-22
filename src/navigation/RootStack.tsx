import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { getMyUserData } from "../api/users";
import { getToken } from "../libs/token";
import HomeScreen from "../screens/HomeScreen";
import SignInScreen from "../screens/SignInScreen";
import SignUpScreen from "../screens/SignUpScreen";
import { useUserStore } from "../stores/userStore";

export type RootStackParamList = {
	Home: undefined;
	SignIn: undefined;
	SignUp: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootStack = () => {
	const [isSignIn, setIsSignIn] = useState<boolean | null>(null);
	const setUser = useUserStore((state) => state.setUser);

	useEffect(() => {
		const checkToken = async () => {
			try {
				const token = await getToken();
				if (!token) {
					setIsSignIn(false);
					return;
				}

				apiClient.setToken(token);

				const userData = await getMyUserData();

				if (!userData) {
					setIsSignIn(false);
					return;
				}
				setUser(userData);
				setIsSignIn(true);
			} catch {
				setIsSignIn(false);
			}
		};
		checkToken();
	}, [setUser]);

	if (isSignIn === null) {
		return;
	}

	return (
		<Stack.Navigator
			initialRouteName={isSignIn ? "Home" : "SignUp"}
			screenOptions={{
				contentStyle: { backgroundColor: "#ffffff" },
				headerStyle: {},
				headerShadowVisible: false,
				title: "",
				headerBackButtonDisplayMode: "minimal",
			}}
		>
			<Stack.Screen
				name="Home"
				component={HomeScreen}
				options={{ headerBackVisible: false }}
			/>
			<Stack.Screen name="SignIn" component={SignInScreen} />
			<Stack.Screen
				name="SignUp"
				component={SignUpScreen}
				options={{ headerShown: false }}
			/>
		</Stack.Navigator>
	);
};

export default RootStack;
