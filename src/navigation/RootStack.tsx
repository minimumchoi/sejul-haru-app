import { useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useQuery } from "@tanstack/react-query";
import apiClient from "../api/apiClient";
import { getMyUserData } from "../api/users";
import { getToken } from "../libs/token";
import HomeScreen from "../screens/HomeScreen";
import SignInScreen from "../screens/SignInScreen";
import SignUpScreen from "../screens/SignUpScreen";
import { useUserStore } from "../stores/userStore";
import useGetMyUserData from "../queries/useGetMyUserData";

export type RootStackParamList = {
	Home: undefined;
	SignIn: undefined;
	SignUp: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootStack = () => {
	const setUser = useUserStore((state) => state.setUser);

	const {
		data: user,
		isLoading,
		isSuccess,
	} = useQuery({
		queryKey: ["user"],
		queryFn: async () => {
			const token = await getToken();
			if (!token) return null;
			apiClient.setToken(token);
			try {
				const userData = await getMyUserData();
				if (!userData) {
					return null;
				}
				setUser(userData);
				return userData;
			} catch {
				return null;
			}
		},
		retry: false,
		staleTime: Infinity,
	});

	useEffect(() => {
		if (user) {
			setUser(user);
		}
	}, [setUser, user]);

	if (isLoading) {
		return;
	}

	return (
		<Stack.Navigator
			initialRouteName={isSuccess && user ? "Home" : "SignUp"}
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
