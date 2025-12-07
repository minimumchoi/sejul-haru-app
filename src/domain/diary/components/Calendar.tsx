import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { calendarStore } from "../stores/calendarStore";
import { calendarWeekRows } from "../utils/calendarWeekRows";
import DateCell from "./DateCell";

type CalendarProps = {
	datesWithDiary?: Set<number>;
	month: number;
	year: number;
};

const Calendar = ({ datesWithDiary, month, year }: CalendarProps) => {
	const selectedDate = calendarStore((state) => state.selectedDate);
	const currentYear = calendarStore((state) => state.currentYear);
	const currentMonth = calendarStore((state) => state.currentMonth);
	const setSelectedDate = calendarStore((state) => state.setSelectedDate);

	const today = useMemo(() => new Date(), []);

	const weekRows = useMemo(() => calendarWeekRows(year, month), [year, month]);

	const isCurrentCalendar = year === currentYear && month === currentMonth;

	const isTodayInCurrentMonth =
		currentMonth === today.getMonth() + 1 &&
		currentYear === today.getFullYear();

	return (
		<View>
			{weekRows.map((week, weekIndex) => (
				<View key={weekIndex} style={styles.weekRow}>
					{week.map((date, dayIndex) => {
						const isToday =
							isCurrentCalendar &&
							isTodayInCurrentMonth &&
							date === today.getDate();
						const isSelected = isCurrentCalendar && date === selectedDate;
						const hasDiary =
							datesWithDiary && date ? datesWithDiary.has(date) : false;
						const isFutureDate = date
							? new Date(year, month - 1, date) >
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
		</View>
	);
};

const styles = StyleSheet.create({
	weekRow: {
		flexDirection: "row",
		height: 65,
		justifyContent: "center",
	},
});

export default Calendar;
