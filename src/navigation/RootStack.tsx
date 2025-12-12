import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthCheckScreen from "../domain/auth/screens/AuthCheckScreen";
import SignInScreen from "../domain/auth/screens/SignInScreen";
import SignUpScreen from "../domain/auth/screens/SignUpScreen";
import CreateDiaryScreen from "../domain/diary/screens/CreateDiaryScreen";
import DiaryDetailScreen from "../domain/diary/screens/DiaryDetailScreen";
import TimelineScreen from "../domain/diary/screens/TimelineScreen";
import PolicyScreen from "../domain/user/screens/PolicyScreen";
import MyTabs from "./MyTabs";

export type RootStackParamList = {
	AuthCheck: undefined;
	Home: undefined;
	SignIn: undefined;
	SignUp: undefined;
	CreateDiary: {
		dateStr: string;
	};
	Timeline: undefined;
	Diary: {
		dateStr: string;
		id: number;
		title: string;
		content: string;
		date: number;
	};
	Policy: undefined;
	BottomNav: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootStack = () => {
	return (
		<Stack.Navigator
			initialRouteName="AuthCheck"
			screenOptions={{
				contentStyle: { backgroundColor: "#ffffff" },
				headerShadowVisible: false,
				title: "",
				headerBackButtonDisplayMode: "minimal",
			}}
		>
			<Stack.Screen
				name="BottomNav"
				component={MyTabs}
				options={{ headerShown: false }}
			/>
			<Stack.Screen
				name="AuthCheck"
				component={AuthCheckScreen}
				options={{ headerShown: false }}
			/>
			<Stack.Screen name="Policy" component={PolicyScreen} />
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
			<Stack.Screen
				name="Timeline"
				component={TimelineScreen}
				options={{
					headerTitleAlign: "center",
				}}
			/>
			<Stack.Screen
				name="Diary"
				component={DiaryDetailScreen}
				options={({ route }) => ({
					headerTitleAlign: "center",
					title: route.params.dateStr,
				})}
			/>
		</Stack.Navigator>
	);
};

export default RootStack;
