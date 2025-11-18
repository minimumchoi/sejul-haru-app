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
	TouchableWithoutFeedback,
	View,
} from "react-native";
import { signUp } from "../api/auth";
import Button from "../components/common/Button";
import type { SignUpFormData } from "../forms/SignUpForm";
import SignUpForm from "../forms/SignUpForm";
import { setToken } from "../libs/token";
import { useAuthStore } from "../stores/authStore";

const SignUpScreen = () => {
	const methods = useForm<SignUpFormData>({
		resolver: zodResolver(SignUpForm.schema),
		defaultValues: SignUpForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit, setError } = methods;
	const setAuthToken = useAuthStore((state) => state.setToken);

	const _signUp = async (email: string, password: string, nickName: string) => {
		try {
			const response = await signUp({
				email: email,
				password: password,
				name: nickName,
			});
			const saved = await setToken(response.accessToken);
			if (!saved) {
				// 로그인으로 이동, AsyncStorage 저장 재시도
				return;
			}
			setAuthToken(response.accessToken);
		} catch (err) {
			if (axios.isAxiosError(err)) {
				if (err?.response?.status === 409) {
					setError("email", {
						type: "manual",
						message: "이미 사용 중인 이메일입니다.",
					});
					return;
				}
			}
			console.error(err);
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
							<SignUpForm />
							<Button
								label="회원가입"
								variant="outlined"
								onPress={handleSubmit((data) => {
									_signUp(data.email, data.password, data.nickName);
								})}
							/>
							<View style={styles.bottomMessage}>
								<View>
									<Text style={styles.font}>
										이미 세줄하루 계정이 있으신가요?
									</Text>
								</View>
								<Pressable
									onPress={() => {
										// 로그인 스크린으로 이동
									}}
								>
									<Text style={[styles.font, styles.fontLogin]}>로그인</Text>
								</Pressable>
							</View>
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
