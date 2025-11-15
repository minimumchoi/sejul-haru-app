import type { PressableProps } from "react-native";
import { Pressable, StyleSheet, Text } from "react-native";

interface CustomButtonProps extends PressableProps {
	label: string;
	variant?: "filled" | "unfilled";
	size?: "large" | "small";
}

const CustomButton = ({
	label,
	variant = "filled",
	size = "large",
	...props
}: CustomButtonProps) => {
	return (
		<Pressable
			style={({ pressed }) => [
				styles.container,
				styles[variant],
				styles[size],
				pressed && styles.pressed,
			]}
			{...props}
		>
			<Text style={styles[`${variant}Text`]}>{label}</Text>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	container: {
		borderRadius: 8,
		justifyContent: "center",
		alignItems: "center",

		width: "100%",
	},
	text: {
		color: "#052224",
		fontWeight: "bold",
		fontSize: 16,
	},
	filled: {
		backgroundColor: "#00D09E",
	},
	unfilled: {
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#00D09E",
	},
	filledText: { color: "#ffffff" },
	unfilledText: { color: "#00D09E" },
	large: {
		width: "100%",
		height: 45,
	},
	small: {
		paddingHorizontal: 10,
		height: 35,
	},
	pressed: {
		opacity: 0.7,
	},
});
export default CustomButton;
