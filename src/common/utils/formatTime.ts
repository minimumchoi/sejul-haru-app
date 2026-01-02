export const formatTime = (hour: number, minute: number) => {
	const period = hour >= 12 ? "오후" : "오전";
	const hour12 = hour % 12 === 0 ? 12 : hour % 12;

	return {
		period,
		hour: hour12,
		minute: minute.toString().padStart(2, "0"),
	};
};
