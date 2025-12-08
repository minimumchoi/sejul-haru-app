import { create } from "zustand";

type CalendarState = {
	currentYear: number;
	currentMonth: number;
	selectedDate: number | null;

	setYear: (year: number) => void;
	setMonth: (month: number) => void;
	setYearMonth: (year: number, month: number) => void;
	setMonthNext: () => void;
	setMonthPrev: () => void;
	setSelectedDate: (date: number) => void;
};

const today = new Date();

export const calendarStore = create<CalendarState>((set) => ({
	currentYear: today.getFullYear(),
	currentMonth: today.getMonth() + 1,
	selectedDate: null,

	setYear: (year) => set(() => ({ selectedDate: null, currentYear: year })),

	setMonth: (month) => set(() => ({ selectedDate: null, currentMonth: month })),

	setYearMonth: (year: number, month: number) =>
		set(() => ({
			selectedDate: null,
			currentYear: year,
			currentMonth: month,
		})),

	setMonthNext: () =>
		set((state) => ({
			selectedDate: null,
			currentMonth: state.currentMonth === 12 ? 1 : state.currentMonth + 1,
			currentYear:
				state.currentMonth === 12 ? state.currentYear + 1 : state.currentYear,
		})),

	setMonthPrev: () =>
		set((state) => ({
			selectedDate: null,
			currentMonth: state.currentMonth === 1 ? 12 : state.currentMonth - 1,
			currentYear:
				state.currentMonth === 1 ? state.currentYear - 1 : state.currentYear,
		})),

	setSelectedDate: (date) => set({ selectedDate: date }),
}));
