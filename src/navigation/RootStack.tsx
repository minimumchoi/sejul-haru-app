import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthCheckScreen from "../screens/AuthCheckScreen";
import CreateDiaryScreen from "../screens/CreateDiaryScreen";
import HomeScreen from "../screens/HomeScreen";
import SignInScreen from "../screens/SignInScreen";
import SignUpScreen from "../screens/SignUpScreen";

export type RootStackParamList = {
	AuthCheck: undefined;
	Home: undefined;
	SignIn: undefined;
	SignUp: undefined;
	PostDiary: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootStack = () => {
	return (
		<Stack.Navigator
			initialRouteName="AuthCheck"
			screenOptions={{
				contentStyle: { backgroundColor: "#ffffff" },
				headerStyle: {},
				headerShadowVisible: false,
				title: "",
				headerBackButtonDisplayMode: "minimal",
			}}
		>
			<Stack.Screen
				name="AuthCheck"
				component={AuthCheckScreen}
				options={{ headerShown: false }}
			/>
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
			<Stack.Screen name="PostDiary" component={CreateDiaryScreen} />
		</Stack.Navigator>
	);
};

export default RootStack;
