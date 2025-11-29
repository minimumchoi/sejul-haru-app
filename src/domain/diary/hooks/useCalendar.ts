import { useMemo, useState } from "react";
import type { GetDiariesResponse } from "../diary.apis";

export const useCalendar = (diaries: GetDiariesResponse | undefined) => {
	const today = new Date();

	const [currentYear, setCurrentYear] = useState<number>(today.getFullYear());
	const [currentMonth, setCurrentMonth] = useState<number>(
		today.getMonth() + 1,
	);
	const [selectedDate, setSelectedDate] = useState<number>(today.getDate());

	const calendarWeekRows = useMemo(() => {
		const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
		const firstDayOfWeek = new Date(currentYear, currentMonth - 1, 1).getDay();
		const lastDayOfWeek = (firstDayOfWeek + daysInMonth - 1) % 7;

		const emptyStartCells = firstDayOfWeek;
		const emptyEndCells = 6 - lastDayOfWeek;
		const totalCells = emptyStartCells + daysInMonth + emptyEndCells;

		const calendarDates = Array.from({ length: totalCells }, (_, index) => {
			if (index < emptyStartCells || index >= emptyStartCells + daysInMonth) {
				return null;
			}
			return index - emptyStartCells + 1;
		});

		const weekRows = [];
		for (let i = 0; i < totalCells; i += 7) {
			weekRows.push(calendarDates.slice(i, i + 7));
		}

		return weekRows;
	}, [currentYear, currentMonth]);

	const datesWithDiary = useMemo(() => {
		return new Set(
			diaries
				?.filter((item) => {
					const diaryDate = new Date(item.date);
					return (
						diaryDate.getMonth() + 1 === currentMonth &&
						diaryDate.getFullYear() === currentYear
					);
				})
				.map((item) => new Date(item.date).getDate()),
		);
	}, [currentMonth, currentYear, diaries]);

	const selectedDiary = useMemo(() => {
		if (!diaries) return null;

		return diaries.find((item) => {
			const diaryDate = new Date(item.date);

			return (
				diaryDate.getFullYear() === currentYear &&
				diaryDate.getMonth() + 1 === currentMonth &&
				diaryDate.getDate() === selectedDate
			);
		});
	}, [selectedDate, diaries, currentYear, currentMonth]);

	const isTodayInCurrentMonth =
		currentMonth === today.getMonth() + 1 &&
		currentYear === today.getFullYear();

	const todayDate = isTodayInCurrentMonth ? today.getDate() : null;

	return {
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
	};
};
