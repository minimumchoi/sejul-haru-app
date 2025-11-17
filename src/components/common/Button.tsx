import type { PressableProps } from "react-native";
import { Pressable, StyleSheet, Text } from "react-native";

interface ButtonProps extends PressableProps {
	label: string;
	variant?: "filled" | "outlined";
	size?: "large" | "small";
}

const Button = ({
	label,
	variant = "filled",
	size = "large",
	...props
}: ButtonProps) => {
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
	outlined: {
		backgroundColor: "#ffffff",
		borderWidth: 1,
		borderColor: "#00D09E",
	},
	filledText: { color: "#ffffff" },
	outlinedText: { color: "#00D09E" },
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
export default Button;
