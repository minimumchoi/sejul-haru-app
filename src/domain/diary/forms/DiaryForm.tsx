import { useRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { z } from "zod";
import { showToast } from "../../../common/libs/toast";

interface DiaryFormProps {
	isEditMode: boolean;
	onEnterEditMode?: () => void;
}

const DiaryForm = ({ isEditMode = true, onEnterEditMode }: DiaryFormProps) => {
	const { control } = useFormContext<DiaryFormData>();
	const titleInputRef = useRef<TextInput>(null);
	const contentInputRef = useRef<TextInput>(null);

	const handlePressTitle = () => {
		onEnterEditMode?.();

		setTimeout(() => {
			titleInputRef.current?.focus();
		}, 100);
	};

	const handlePressContent = () => {
		onEnterEditMode?.();

		setTimeout(() => {
			contentInputRef.current?.focus();
		}, 100);
	};

	return (
		<View style={{ flex: 1 }}>
			<Pressable
				onPress={!isEditMode ? handlePressTitle : undefined}
				disabled={isEditMode}
			>
				<Controller
					control={control}
					name="title"
					render={({ field: { onChange, value } }) => (
						<TextInput
							ref={titleInputRef}
							style={[styles.title, styles.layout]}
							placeholder={"제목"}
							value={value}
							onChangeText={onChange}
							editable={isEditMode}
							pointerEvents={isEditMode ? "auto" : "none"}
						/>
					)}
				/>
			</Pressable>
			<Pressable
				onPress={!isEditMode ? handlePressContent : undefined}
				disabled={isEditMode}
			>
				<Controller
					control={control}
					name="content"
					render={({ field: { onChange, value } }) => (
						<TextInput
							ref={contentInputRef}
							style={[styles.container, styles.layout]}
							multiline={true}
							placeholder={"오늘 하루를 세줄로 남겨보세요."}
							allowFontScaling={false}
							onChangeText={(text) => {
								if (text.length >= 100) {
									showToast("일기는 최대 100자까지 작성할 수 있어요.", "info");
								}

								onChange(text);
							}}
							value={value}
							maxLength={100}
							editable={isEditMode}
							pointerEvents={isEditMode ? "auto" : "none"}
						/>
					)}
				/>
			</Pressable>
		</View>
	);
};

DiaryForm.schema = z.object({
	title: z.string().min(1, { message: "제목을 입력해주세요" }),
	content: z.string().min(1, { message: "내용을 입력해주세요" }),
});

export type DiaryFormData = z.infer<typeof DiaryForm.schema>;

DiaryForm.defaultValues = {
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
		height: 500,
		textAlignVertical: "top",
		lineHeight: 30,
	},
});

export default DiaryForm;
