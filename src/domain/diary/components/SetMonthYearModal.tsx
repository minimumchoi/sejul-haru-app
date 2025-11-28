import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

type SetMonthYearModalProps = {
	isVisible: boolean;
	currentYear: number;
	setYear: React.Dispatch<React.SetStateAction<number>>;
	setMonth: React.Dispatch<React.SetStateAction<number>>;
	setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
};

const SetMonthYearModal = ({
	isVisible,
	currentYear,
	setYear,
	setMonth,
	setModalVisible,
}: SetMonthYearModalProps) => {
	const [selectedYear, setSelectedYear] = useState<number>(currentYear);

	const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

	const handleChangeYear = (diff: number) => {
		setSelectedYear((prev) => prev + diff);
	};

	const handleSelectMonth = (month: number) => {
		setYear(selectedYear);
		setMonth(month);
		setModalVisible(false);
	};

	const handleCloseModal = () => {
		setModalVisible(false);
		setSelectedYear(currentYear);
	};

	return (
		<Modal visible={isVisible} animationType="fade" transparent>
			<View style={styles.overlay}>
				<Pressable style={styles.backdrop} onPress={handleCloseModal} />

				<View style={styles.modalView}>
					<View style={styles.header}>
						<Pressable
							style={styles.changeYearButton}
							onPress={() => handleChangeYear(-1)}
						/>
						<Text style={styles.yearText}>{selectedYear}년</Text>
						<Pressable
							style={styles.changeYearButton}
							onPress={() => handleChangeYear(1)}
						/>
					</View>

					<View style={styles.monthContainer}>
						{MONTHS.map((month) => (
							<Pressable
								key={month}
								style={styles.monthButton}
								onPress={() => handleSelectMonth(month)}
							>
								<Text style={styles.monthText}>{month}</Text>
							</Pressable>
						))}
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
		width: 16,
		height: 16,
		borderRadius: 8,
		backgroundColor: "#ffffff",
	},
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
	monthText: {
		fontSize: 16,
		fontWeight: "500",
		color: "#ffffff",
	},
});

export default SetMonthYearModal;
