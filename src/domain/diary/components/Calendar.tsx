import {
	ActivityIndicator,
	Pressable,
	StyleSheet,
	Text,
	View,
} from "react-native";

import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import { useCalendar } from "../hooks/useCalendar";
import useGetMyDiaries from "../queries/useGetMyDiaries";
import DateCell from "./DateCell";
import DiaryPreview from "./DiaryPreview";

const Calendar = () => {
	const navigation = useAppNavigation();

	const { data, error, isLoading } = useGetMyDiaries();

	const {
		currentYear,
		currentMonth,
		selectedDate,
		setSelectedDate,
		calendarWeekRows,
		datesWithDiary,
		todayDate,
		selectedDiary,
	} = useCalendar(data);

	if (isLoading) {
		return (
			<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
				<ActivityIndicator size="large" />
			</View>
		);
	}

	if (error) {
		showToast("일기를 불러오지 못했습니다.", "error");
		return null;
	}

	const handleCreateDiary = () => {
		const today = new Date();
		today.setHours(0, 0, 0, 0);

		const target = new Date(currentYear, currentMonth - 1, selectedDate);
		target.setHours(0, 0, 0, 0);

		if (target > today) {
			showToast("미래 날짜에는 일기를 작성할 수 없습니다.", "info");
			return;
		}

		navigation.push("CreateDiary", {
			dateStr: `${currentYear}.${currentMonth}.${selectedDate}`,
		});
	};

	return (
		<View style={styles.container}>
			<Text style={styles.monthTitle}>
				{currentYear}년 {currentMonth}월
			</Text>

			{calendarWeekRows.map((week, weekIndex) => (
				<View key={weekIndex} style={styles.weekRow}>
					{week.map((date, dayIndex) => {
						const isToday = date === todayDate;
						const isSelected = date === selectedDate;
						const hasDiary = date ? datesWithDiary.has(date) : false;

						return (
							<DateCell
								key={dayIndex}
								date={date}
								isToday={isToday}
								isSelected={isSelected}
								hasDiary={hasDiary}
								onPress={() => date && setSelectedDate(date)}
							/>
						);
					})}
				</View>
			))}

			<View style={styles.previewContainer}>
				{selectedDiary && <DiaryPreview {...selectedDiary} />}
				<Pressable onPress={handleCreateDiary} style={styles.postButton} />
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingHorizontal: 40,
		paddingVertical: 20,
		alignItems: "center",
	},
	monthTitle: {
		marginBottom: 20,
		fontSize: 22,
		fontWeight: "700",
		textAlign: "center",
		alignSelf: "flex-start",
	},
	weekRow: {
		flexDirection: "row",
	},
	previewContainer: {
		position: "relative",
		width: "100%",
		height: 210,
	},
	postButton: {
		width: 60,
		height: 60,
		borderRadius: 50,
		position: "absolute",
		bottom: 15,
		right: 15,
		backgroundColor: "#a2a2a2ff",
	},
});

export default Calendar;
