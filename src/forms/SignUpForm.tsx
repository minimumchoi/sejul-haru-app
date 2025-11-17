import { Controller, useFormContext } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { z } from "zod";
import Input from "../components/common/Input";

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

export type SignUpFormData = z.infer<typeof signUpSchema>;

const SignUpForm = () => {
	const {
		control,
		formState: { errors },
	} = useFormContext<SignUpFormData>();

	return (
		<View style={styles.boxContainer}>
			<Controller
				control={control}
				render={({ field: { onBlur, onChange, value } }) => (
					<Input
						placeholder="haru@example.com"
						label="이메일"
						value={value}
						onBlur={onBlur}
						onChangeText={onChange}
						error={errors.email?.message}
					/>
				)}
				name="email"
			/>

			<Controller
				control={control}
				render={({ field: { onBlur, onChange, value } }) => (
					<Input
						placeholder="문자, 숫자, 특수문자 포함 8자 이상"
						label="비밀번호"
						value={value}
						error={errors.password?.message}
						onBlur={onBlur}
						onChangeText={onChange}
						secureTextEntry={true}
					/>
				)}
				name="password"
			/>

			<Controller
				control={control}
				render={({ field: { onBlur, onChange, value } }) => (
					<Input
						placeholder="비밀번호 확인"
						label="비밀번호 확인"
						value={value}
						error={errors.passwordConfirm?.message}
						onBlur={onBlur}
						onChangeText={onChange}
						secureTextEntry={true}
					/>
				)}
				name="passwordConfirm"
			/>

			<Controller
				control={control}
				render={({ field: { onBlur, onChange, value } }) => (
					<Input
						placeholder="8자 이하"
						label="닉네임"
						value={value}
						error={errors.nickName?.message}
						onBlur={onBlur}
						onChangeText={onChange}
					/>
				)}
				name="nickName"
			/>
		</View>
	);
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
});

export default SignUpForm;
