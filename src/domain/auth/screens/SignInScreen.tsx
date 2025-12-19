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
import type { SignInFormData } from "../forms/SignInForm";
import SignInForm from "../forms/SignInForm";
import useSignIn from "../queries/useSignIn";

const SignInScreen = () => {
	const navigation = useAppNavigation();

	const methods = useForm<SignInFormData>({
		resolver: zodResolver(SignInForm.schema),
		defaultValues: SignInForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit, setError } = methods;

	const { mutate: _signIn, isPending } = useSignIn({
		onSuccess: async ({ accessToken }) => {
			const saved = await setToken(accessToken);

			if (!saved) {
				showToast("토큰을 저장하지 못했습니다. 다시 시도해주세요.", "error");
				return;
			}

			navigation.push("AuthCheck");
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
		handleSubmit((data) => {
			_signIn(data);
		})();
	};

	return (
		<SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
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
							<View style={styles.bottomMessage}>
								<View>
									<Text style={styles.font}>아직 계정이 없으신가요?</Text>
								</View>
								<Pressable
									onPress={() => {
										navigation.navigate("SignUp");
									}}
								>
									<Text style={[styles.font, styles.fontLogin]}>
										회원가입 하기
									</Text>
								</Pressable>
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
		paddingTop: 200,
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

export default SignInScreen;
