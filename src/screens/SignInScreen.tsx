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
	View,
} from "react-native";
import apiClient from "../api/apiClient";
import { getMyUserData } from "../api/users";
import Button from "../components/common/Button";
import type { SignInFormData } from "../forms/SignInForm";
import SignInForm from "../forms/SignInForm";
import { useAppNavigation } from "../hooks/useAppNavigation";
import { showToast } from "../libs/toast";
import { setToken } from "../libs/token";
import { useUserStore } from "../stores/userStore";
import useSignIn from "../queries/useSignIn";

const SignInScreen = () => {
	const navigation = useAppNavigation();

	const methods = useForm<SignInFormData>({
		resolver: zodResolver(SignInForm.schema),
		defaultValues: SignInForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit, setError } = methods;

	const setUser = useUserStore((state) => state.setUser);

	const { mutate: _signIn, isPending } = useSignIn({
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

			showToast("로그인이 완료되었습니다.", "success");

			navigation.reset({
				index: 0,
				routes: [{ name: "Home" }],
			}); // NOTE: 뒤로가기로 돌아오는 경우를 막기 위해 reset 사용
		},
		onError: (error) => {
			if (axios.isAxiosError(error) && error.response?.status === 401) {
				setError("root", {
					type: "manual",
					message: "이메일 또는 비밀번호가 올바르지 않습니다.",
				});
			} else {
				showToast("네트워크 오류입니다. 다시 시도해주세요.", "error");
			}
		},
	});

	const handlePressSignIn = async () => {
		handleSubmit(
			(data) => {
				_signIn(data);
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
							<SignInForm />
							<Button
								label="로그인"
								onPress={handlePressSignIn}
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
