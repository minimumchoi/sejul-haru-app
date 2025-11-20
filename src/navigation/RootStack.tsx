import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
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
	const [isSignIn, setIsSignIn] = useState<boolean | null>(false);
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

	// 스플래시 화면을 대체하기 위해 임시로 만든 ActivityIndicator 입니다
	if (isSignIn === null) {
		return (
			<View style={styles.loadingContainer}>
				<ActivityIndicator size="large" color="#00D09E" />
			</View>
		);
	}

	return (
		<Stack.Navigator
			screenOptions={{ headerShown: false }}
			initialRouteName={isSignIn ? "Home" : "SignUp"}
		>
			{isSignIn ? (
				<Stack.Screen name="Home" component={HomeScreen} />
			) : (
				<>
					<Stack.Screen name="SignIn" component={SignInScreen} />
					<Stack.Screen name="SignUp" component={SignUpScreen} />
				</>
			)}
		</Stack.Navigator>
	);
};

const styles = StyleSheet.create({
	loadingContainer: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
});

export default RootStack;
