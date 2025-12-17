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
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../../common/components/Button";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import { setToken } from "../../../common/libs/token";
import type { SignUpFormData } from "../forms/SignUpForm";
import SignUpForm from "../forms/SignUpForm";
import useSignUp from "../queries/useSignUp";

const SignUpScreen = () => {
	const navigation = useAppNavigation();

	const methods = useForm<SignUpFormData>({
		resolver: zodResolver(SignUpForm.schema),
		defaultValues: SignUpForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit, setError } = methods;

	const { mutate: _signUp, isPending } = useSignUp({
		onSuccess: async ({ accessToken }) => {
			const saved = await setToken(accessToken);

			if (!saved) {
				showToast("토큰을 저장하지 못했습니다. 다시 시도해주세요.", "error");
				return;
			}

			navigation.push("AuthCheck");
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
		handleSubmit((data) => {
			_signUp(SignUpForm.formToRequest(data));
		})();
	};

	return (
		<SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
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
		</SafeAreaView>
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
