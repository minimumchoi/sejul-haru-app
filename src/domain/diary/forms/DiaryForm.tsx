import { StyleSheet, TextInput } from "react-native";

type DiaryFormProps = {
	title: string;
	content: string;
	onTitleChange: (title: string) => void;
	onContentChange: (content: string) => void;
};

const DiaryForm = ({
	title,
	content,
	onTitleChange,
	onContentChange,
}: DiaryFormProps) => {
	return (
		<>
			<TextInput
				style={styles.title}
				placeholder={"제목"}
				value={title}
				onChangeText={onTitleChange}
			/>
			<TextInput
				style={styles.container}
				multiline={true}
				placeholder={"오늘 하루를 세줄로 남겨보세요."}
				allowFontScaling={false}
				onChangeText={onContentChange}
				value={content}
				maxLength={100}
			/>
		</>
	);
};

const styles = StyleSheet.create({
	title: {
		marginHorizontal: 40,
		marginTop: 20,
		fontSize: 22,
		padding: 10,
	},
	container: {
		marginHorizontal: 40,
		marginTop: 20,
		fontSize: 16,
		height: 130,
		textAlignVertical: "top",
		padding: 10,
	},
});

export default DiaryForm;
