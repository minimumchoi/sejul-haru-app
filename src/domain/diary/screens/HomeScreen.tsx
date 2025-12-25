import notifee from "@notifee/react-native";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
	type NativeScrollEvent,
	type NativeSyntheticEvent,
	Dimensions,
	FlatList,
	Pressable,
	StyleSheet,
	Text,
	View,
} from "react-native";
import Icon from "../../../common/components/Icon";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import Calendar from "../components/Calendar";
import DiaryPreview from "../components/DiaryPreview";
import SetMonthYearModal from "../components/SetMonthYearModal";
import { useCalendar } from "../hooks/useCalendar";
import useGetMyDiaries from "../queries/useGetMyDiaries";
import { calendarStore } from "../stores/calendarStore";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const HomeScreen = () => {
	const navigation = useAppNavigation();
	const flatListRef = useRef<FlatList>(null);
	const [isMonthYearModalOpen, setIsMonthYearModalOpen] = useState(false);

	const { data } = useGetMyDiaries();
	const { datesWithDiary, selectedDateDiary } = useCalendar(data);

	const {
		setMonthNext,
		setMonthPrev,
		selectedDate,
		currentMonth,
		currentYear,
	} = calendarStore();

	useEffect(() => {
		const requestNotificationPermission = async () => {
			await notifee.requestPermission();
		};

		requestNotificationPermission();
	});

	const getPrev = useCallback(
		(year: number, month: number) =>
			month === 1 ? { year: year - 1, month: 12 } : { year, month: month - 1 },
		[],
	);

	const getNext = useCallback(
		(year: number, month: number) =>
			month === 12 ? { year: year + 1, month: 1 } : { year, month: month + 1 },
		[],
	);

	const pages = useMemo(() => {
		return [
			getPrev(currentYear, currentMonth),
			{ year: currentYear, month: currentMonth },
			getNext(currentYear, currentMonth),
		];
	}, [currentYear, currentMonth, getNext, getPrev]);

	const handleMomentumScrollEnd = (
		event: NativeSyntheticEvent<NativeScrollEvent>,
	) => {
		const index = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);

		if (index === 0) {
			setMonthPrev();
		} else if (index === 2) {
			setMonthNext();
		}

		requestAnimationFrame(() => {
			flatListRef.current?.scrollToIndex({ index: 1, animated: false });
		});
	};

	const handleCreateDiary = () => {
		if (!selectedDate) {
			showToast("일기를 작성할 날짜를 선택해 주세요", "info");
			return;
		}
		if (selectedDateDiary) {
			navigation.push("Diary", {
				dateStr: `${currentYear}.${currentMonth}.${selectedDate}`,
				id: selectedDateDiary.id,
				title: selectedDateDiary.title,
				content: selectedDateDiary.content,
				date: selectedDateDiary.date,
			});
			return;
		}
		navigation.push("CreateDiary", {
			dateStr: `${currentYear}.${currentMonth}.${selectedDate}`,
		});
	};

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.monthTitle}>
					{currentYear}년 {currentMonth}월
				</Text>

				<Pressable
					onPress={() => setIsMonthYearModalOpen(true)}
					style={styles.changeMonthYear}
				>
					<Icon name="arrow" size={24} />
				</Pressable>
			</View>

			<SetMonthYearModal
				currentYear={currentYear}
				isVisible={isMonthYearModalOpen}
				onClose={() => setIsMonthYearModalOpen(false)}
			/>

			<View style={styles.carouselContainer}>
				<FlatList
					ref={flatListRef}
					data={pages}
					keyExtractor={(item) => `${item.year}-${item.month}`}
					renderItem={({ item }) => (
						<View style={styles.calendarWrapper}>
							<Calendar
								year={item.year}
								month={item.month}
								{...(item.year === currentYear && item.month === currentMonth
									? { datesWithDiary }
									: {})}
							/>
						</View>
					)}
					horizontal
					pagingEnabled
					showsHorizontalScrollIndicator={false}
					onMomentumScrollEnd={handleMomentumScrollEnd}
					initialScrollIndex={1}
					getItemLayout={(_, index) => ({
						length: SCREEN_WIDTH,
						offset: SCREEN_WIDTH * index,
						index,
					})}
				/>
			</View>

			<View style={styles.previewContainer}>
				{selectedDateDiary && <DiaryPreview {...selectedDateDiary} />}
				<Pressable onPress={handleCreateDiary} style={styles.postButton}>
					<Icon name="create" size={35} color="#ffffff" />
				</Pressable>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingTop: 10,
		backgroundColor: "#fff",
	},
	header: {
		flexDirection: "row",
		marginBottom: 20,
		alignItems: "center",
		gap: 6,
		paddingHorizontal: 30,
	},
	monthTitle: {
		fontSize: 22,
		fontWeight: "700",
	},
	changeMonthYear: {
		width: 30,
		height: 30,
		transform: [{ rotate: "270deg" }],
		justifyContent: "center",
		alignItems: "center",
	},

	carouselContainer: {
		height: 400,
		overflow: "hidden",
	},
	calendarWrapper: {
		width: SCREEN_WIDTH,
		paddingHorizontal: 30,
	},
	previewContainer: {
		bottom: 20,
		position: "absolute",
		width: "100%",
		height: 210,
		paddingHorizontal: 30,
	},
	postButton: {
		width: 60,
		height: 60,
		borderRadius: 50,
		position: "absolute",
		bottom: 10,
		right: 40,
		backgroundColor: "#b3b3b3ff",
		justifyContent: "center",
		alignItems: "center",
	},
});

export default HomeScreen;
