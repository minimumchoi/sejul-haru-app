import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import apiClient from "../api/apiClient";
import { getToken } from "../libs/token";
import { useAppNavigation } from "../hooks/useAppNavigation";
import { useUserStore } from "../stores/userStore";
import { showToast } from "../libs/toast";
import useGetMyUserData from "../queries/useGetMyUserData";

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

				showToast("환영합니다🍀", "success"); // TODO: 하루를 정리하러 들어온 거니까 어울리는 문구 고민해보기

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
