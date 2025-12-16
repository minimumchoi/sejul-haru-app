import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface DateCellProps {
	date: number | null;
	isToday: boolean;
	isSelected: boolean;
	hasDiary: boolean;
	disabled: boolean;
	onPress: () => void;
}

const DateCell = ({
	date,
	isToday,
	isSelected,
	hasDiary,
	disabled,
	onPress,
}: DateCellProps) => {
	if (!date) return <View style={styles.cellContainer} />;

	return (
		<TouchableOpacity
			style={styles.cellContainer}
			onPress={onPress}
			disabled={disabled}
		>
			<View
				style={[
					styles.dateCircle,
					isToday && styles.todayBorder,
					isSelected && styles.selectedBackground,
				]}
			>
				<Text
					style={[
						styles.dateText,
						isSelected && styles.selectedText,
						disabled && styles.disabledText,
					]}
				>
					{date || ""}
				</Text>
				{hasDiary && <View style={styles.diaryMark} />}
			</View>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	cellContainer: {
		width: 45,
		height: 65,
		margin: 2,
	},
	dateCircle: {
		width: 45,
		height: 45,
		borderRadius: 50,
		justifyContent: "center",
		alignItems: "center",
		borderWidth: 1,
		borderColor: "transparent",
	},
	todayBorder: {
		borderWidth: 2,
		borderColor: "#8ACCDB",
	},
	selectedBackground: {
		backgroundColor: "#8ACCDB",
	},
	dateText: {
		fontSize: 16,
		textAlign: "center",
	},
	selectedText: {
		color: "#ffffff",
	},
	disabledText: {
		opacity: 0.5,
	},
	diaryMark: {
		position: "absolute",
		top: 35,
		width: 5,
		height: 5,
		borderRadius: 3,
		backgroundColor: "#8ACCDB",
	},
});

export default DateCell;
