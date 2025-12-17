import { useLayoutEffect, useMemo, useState } from "react";
import {
	ActivityIndicator,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "../../../common/components/Icon";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import DiaryPreview from "../components/DiaryPreview";
import useGetMyDiaries from "../queries/useGetMyDiaries";

const TimelineScreen = () => {
	const [currentMonth, setCurrentMonth] = useState<number>(
		new Date().getMonth() + 1,
	);
	const [currentYear, setCurrentYear] = useState<number>(
		new Date().getFullYear(),
	);
	const { data: diaries = [], error, isLoading } = useGetMyDiaries();

	const navigation = useAppNavigation();

	const currentMonthDiaries = useMemo(() => {
		return diaries.filter((item) => {
			const diaryDate = new Date(item.date);
			return (
				diaryDate.getMonth() + 1 === currentMonth &&
				diaryDate.getFullYear() === currentYear
			);
		});
	}, [currentMonth, currentYear, diaries]);

	useLayoutEffect(() => {
		const today = new Date();
		const todayYear = today.getFullYear();
		const todayMonth = today.getMonth() + 1;

		const changeMonth = (diff: number) => {
			const nextMonth = currentMonth + diff;
			if (nextMonth > 12) {
				setCurrentYear((prev) => prev + 1);
				setCurrentMonth(1);
				return;
			}
			if (nextMonth < 1) {
				setCurrentYear((prev) => prev - 1);
				setCurrentMonth(12);
				return;
			}
			if (
				diff > 0 &&
				currentYear === todayYear &&
				currentMonth === todayMonth
			) {
				return;
			}
			setCurrentMonth((prev) => prev + diff);
		};

		navigation.setOptions({
			headerTitle: () => (
				<View style={styles.headerContainer}>
					<Pressable
						onPress={() => changeMonth(-1)}
						style={[styles.navButton, styles.navLeft]}
					>
						<Icon name="filledArrow" />
					</Pressable>

					<Text style={styles.monthText}>
						{currentYear}년 {currentMonth}월
					</Text>

					<Pressable onPress={() => changeMonth(1)} style={styles.navButton}>
						<Icon name="filledArrow" />
					</Pressable>
				</View>
			),
		});
	}, [navigation, currentYear, currentMonth]);

	if (isLoading) {
		return (
			<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
				<ActivityIndicator size="large" />
			</View>
		);
	}

	if (error) {
		showToast("일기를 불러오지 못했습니다", "error");
		return null;
	}

	if (currentMonthDiaries.length === 0) {
		return (
			<View>
				<Text style={styles.emptyText}>작성한 일기가 없습니다</Text>
			</View>
		);
	}

	return (
		<SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
			<ScrollView contentContainerStyle={styles.container}>
				{currentMonthDiaries.map((item) => (
					<DiaryPreview key={item.date} {...item} />
				))}
			</ScrollView>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	container: {
		rowGap: 20,
		paddingHorizontal: 25,
		paddingTop: 20,
		paddingBottom: 40,
	},
	headerContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
	},
	navButton: {
		padding: 8,
	},
	navLeft: {
		transform: [{ rotate: "180deg" }],
	},
	monthText: {
		fontSize: 20,
		fontWeight: "600",
		width: 120,
		textAlign: "center",
	},
	emptyText: {
		paddingTop: 20,
		fontSize: 16,
		color: "#999999",
		textAlign: "center",
	},
});

export default TimelineScreen;
