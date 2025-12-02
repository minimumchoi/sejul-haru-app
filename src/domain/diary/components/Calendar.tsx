import { useState } from "react";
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
import SetMonthYearModal from "./SetMonthYearModal";

const Calendar = () => {
	const navigation = useAppNavigation();

	const [isMonthYearModalOpen, setIsMonthYearModalOpen] =
		useState<boolean>(false);

	const { data, error, isLoading } = useGetMyDiaries();

	const {
		currentYear,
		currentMonth,
		selectedDate,
		setCurrentYear,
		setCurrentMonth,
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
		if (selectedDiary) {
			navigation.push("Diary", {
				dateStr: `${currentYear}.${currentMonth}.${selectedDate}`,
				id: selectedDiary.id,
				title: selectedDiary.title,
				content: selectedDiary.content,
				date: selectedDiary.date,
			});
			return;
		}
		navigation.push("CreateDiary", {
			dateStr: `${currentYear}.${currentMonth}.${selectedDate}`,
		});
	};

	const handleConfirmMonthYear = (year: number, month: number) => {
		setCurrentYear(year);
		setCurrentMonth(month);
	};

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.monthTitle}>
					{currentYear}년 {currentMonth}월
				</Text>
				<Pressable
					onPress={() => {
						setIsMonthYearModalOpen(true);
					}}
					style={styles.changeMonthYear}
				/>
			</View>
			<SetMonthYearModal
				currentYear={currentYear}
				isVisible={isMonthYearModalOpen}
				onConfirm={handleConfirmMonthYear}
				onClose={() => setIsMonthYearModalOpen(false)}
			/>

			{calendarWeekRows.map((week, weekIndex) => (
				<View key={weekIndex} style={styles.weekRow}>
					{week.map((date, dayIndex) => {
						const isToday = date === todayDate;
						const isSelected = date === selectedDate;
						const hasDiary = date ? datesWithDiary.has(date) : false;
						const isFutureDate = date
							? new Date(currentYear, currentMonth - 1, date) >
								new Date(new Date().setHours(0, 0, 0, 0))
							: false;

						return (
							<DateCell
								key={dayIndex}
								date={date}
								isToday={isToday}
								isSelected={isSelected}
								hasDiary={hasDiary}
								disabled={isFutureDate}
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
	header: {
		flexDirection: "row",
		alignSelf: "flex-start",
		alignItems: "center",
		justifyContent: "center",
		marginBottom: 20,
		gap: 10,
	},
	monthTitle: {
		fontSize: 22,
		fontWeight: "700",
	},
	changeMonthYear: {
		width: 20,
		height: 20,
		borderRadius: 50,
		backgroundColor: "#a2a2a2ff",
		alignSelf: "center",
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
