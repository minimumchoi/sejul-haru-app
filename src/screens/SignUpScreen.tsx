import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Controller, useForm } from "react-hook-form";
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
import { z } from "zod";
import { signUp } from "../api/auth";
import CustomButton from "../components/common/CustomButton";
import CustomInput from "../components/common/CustomInput";

export const signUpSchema = z
	.object({
		email: z
			.string()
			.min(1, { message: "이메일을 입력해주세요" })
			.email({ message: "올바른 이메일을 입력해주세요" }),

		password: z
			.string()
			.min(1, { message: "비밀번호를 입력해주세요" })
			.regex(/^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/, {
				message:
					"비밀번호를 최소 8 자, 최소 하나의 문자, 하나의 숫자 및 하나의 특수 문자로 입력해주세요",
			}),

		passwordConfirm: z
			.string()
			.min(1, { message: "비밀번호를 한번 더 입력해주세요" }),

		nickName: z
			.string()
			.min(1, { message: "닉네임을 입력해주세요" })
			.max(8, { message: "닉네임은 8글자 이하로 입력해주세요" }),
	})
	.refine((data) => data.password === data.passwordConfirm, {
		path: ["passwordConfirm"],
		message: "입력하신 비밀번호가 일치하지 않습니다",
	});

const SignUpScreen = () => {
	const {
		control,
		handleSubmit,
		setError,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(signUpSchema),
		defaultValues: {
			email: "",
			password: "",
			passwordConfirm: "",
			nickName: "",
		},
		mode: "onSubmit",
	});

	const _signUp = async (email: string, password: string, nickName: string) => {
		try {
			const response = await signUp({
				email: email,
				password: password,
				name: nickName,
			});
			console.log(response.accessToken);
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
						<View style={styles.boxContainer}>
							<Controller
								control={control}
								render={({ field: { onBlur, onChange, value } }) => (
									<CustomInput
										placeholder="haru@example.com"
										label="이메일"
										value={value}
										onBlur={onBlur}
										onChangeText={(text) => {
											onChange(text);
										}}
										error={errors.email?.message}
									/>
								)}
								name={"email"}
							/>

							<Controller
								control={control}
								render={({ field: { onBlur, onChange, value } }) => (
									<CustomInput
										placeholder="문자, 숫자, 특수문자 포함 8자 이상haru@example.com"
										label="비밀번호"
										value={value}
										error={errors.password?.message}
										onBlur={onBlur}
										onChangeText={onChange}
										secureTextEntry={true}
									/>
								)}
								name={"password"}
							/>
							<Controller
								control={control}
								render={({ field: { onBlur, onChange, value } }) => (
									<CustomInput
										placeholder="비밀번호 확인"
										label="비밀번호 확인"
										value={value}
										error={errors.passwordConfirm?.message}
										onBlur={onBlur}
										onChangeText={onChange}
										secureTextEntry={true}
									/>
								)}
								name={"passwordConfirm"}
							/>
							<Controller
								control={control}
								render={({ field: { onBlur, onChange, value } }) => (
									<CustomInput
										placeholder="8자 이하"
										label="닉네임"
										value={value}
										error={errors.nickName?.message}
										onBlur={onBlur}
										onChangeText={onChange}
									/>
								)}
								name={"nickName"}
							/>
						</View>
						<CustomButton
							label="회원가입"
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
	);
};

const styles = StyleSheet.create({
	container: { paddingHorizontal: 40, paddingTop: 150, flex: 1 },
	boxContainer: {
		paddingHorizontal: 20,
		gap: 24,
		borderWidth: 1,
		borderRadius: 8,
		borderColor: "#cececeff",
		paddingVertical: 24,
		marginBottom: 15,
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
