import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import Icon from "../../../common/components/Icon";
import { calendarStore } from "../stores/calendarStore";

type SetMonthYearModalProps = {
	isVisible: boolean;
	currentYear: number;
	onClose: () => void;
};

const SetMonthYearModal = ({
	isVisible,
	currentYear,
	onClose,
}: SetMonthYearModalProps) => {
	const [selectedYear, setSelectedYear] = useState<number>(currentYear);

	const setYearMonth = calendarStore((state) => state.setYearMonth);

	const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

	const handleChangeYear = (diff: number) => {
		const todayYear = new Date().getFullYear();

		setSelectedYear((prev) => (prev + diff > todayYear ? prev : prev + diff));
	};

	const handleSelectMonth = (month: number) => {
		setYearMonth(selectedYear, month);
		onClose();
	};

	const handleCloseModal = () => {
		onClose();
		setSelectedYear(currentYear);
	};

	return (
		<Modal visible={isVisible} animationType="fade" transparent>
			<View style={styles.overlay}>
				<Pressable style={styles.backdrop} onPress={handleCloseModal} />

				<View style={styles.modalView}>
					<View style={styles.header}>
						<Pressable
							style={[styles.changeYearButton, styles.changeYearButtonLeft]}
							onPress={() => handleChangeYear(-1)}
						>
							<Icon name="filledArrow" color="#ffffff" size={30} />
						</Pressable>
						<Text style={styles.yearText}>{selectedYear}년</Text>
						<Pressable
							style={styles.changeYearButton}
							onPress={() => handleChangeYear(1)}
						>
							<Icon name="filledArrow" color="#ffffff" size={30} />
						</Pressable>
					</View>

					<View style={styles.monthContainer}>
						{MONTHS.map((month) => {
							const disabled =
								selectedYear === currentYear &&
								month > new Date().getMonth() + 1;
							return (
								<Pressable
									key={month}
									style={[
										styles.monthButton,
										disabled && styles.monthButtonDisabled,
									]}
									onPress={() => handleSelectMonth(month)}
									disabled={disabled}
								>
									<Text
										style={[
											styles.monthText,
											disabled && styles.monthTextDisabled,
										]}
									>
										{month}
									</Text>
								</Pressable>
							);
						})}
					</View>
				</View>
			</View>
		</Modal>
	);
};

const styles = StyleSheet.create({
	overlay: {
		flex: 1,
		paddingVertical: 240,
		alignItems: "center",
		backgroundColor: "rgba(0,0,0,0.8)",
	},
	backdrop: {
		position: "absolute",
		inset: 0,
	},
	modalView: {
		width: 350,
		height: 240,
		backgroundColor: "#999999",
		borderRadius: 20,
		padding: 20,
		alignItems: "center",
	},
	header: {
		flexDirection: "row",
		alignItems: "center",
		width: "100%",
		justifyContent: "space-between",
		marginBottom: 15,
	},
	changeYearButton: {
		width: 30,
		height: 30,
		justifyContent: "center",
		alignItems: "center",
	},
	changeYearButtonLeft: { transform: [{ rotate: "180deg" }] },
	yearText: {
		fontSize: 20,
		color: "#fff",
		fontWeight: "600",
	},
	monthContainer: {
		flexDirection: "row",
		flexWrap: "wrap",
		gap: 10,
		justifyContent: "center",
	},
	monthButton: {
		width: 70,
		height: 40,
		justifyContent: "center",
		alignItems: "center",
	},
	monthButtonDisabled: {
		opacity: 0.5,
	},
	monthTextDisabled: {
		textDecorationLine: "line-through",
	},
	monthText: {
		fontSize: 16,
		fontWeight: "500",
		color: "#ffffff",
	},
});

export default SetMonthYearModal;
