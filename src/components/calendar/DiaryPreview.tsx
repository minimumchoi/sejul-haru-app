import { StyleSheet, Text, View } from "react-native";
import type { Diary } from "../../types/diary";

const DiaryPreview = ({ date, content }: Diary) => {
	const diaryDate = new Date(date);
	const formattedDate = `${diaryDate.getFullYear()}.${diaryDate.getMonth() + 1}.${diaryDate.getDate()}`;

	return (
		<View style={styles.container}>
			<Text style={styles.dateText}>{formattedDate}</Text>
			<Text style={styles.contentText}>{content}</Text>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		width: "100%",
		height: "100%",
		backgroundColor: "#D9D9D9",
		borderRadius: 10,
		paddingVertical: 20,
		paddingHorizontal: 20,
		gap: 10,
	},
	dateText: {
		fontSize: 16,
	},
	contentText: {
		fontSize: 14,
		lineHeight: 23,
	},
});
export default DiaryPreview;
