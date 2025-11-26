import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface DateCellProps {
	date: number | null;
	isToday: boolean;
	isSelected: boolean;
	onPress: () => void;
	disabled: boolean;
	hasDiary: boolean;
}

const DateCell = ({
	date,
	isToday,
	isSelected,
	onPress,
	disabled,
	hasDiary,
}: DateCellProps) => {
	return (
		<TouchableOpacity
			style={styles.cellContainer}
			onPress={onPress}
			disabled={disabled}
		>
			{date && (
				<View
					style={[
						styles.dateCircle,
						isToday && styles.todayBorder,
						isSelected && styles.selectedBackground,
					]}
				>
					<Text style={[styles.dateText, isSelected && styles.selectedText]}>
						{date || ""}
					</Text>
					{hasDiary && <View style={styles.diaryMark} />}
				</View>
			)}
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	cellContainer: {
		width: 43,
		height: 64,
		margin: 2,
	},
	dateCircle: {
		width: 43,
		height: 43,
		borderRadius: 50,
		justifyContent: "center",
		alignItems: "center",
		borderWidth: 1,
		borderColor: "transparent",
	},
	todayBorder: {
		borderWidth: 2,
		borderColor: "#00D09E",
	},
	selectedBackground: {
		backgroundColor: "#00D09E",
	},
	dateText: {
		fontSize: 16,
		textAlign: "center",
	},
	selectedText: {
		color: "#ffffff",
	},
	diaryMark: {
		position: "absolute",
		top: 35,
		width: 6,
		height: 6,
		borderRadius: 3,
		backgroundColor: "#00D09E",
	},
});

export default DateCell;
