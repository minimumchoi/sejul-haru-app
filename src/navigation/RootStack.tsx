import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable } from "react-native";
import Menu from "../common/assets/menu.svg";
import AuthCheckScreen from "../domain/auth/screens/AuthCheckScreen";
import SignInScreen from "../domain/auth/screens/SignInScreen";
import SignUpScreen from "../domain/auth/screens/SignUpScreen";
import CreateDiaryScreen from "../domain/diary/screens/CreateDiaryScreen";
import DiaryDetailScreen from "../domain/diary/screens/DiaryDetailScreen";
import HomeScreen from "../domain/diary/screens/HomeScreen";
import TimelineScreen from "../domain/diary/screens/TimelineScreen";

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
				options={({ navigation }) => ({
					headerBackVisible: false,
					headerRight: () => (
						<Pressable
							onPress={() => navigation.push("Timeline")}
							style={{
								width: 30,
								height: 30,
							}}
						>
							<Menu width={30} height={30} />
						</Pressable>
					),
				})}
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
