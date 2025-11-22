import { View, Text, Pressable } from "react-native";
import { useUserStore } from "../stores/userStore";
import { clearToken } from "../libs/token";
import { useAppNavigation } from "../hooks/useAppNavigation";
import apiClient from "../api/apiClient";

const HomeScreen = () => {
	const navigation = useAppNavigation();

	const user = useUserStore((state) => state.user);

	const handlePressLogout = () => {
		apiClient.clearToken();
		clearToken();
		navigation.push("AuthCheck");
	};

	return (
		<View>
			<Text>Home</Text>
			<Text>{user?.email}</Text>
			<Text>{user?.name}</Text>
			<Text>{user?.createdAt}</Text>
			<Text>{user?.updatedAt}</Text>
			<Pressable onPress={handlePressLogout}>
				<Text>로그아웃</Text>
			</Pressable>
		</View>
	);
};

export default HomeScreen;
