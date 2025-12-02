import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Diary } from "../diary.types";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";

const DiaryPreview = ({ date, title, content, id }: Diary) => {
	const diaryDate = new Date(date);
	const formattedDate = `${diaryDate.getFullYear()}.${diaryDate.getMonth() + 1}.${diaryDate.getDate()}`;

	const navigation = useAppNavigation();

	const handlePressDiaryPreview = () => {
		navigation.push("Diary", {
			title,
			content,
			date,
			id,
			dateStr: formattedDate,
		});
	};

	return (
		<Pressable
			style={styles.container}
			onPress={() => {
				handlePressDiaryPreview();
			}}
		>
			<View style={styles.header}>
				<Text style={styles.titleText}>{title}</Text>
				<Text style={styles.dateText}> {formattedDate}</Text>
			</View>
			<Text style={styles.contentText}>{content}</Text>
		</Pressable>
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
	header: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "baseline",
	},
	titleText: {
		fontSize: 17,
	},
	dateText: {
		fontSize: 12,
	},
	contentText: {
		fontSize: 14,
		lineHeight: 23,
	},
});
export default DiaryPreview;
