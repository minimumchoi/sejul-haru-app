import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import type { Diary } from "../diary.types";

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
			<Text style={styles.contentText} numberOfLines={4} ellipsizeMode="tail">
				{content.replace(/\n/g, " ")}
			</Text>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#ecececff",
		borderRadius: 10,
		padding: 20,
		gap: 20,
	},
	header: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "baseline",
	},
	titleText: {
		fontSize: 17,
		fontWeight: 700,
	},
	dateText: {
		fontSize: 12,
	},
	contentText: {
		fontSize: 14,
		lineHeight: 23,
		overflow: "hidden",
	},
});
export default DiaryPreview;
