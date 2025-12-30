import { createStackNavigator } from "@react-navigation/stack";
import Icon from "../common/components/Icon";
import AuthCheckScreen from "../domain/auth/screens/AuthCheckScreen";
import SignInScreen from "../domain/auth/screens/SignInScreen";
import SignUpScreen from "../domain/auth/screens/SignUpScreen";
import CreateDiaryScreen from "../domain/diary/screens/CreateDiaryScreen";
import DiaryDetailScreen from "../domain/diary/screens/DiaryDetailScreen";
import TimelineScreen from "../domain/diary/screens/TimelineScreen";
import AccountSettingScreen from "../domain/user/screens/AccountSettingScreen";
import EditUserNameScreen from "../domain/user/screens/EditUserNameScreen";
import EditUserPasswordScreen from "../domain/user/screens/EditUserPassWordScreen";
import PolicyScreen from "../domain/user/screens/PolicyScreen";
import MyTabs from "./MyTabs";

export type RootStackParamList = {
	AuthCheck: undefined;
	Home: undefined;
	SignIn: undefined;
	SignUp: undefined;
	CreateDiary: { dateStr: string };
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
	EditUserName: undefined;
	AccountSetting: undefined;
	EditUserPassword: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const RootStack = () => {
	return (
		<Stack.Navigator
			initialRouteName="AuthCheck"
			screenOptions={{
				headerShadowVisible: false,
				cardStyle: { backgroundColor: "#ffffff" },
				gestureEnabled: true,
				headerTitle: "",
				headerBackButtonDisplayMode: "minimal",
				headerLeftContainerStyle: {
					paddingLeft: 16,
				},
				headerRightContainerStyle: {
					paddingRight: 16,
				},
				headerBackImage: () => <Icon name="arrow"></Icon>,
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
			<Stack.Screen name="EditUserName" component={EditUserNameScreen} />
			<Stack.Screen
				name="AccountSetting"
				component={AccountSettingScreen}
				options={{
					headerStyle: { backgroundColor: "#FAFAFA" },
				}}
			/>
			<Stack.Screen
				name="EditUserPassword"
				component={EditUserPasswordScreen}
			/>
			<Stack.Screen name="SignIn" component={SignInScreen} />
			<Stack.Screen name="SignUp" component={SignUpScreen} />
			<Stack.Screen
				name="CreateDiary"
				component={CreateDiaryScreen}
				options={({ route }) => ({
					headerTitleAlign: "center",
					headerTitle: route.params.dateStr,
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
					headerTitle: route.params.dateStr,
				})}
			/>
		</Stack.Navigator>
	);
};

export default RootStack;
