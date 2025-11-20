import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import axios from "axios";
import { FormProvider, useForm } from "react-hook-form";
import {
	Keyboard,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	TouchableWithoutFeedback,
	View,
} from "react-native";
import { signIn } from "../api/auth";
import Button from "../components/common/Button";
import type { SignInFormData } from "../forms/SignInForm";
import SignInForm from "../forms/SignInForm";
import { setToken } from "../libs/token";
import type { RootStackParamList } from "../navigation/RootStack";
import apiClient from "../api/apiClient";
import { getMyUserData } from "../api/users";
import { useUserStore } from "../stores/userStore";

const SignInScreen = () => {
	const navigation =
		useNavigation<NativeStackNavigationProp<RootStackParamList>>();

	const methods = useForm<SignInFormData>({
		resolver: zodResolver(SignInForm.schema),
		defaultValues: SignInForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit, setError } = methods;

	const setUser = useUserStore((state) => state.setUser);

	const _signIn = async (email: string, password: string) => {
		try {
			const response = await signIn({ email: email, password: password });
			const saved = await setToken(response.accessToken);
			if (!saved) {
				//toast : 네트워크 오류 입니다 다시 시도해 주세요.
				return;
			}
			apiClient.setToken(response.accessToken);
			const userData = await getMyUserData();

			if (!userData) {
				// toast : 사용자 정보를 가져올수 없습니다 다시 시도해주세요.
				return;
			}
			setUser(userData);

			navigation.navigate("Home");
		} catch (err) {
			if (axios.isAxiosError(err)) {
				if (err?.response?.status === 401) {
					setError("root", {
						type: "manual",
						message: "이메일 또는 비밀번호가 올바르지 않습니다.",
					});
					return;
				}
			}
			//toast : 네트워크 오류 입니다 다시 시도해 주세요.
		}
	};

	return (
		<FormProvider {...methods}>
			<KeyboardAvoidingView
				behavior={Platform.OS === "ios" ? "padding" : "height"}
				style={{ flex: 1 }}
				keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
			>
				<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
					<ScrollView
						contentContainerStyle={{ flexGrow: 1 }}
						keyboardShouldPersistTaps="handled"
					>
						<View style={styles.container}>
							<SignInForm />
							<Button
								label="로그인"
								onPress={handleSubmit((data) => {
									_signIn(data.email, data.password);
								})}
							/>
						</View>
					</ScrollView>
				</TouchableWithoutFeedback>
			</KeyboardAvoidingView>
		</FormProvider>
	);
};

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 40,
		paddingTop: 200,
		flex: 1,
	},
});

export default SignInScreen;
