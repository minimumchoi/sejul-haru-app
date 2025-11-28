import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthCheckScreen from "../domain/auth/screens/AuthCheckScreen";
import SignInScreen from "../domain/auth/screens/SignInScreen";
import SignUpScreen from "../domain/auth/screens/SignUpScreen";
import CreateDiaryScreen from "../domain/diary/screens/CreateDiaryScreen";
import HomeScreen from "../domain/diary/screens/HomeScreen";

export type RootStackParamList = {
	AuthCheck: undefined;
	Home: undefined;
	SignIn: undefined;
	SignUp: undefined;
	CreateDiary: {
		dateStr: string;
	};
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
			<Stack.Screen
				name="CreateDiary"
				component={CreateDiaryScreen}
				options={({ route }) => ({
					headerTitleAlign: "center",
					title: route.params.dateStr,
				})}
			/>
		</Stack.Navigator>
	);
};

export default RootStack;
