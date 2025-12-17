import { Pressable, StyleSheet, Text, View } from "react-native";
import Icon, { type IconName } from "../../../common/components/Icon";

type SettingItemProps = {
	icon?: IconName;
	children: React.ReactNode;
	subtitle?: string;
	iconColor?: string;
	onPress?: () => void;
};

const SettingItem = ({
	icon,
	children,
	subtitle,
	iconColor,
	onPress,
}: SettingItemProps) => {
	return (
		<Pressable style={styles.container} onPress={onPress}>
			{icon && (
				<View style={styles.iconContainer}>
					<Icon name={icon} size={28} color={iconColor} />
				</View>
			)}
			<View style={[styles.textContainer]}>
				<View style={styles.title}>{children}</View>
				{subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
			</View>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	container: {
		width: "100%",
		flexDirection: "row",
		alignItems: "center",
		gap: 20,
		paddingHorizontal: 15,
		borderBottomWidth: 0.2,
		borderBottomColor: "#d1d1d1ff",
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
		gap: 5,
		justifyContent: "center",
		paddingVertical: 27,
	},
	title: {
		gap: 10,
		flexDirection: "row",
		alignItems: "center",
	},
	subtitle: { fontSize: 14, color: "#605F5F" },
});
export default SettingItem;
