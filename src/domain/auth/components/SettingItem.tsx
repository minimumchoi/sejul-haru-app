import { Pressable, StyleSheet, Text, View } from "react-native";
import Icon, { type IconName } from "../../../common/components/Icon";

type SettingItemProps = {
	icon: IconName;
	title: string;
	subtitle?: string;
	iconColor?: string;
	textColor?: string;
	onClick?: () => void;
};

const SettingItem = ({
	icon,
	title,
	subtitle,
	iconColor,
	textColor,
	onClick,
}: SettingItemProps) => {
	return (
		<Pressable style={styles.container} onPress={onClick}>
			<View style={styles.iconContainer}>
				<Icon name={icon} size={28} color={iconColor} />
			</View>
			<View style={[styles.textContainer]}>
				<Text style={[styles.title, textColor && { color: textColor }]}>
					{title}
				</Text>
				{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
			</View>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	container: {
		width: "100%",
		height: 80,
		flexDirection: "row",
		alignItems: "center",
		gap: 20,
		padding: 12,
	},
	iconContainer: {
		width: 44,
		height: 44,
		borderRadius: 10,
		backgroundColor: "#F9F9F9",
		justifyContent: "center",
		alignItems: "center",
	},
	textContainer: {
		gap: 3,
	},

	title: { fontSize: 17, fontWeight: "500" },
	subtitle: { fontSize: 15, color: "#605F5F" },
});
export default SettingItem;
