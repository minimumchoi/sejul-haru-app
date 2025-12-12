import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import apiClient from "../../../common/libs/apiClient";
import { showToast } from "../../../common/libs/toast";
import { clearToken, getToken } from "../../../common/libs/token";
import useGetMyUserData from "../../user/queries/useGetMyUserData";
import { useUserStore } from "../../user/stores/userStore";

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

			try {
				const userData = await getMyUserData();

				setUser(userData);

				showToast(`${userData.name}님 오늘 하루는 어떠셨나요? 🍀`, "success");

				navigation.reset({
					index: 0,
					routes: [{ name: "BottomNav" }],
				});
			} catch {
				showToast("인증 정보가 만료되었습니다.", "error");
				await clearToken();
				apiClient.clearToken();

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
