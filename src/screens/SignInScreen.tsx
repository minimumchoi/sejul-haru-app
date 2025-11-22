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
	View,
} from "react-native";
import apiClient from "../api/apiClient";
import { signIn } from "../api/auth";
import { getMyUserData } from "../api/users";
import Button from "../components/common/Button";
import type { SignInFormData } from "../forms/SignInForm";
import SignInForm from "../forms/SignInForm";
import { useAppNavigation } from "../hooks/useAppNavigation";
import { showToast } from "../libs/toast";
import { setToken } from "../libs/token";
import { useUserStore } from "../stores/userStore";

const SignInScreen = () => {
	const navigation = useAppNavigation();

	const methods = useForm<SignInFormData>({
		resolver: zodResolver(SignInForm.schema),
		defaultValues: SignInForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit, setError } = methods;

	const setUser = useUserStore((state) => state.setUser);

	const { mutate: _signIn, isPending } = useMutation({
		mutationFn: async ({
			email,
			password,
		}: {
			email: string;
			password: string;
		}) => {
			const { accessToken } = await signIn({ email, password });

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
					showToast("토큰을 저장하지 못했습니다. 다시 시도해주세요.", "error");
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

			if (axios.isAxiosError(err) && err.response?.status === 401) {
				setError("root", {
					type: "manual",
					message: "이메일 또는 비밀번호가 올바르지 않습니다.",
				});
				return;
			}

			showToast("네트워크 오류입니다. 다시 시도해주세요.", "error");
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
							<SignInForm />
							<Button
								label="로그인"
								onPress={handleSubmit(
									(data) => {
										_signIn(data);
									},
									(errors) => console.log("validation errors:", errors),
								)}
								disabled={isPending}
							/>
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
		paddingTop: 200,
		flex: 1,
	},
});

export default SignInScreen;
