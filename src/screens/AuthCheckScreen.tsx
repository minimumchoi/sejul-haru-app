import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import apiClient from "../api/apiClient";
import { useAppNavigation } from "../hooks/useAppNavigation";
import { showToast } from "../libs/toast";
import { getToken } from "../libs/token";
import useGetMyUserData from "../queries/useGetMyUserData";
import { useUserStore } from "../stores/userStore";

const AuthCheckScreen = () => {
	const navigation = useAppNavigation();
	const setUser = useUserStore((state) => state.setUser);

	const { mutateAsync: getMyUserData } = useGetMyUserData();

	useEffect(() => {
		const checkAuth = async () => {
			const token = await getToken();

			if (!token) {
				navigation.reset({
					index: 0,
					routes: [{ name: "SignUp" }],
				});
				return;
			}

			apiClient.setToken(token);

			const userData = await getMyUserData();

			if (userData) {
				setUser(userData);

				showToast(
					`${userData.name}님 오늘 하루는 어떠셨나요? 🍀`,

					"success",
				);

				navigation.reset({
					index: 0,
					routes: [{ name: "Home" }],
				});
			} else {
				navigation.reset({
					index: 0,
					routes: [{ name: "SignUp" }],
				});
			}
		};

		checkAuth();
	}, [navigation, getMyUserData, setUser]);

	return (
		<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
			<ActivityIndicator size="large" />
		</View>
	);
};

export default AuthCheckScreen;
