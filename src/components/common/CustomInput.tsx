import type { TextInputProps } from "react-native";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface CustomInputProps extends TextInputProps {
	error?: string;
	label: string;
	isFocused?: boolean;
}

const CustomInput = ({
	error,
	label,
	isFocused = false,
	onFocus,
	onBlur,
	...props
}: CustomInputProps) => {
	return (
		<View style={styles.container}>
			<Text style={styles.text}>{label}</Text>
			<TextInput
				style={[
					styles.input,
					Boolean(error) && !isFocused && styles.inputError,
					isFocused && styles.inputFocused,
				]}
				onFocus={onFocus}
				onBlur={onBlur}
				{...props}
			/>
			{Boolean(error) && !isFocused && (
				<Text style={styles.error}>{error}</Text>
			)}
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		gap: 8,
	},
	text: {
		fontSize: 16,
		color: "#2F3036",
	},
	input: {
		borderWidth: 1,
		borderColor: "#cececeff",
		justifyContent: "center",
		height: 48,
		paddingHorizontal: 10,
		fontSize: 16,
		color: "#2F3036",
		borderRadius: 12,
	},
	inputFocused: {
		borderColor: "#00D09E",
		borderWidth: 2,
	},
	inputError: {
		borderColor: "#ff2c2c",
		borderWidth: 2,
	},
	error: {
		color: "#ff2c2c",
		fontSize: 12,
	},
});

export default CustomInput;
