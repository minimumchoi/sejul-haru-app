import { Controller, useFormContext } from "react-hook-form";
import { StyleSheet, TextInput } from "react-native";
import { z } from "zod";

const CreateDiaryForm = () => {
	const { control } = useFormContext<CreateDiaryFormData>();

	return (
		<>
			<Controller
				control={control}
				name="title"
				render={({ field: { onChange, value } }) => (
					<TextInput
						style={[styles.title, styles.layout]}
						placeholder={"제목"}
						value={value}
						onChangeText={onChange}
					/>
				)}
			/>
			<Controller
				control={control}
				name="content"
				render={({ field: { onChange, value } }) => (
					<TextInput
						style={[styles.container, styles.layout]}
						multiline={true}
						placeholder={"오늘 하루를 세줄로 남겨보세요."}
						allowFontScaling={false}
						onChangeText={onChange}
						value={value}
						maxLength={100}
					/>
				)}
			/>
		</>
	);
};

CreateDiaryForm.schema = z.object({
	title: z.string().min(1, { message: "제목을 입력해주세요" }),
	content: z.string().min(1, { message: "내용을 입력해주세요" }),
});

export type CreateDiaryFormData = z.infer<typeof CreateDiaryForm.schema>;

CreateDiaryForm.defaultValues = {
	title: "",
	content: "",
};

const styles = StyleSheet.create({
	layout: { marginHorizontal: 40, marginTop: 20, padding: 10 },
	title: {
		fontSize: 22,
	},
	container: {
		fontSize: 16,
		height: 130,
		textAlignVertical: "top",
	},
});

export default CreateDiaryForm;
