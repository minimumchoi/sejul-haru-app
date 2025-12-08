import { zodResolver } from "@hookform/resolvers/zod";
import type { RouteProp } from "@react-navigation/native";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useLayoutEffect, useMemo } from "react";
import { type FieldErrors, FormProvider, useForm } from "react-hook-form";
import { Pressable } from "react-native";
import Save from "../../../common/assets/check.svg";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import type { RootStackParamList } from "../../../navigation/RootStack";
import DiaryForm, { type DiaryFormData } from "../forms/DiaryForm";
import useCreateMyDiary from "../queries/useCreateMyDiary";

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

	const methods = useForm<DiaryFormData>({
		resolver: zodResolver(DiaryForm.schema),
		defaultValues: DiaryForm.defaultValues,
		mode: "onSubmit",
	});

	const { handleSubmit } = methods;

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

	const onSubmit = useCallback(
		(data: DiaryFormData) => {
			_createMyDiary({
				...data,
				date: formattedDate,
			});
		},
		[_createMyDiary, formattedDate],
	);

	const onError = useCallback((errors: FieldErrors<DiaryFormData>) => {
		if (errors.title?.message) {
			showToast(errors.title.message, "error");
		} else if (errors.content?.message) {
			showToast(errors.content.message, "error");
		}
	}, []);

	useLayoutEffect(() => {
		navigation.setOptions({
			headerRight: () => (
				<Pressable
					onPress={handleSubmit(onSubmit, onError)}
					disabled={isPending}
				>
					<Save width={30} height={30} />
				</Pressable>
			),
		});
	}, [navigation, isPending, handleSubmit, onSubmit, onError]);

	return (
		<FormProvider {...methods}>
			<DiaryForm isEditMode={true} />
		</FormProvider>
	);
};

export default CreateDiaryScreen;
