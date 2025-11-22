import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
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
import { signUp } from "../api/auth";
import { getMyUserData } from "../api/users";
import Button from "../components/common/Button";
import type { SignUpFormData } from "../forms/SignUpForm";
import SignUpForm from "../forms/SignUpForm";
import { useAppNavigation } from "../hooks/useAppNavigation";
import { showToast } from "../libs/toast";
import { setToken } from "../libs/token";
import { useUserStore } from "../stores/userStore";

const SignUpScreen = () => {
	const navigation = useAppNavigation();

	const methods = useForm<SignUpFormData>({
		resolver: zodResolver(SignUpForm.schema),
		defaultValues: SignUpForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit, setError } = methods;

	const setUser = useUserStore((state) => state.setUser);

	const { mutate: _signUp, isPending } = useMutation({
		mutationFn: async ({
			email,
			password,
			nickName,
		}: {
			email: string;
			password: string;
			nickName: string;
		}) => {
			const { accessToken } = await signUp({ email, password, name: nickName });

			const saved = await setToken(accessToken);
			if (!saved) {
				throw new Error("TOKEN_SAVE_FAILED");
			}
			apiClient.setToken(accessToken);
			const userData = await getMyUserData();

			if (!userData) {
				throw new Error("USER_DATA_FAILED");
			}
			return userData;
		},
		onSuccess: (userData) => {
			setUser(userData);
			navigation.navigate("Home");
		},
		onError: (err) => {
			if (err instanceof Error) {
				if (err.message === "TOKEN_SAVE_FAILED") {
					navigation.navigate("SignIn");
					return;
				}
				if (err.message === "USER_DATA_FAILED") {
					showToast(
						"사용자 정보를 가져올 수 없습니다. 다시 시도해주세요.",
						"error",
					);
					return;
				}
			}
			if (axios.isAxiosError(err)) {
				if (err.response?.status === 409) {
					setError("email", {
						type: "manual",
						message: "이미 사용 중인 이메일입니다.",
					});
					return;
				}
			}
			showToast("네트워크 오류 입니다 다시 시도해 주세요.", "error");
		},
	});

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
								onPress={handleSubmit((data) => {
									_signUp(data);
								})}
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
