import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Pressable } from "react-native";
import Icon from "../common/components/Icon";
import HomeScreen from "../domain/diary/screens/HomeScreen";
import SettingScreen from "../domain/user/screens/SettingScreen";
import MyTabBar from "./MyTabBar";

const Tab = createBottomTabNavigator();

function MyTabs() {
	return (
		<Tab.Navigator
			tabBar={(props) => <MyTabBar {...props} />}
			screenOptions={{
				headerShown: true,
				headerShadowVisible: false,
				headerTitle: "",
			}}
		>
			<Tab.Screen
				name="DiaryTab"
				component={HomeScreen}
				options={({ navigation }) => ({
					title: "diary",
					tabBarIcon: ({ color, size }) => (
						<Icon name="diary" color={color} size={size} />
					),
					headerRight: () => (
						<Pressable
							onPress={() => navigation.navigate("Timeline")}
							style={{ width: 35, height: 35 }}
						>
							<Icon name="menu" size={33} />
						</Pressable>
					),
					headerShown: true,
					headerShadowVisible: false,
					headerTitle: "",
					headerRightContainerStyle: {
						paddingRight: 30,
					},
				})}
			/>
			<Tab.Screen
				name="SettingTab"
				component={SettingScreen}
				options={{
					title: "setting",
					tabBarIcon: ({ color, size }) => (
						<Icon name="setting" color={color} size={size} />
					),
					headerStyle: {
						backgroundColor: "#FAFAFA",
					},
				}}
			/>
		</Tab.Navigator>
	);
}

export default MyTabs;
