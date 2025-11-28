import type { RouteProp } from "@react-navigation/native";
import { useQueryClient } from "@tanstack/react-query";
import { useLayoutEffect, useMemo, useState } from "react";
import { Pressable, Text } from "react-native";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import type { RootStackParamList } from "../../../navigation/RootStack";
import DiaryForm from "../forms/DiaryForm";
import useCreateMyDiary from "../queries/useCreateMyDiary";
import type { createDiaryRequest } from "../diary.apis";

type CreateDiaryScreenRouteProp = RouteProp<RootStackParamList, "CreateDiary">;

const CreateDiaryScreen = ({
	route,
}: {
	route: CreateDiaryScreenRouteProp;
}) => {
	const formattedDate = useMemo(() => {
		const dateStr = route.params.dateStr;
		const timestamp = new Date(dateStr.replace(/\./g, "-")).getTime();

		return timestamp;
	}, [route.params.dateStr]);

	const [diary, setDiary] = useState<createDiaryRequest>({
		title: "",
		content: "",
		date: formattedDate,
	});

	const navigation = useAppNavigation();

	const queryClient = useQueryClient();

	const { mutate: _createMyDiary, isPending } = useCreateMyDiary({
		onSuccess: () => {
			showToast("일기가 저장되었습니다 📝", "success");

			navigation.goBack();
			queryClient.invalidateQueries({ queryKey: ["myDiaries"] });
		},
		onError: () => {
			showToast("일기 저장에 실패하였습니다.", "error");
		},
	});

	const handleTitleChange = (title: string) => {
		setDiary((prev) => ({ ...prev, title }));
	};

	const handleContentChange = (content: string) => {
		setDiary((prev) => ({ ...prev, content }));
	};

	useLayoutEffect(() => {
		const handleSubmit = () => {
			if (!diary.title || !diary.content.trim() || !diary.date) return;

			_createMyDiary(diary);
		};

		navigation.setOptions({
			headerRight: () => (
				<Pressable onPress={handleSubmit} disabled={isPending}>
					<Text>저장</Text>
				</Pressable>
			),
		});
	}, [navigation, diary, _createMyDiary, isPending]);

	return (
		<DiaryForm
			title={diary.title}
			content={diary.content}
			onTitleChange={handleTitleChange}
			onContentChange={handleContentChange}
		/>
	);
};

export default CreateDiaryScreen;
