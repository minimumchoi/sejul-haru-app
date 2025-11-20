import { Controller, useFormContext } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import { z } from "zod";
import Input from "../components/common/Input";

const SignInForm = () => {
	const { control, formState } = useFormContext<SignInFormData>();

	const rootError = formState.errors.root?.message;

	return (
		<View style={styles.boxContainer}>
			<Controller
				control={control}
				render={({
					field: { onBlur, onChange, value },
					fieldState: { error },
				}) => (
					<Input
						placeholder="haru@example.com"
						label="이메일"
						value={value}
						error={error?.message}
						onBlur={onBlur}
						onChangeText={onChange}
					/>
				)}
				name="email"
			/>

			<Controller
				control={control}
				render={({
					field: { onBlur, onChange, value },
					fieldState: { error },
				}) => (
					<Input
						placeholder="문자, 숫자, 특수문자 포함 8자 이상"
						label="비밀번호"
						value={value}
						error={error?.message}
						secureTextEntry={true}
						onBlur={onBlur}
						onChangeText={onChange}
					/>
				)}
				name="password"
			/>
			<View>{rootError && <Text style={styles.error}>{rootError}</Text>}</View>
		</View>
	);
};

SignInForm.schema = z.object({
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
});

export type SignInFormData = z.infer<typeof SignInForm.schema>;

SignInForm.defaultValues = {
	email: "",
	password: "",
};

const styles = StyleSheet.create({
	boxContainer: {
		paddingHorizontal: 20,
		gap: 24,
		borderWidth: 1,
		borderRadius: 8,
		borderColor: "#cececeff",
		paddingVertical: 24,
		marginBottom: 15,
	},
	error: {
		color: "#ff2c2c",
		fontSize: 12,
	},
});

export default SignInForm;
