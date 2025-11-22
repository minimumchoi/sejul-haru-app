import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { FormProvider, useForm } from "react-hook-form";
import {
	Keyboard,
	KeyboardAvoidingView,
	Platform,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";
import apiClient from "../api/apiClient";
import { getMyUserData } from "../api/users";
import Button from "../components/common/Button";
import type { SignUpFormData } from "../forms/SignUpForm";
import SignUpForm from "../forms/SignUpForm";
import { useAppNavigation } from "../hooks/useAppNavigation";
import { showToast } from "../libs/toast";
import { setToken } from "../libs/token";
import { useUserStore } from "../stores/userStore";
import useSignUp from "../queries/useSignUp";

const SignUpScreen = () => {
	const navigation = useAppNavigation();

	const methods = useForm<SignUpFormData>({
		resolver: zodResolver(SignUpForm.schema),
		defaultValues: SignUpForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit, setError } = methods;

	const setUser = useUserStore((state) => state.setUser);

	const { mutate: _signUp, isPending } = useSignUp({
		onSuccess: async ({ accessToken }) => {
			const saved = await setToken(accessToken);

			if (!saved) {
				showToast("토큰을 저장하지 못했습니다. 다시 시도해주세요.", "error");
				return;
			}

			apiClient.setToken(accessToken);

			const userData = await getMyUserData();

			if (!userData) {
				showToast(
					"사용자 정보를 가져올 수 없습니다. 다시 시도해주세요.",
					"error",
				);
				return;
			}

			setUser(userData);

			showToast("회원가입이 완료되었습니다.", "success");

			navigation.reset({
				index: 0,
				routes: [{ name: "Home" }],
			}); // NOTE: 뒤로가기로 돌아오는 경우를 막기 위해 reset 사용
		},
		onError: (error) => {
			if (axios.isAxiosError(error) && error.response?.status === 409) {
				setError("email", {
					type: "manual",
					message: "이미 사용 중인 이메일입니다.",
				});
			} else {
				showToast("네트워크 오류입니다. 다시 시도해주세요.", "error");
			}
		},
	});

	const handlePressSignUp = async () => {
		handleSubmit(
			(data) => {
				_signUp(SignUpForm.formToRequest(data));
			},
			(errors) => console.log("validation errors:", errors), // TODO: 콘솔 지우고 에러처리 하기
		)();
	};

	return (
		<FormProvider {...methods}>
			<KeyboardAvoidingView
				behavior={Platform.OS === "ios" ? "padding" : "height"}
				style={{ flex: 1 }}
				keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
			>
				<Pressable onPress={Keyboard.dismiss}>
					<ScrollView
						contentContainerStyle={{ flexGrow: 1 }}
						keyboardShouldPersistTaps="handled"
					>
						<View style={styles.container}>
							<SignUpForm />
							<Button
								label="회원가입"
								onPress={handlePressSignUp}
								disabled={isPending}
							/>
							<View style={styles.bottomMessage}>
								<View>
									<Text style={styles.font}>
										이미 세줄하루 계정이 있으신가요?
									</Text>
								</View>
								<Pressable
									onPress={() => {
										navigation.navigate("SignIn");
									}}
								>
									<Text style={[styles.font, styles.fontLogin]}>로그인</Text>
								</Pressable>
							</View>
						</View>
					</ScrollView>
				</Pressable>
			</KeyboardAvoidingView>
		</FormProvider>
	);
};

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 40,
		paddingTop: 150,
		flex: 1,
	},
	bottomMessage: {
		marginTop: 15,
		alignSelf: "center",
		flexDirection: "row",
		gap: 5,
		alignItems: "center",
	},
	font: {
		fontSize: 14,
	},
	fontLogin: {
		color: "#00D09E",
		textDecorationLine: "underline",
		fontWeight: "bold",
	},
});

export default SignUpScreen;
