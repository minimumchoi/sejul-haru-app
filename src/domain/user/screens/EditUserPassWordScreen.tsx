import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Keyboard, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import Button from "../../../common/components/Button";
import Input from "../../../common/components/Input";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import useUpdateMyUserPassword from "../queries/useUpdateMyUserPassword";

const EditUserPasswordScreen = () => {
	const navigation = useAppNavigation();

	const { control, handleSubmit } = useForm<PasswordFormValues>({
		resolver: zodResolver(passwordSchema),
		defaultValues: {
			password: "",
			passwordConfirm: "",
		},
		mode: "onSubmit",
	});

	const { mutate: _updateMyUserPassword, isPending } = useUpdateMyUserPassword({
		onSuccess: () => {
			showToast("비밀번호가 수정되었습니다 ✅", "success");
			navigation.goBack();
		},
		onError: () => {
			showToast("비밀번호 수정에 실패하였습니다. 다시 시도해 주세요.", "error");
		},
	});

	const onSubmit = (data: PasswordFormValues) => {
		_updateMyUserPassword({ password: data.password });
	};

	return (
		<SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
			<View style={{ flex: 1, paddingHorizontal: 35 }}>
				<View style={{ paddingTop: 20 }}>
					<Text style={{ fontWeight: "600", fontSize: 23, paddingBottom: 20 }}>
						변경하실 비밀번호를 입력해주세요
					</Text>

					<View style={{ gap: 20 }}>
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

						<Controller
							control={control}
							render={({
								field: { onBlur, onChange, value },
								fieldState: { error },
							}) => (
								<Input
									placeholder="비밀번호 확인"
									label="비밀번호 확인"
									value={value}
									error={error?.message}
									secureTextEntry={true}
									onBlur={onBlur}
									onChangeText={onChange}
								/>
							)}
							name="passwordConfirm"
						/>
						<Button
							label="수정"
							onPress={() => {
								Keyboard.dismiss();
								handleSubmit(onSubmit)();
							}}
							disabled={isPending}
						/>
					</View>
				</View>
			</View>
		</SafeAreaView>
	);
};

export default EditUserPasswordScreen;

export const passwordSchema = z
	.object({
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
	})
	.refine((data) => data.password === data.passwordConfirm, {
		path: ["passwordConfirm"],
		message: "입력하신 비밀번호가 일치하지 않습니다",
	});

export type PasswordFormValues = z.infer<typeof passwordSchema>;
