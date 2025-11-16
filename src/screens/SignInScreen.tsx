import { Pressable, StyleSheet, Text, View } from "react-native";
import { signUp } from "../api/auth";
import CustomButton from "../components/common/CustomButton";
import CustomInput from "../components/common/CustomInput";

import axios from "axios";
import { useSignInForm } from "../forms/signUp/useForm";

const SignInScreen = () => {
	const {
		value,
		error,
		focusState,
		handleChangeValue,
		handleFocus,
		handleBlur,
		handleSubmit,
		setDuplicationError,
	} = useSignInForm();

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
					setDuplicationError();
					console.log("이메일 중복");
					return;
				}
			}
			console.error(err);
		}
	};

	return (
		<View style={styles.container}>
			<View style={styles.boxContainer}>
				<CustomInput
					placeholder="haru@example.com"
					label="이메일"
					value={value.email}
					error={error.email}
					isFocused={focusState.email}
					onChangeText={(text) => {
						handleChangeValue("email", text);
					}}
					onFocus={() => {
						handleFocus("email");
					}}
					onBlur={() => {
						handleBlur("email");
					}}
				/>
				<CustomInput
					placeholder="문자, 숫자, 특수문자 포함 8자 이상"
					label="비밀번호"
					secureTextEntry={true}
					value={value.password}
					error={error.password}
					isFocused={focusState.password}
					onChangeText={(text) => {
						handleChangeValue("password", text);
					}}
					onFocus={() => {
						handleFocus("password");
					}}
					onBlur={() => {
						handleBlur("password");
					}}
				/>
				<CustomInput
					placeholder="비밀번호 확인"
					label="비밀번호 확인"
					secureTextEntry={true}
					value={value.passwordConfirm}
					error={error.passwordConfirm}
					isFocused={focusState.passwordConfirm}
					onChangeText={(text) => {
						handleChangeValue("passwordConfirm", text);
					}}
					onFocus={() => {
						handleFocus("passwordConfirm");
					}}
					onBlur={() => {
						handleBlur("passwordConfirm");
					}}
				/>
				<CustomInput
					placeholder="8자 이하"
					label="닉네임"
					value={value.nickName}
					error={error.nickName}
					isFocused={focusState.nickName}
					onChangeText={(text) => {
						handleChangeValue("nickName", text);
					}}
					onFocus={() => {
						handleFocus("nickName");
					}}
					onBlur={() => {
						handleBlur("nickName");
					}}
				/>
				<CustomButton
					label="회원가입"
					onPress={() => {
						if (handleSubmit()) {
							return;
						}
						_signUp(value.email, value.password, value.nickName);
					}}
				/>
			</View>
			<View style={styles.bottomMessage}>
				<View>
					<Text style={styles.font}>이미 세줄하루 계정이 있으신가요?</Text>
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
	);
};

const styles = StyleSheet.create({
	container: { paddingHorizontal: 40, paddingTop: 150 },
	boxContainer: {
		paddingHorizontal: 20,
		gap: 24,
		borderWidth: 1,
		borderRadius: 8,
		borderColor: "#cececeff",
		paddingVertical: 24,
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
