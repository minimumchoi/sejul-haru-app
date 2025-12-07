export const calendarWeekRows = (currentYear: number, currentMonth: number) => {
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
};
