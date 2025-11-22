import { View, Text } from "react-native";
import { useUserStore } from "../stores/userStore";

const HomeScreen = () => {
	const user = useUserStore((state) => state.user);

	return (
		<View>
			<Text>Home</Text>
			<Text>{user?.email}</Text>
			<Text>{user?.name}</Text>
			<Text>{user?.createdAt}</Text>
			<Text>{user?.updatedAt}</Text>
		</View>
	);
};

export default HomeScreen;
