import { useMemo } from "react";
import type { GetDiariesResponse } from "../diary.apis";
import { calendarStore } from "../stores/calendarStore";

export const useCalendar = (diaries: GetDiariesResponse | undefined) => {
	const currentYear = calendarStore((state) => state.currentYear);
	const currentMonth = calendarStore((state) => state.currentMonth);
	const selectedDate = calendarStore((state) => state.selectedDate);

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

	const selectedDateDiary = useMemo(() => {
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

	return {
		selectedDate,
		datesWithDiary,
		selectedDateDiary,
	};
};
