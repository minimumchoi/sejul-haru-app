import { zodResolver } from "@hookform/resolvers/zod";
import type { RouteProp } from "@react-navigation/native";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useLayoutEffect, useState } from "react";
import { type FieldErrors, FormProvider, useForm } from "react-hook-form";
import { Alert, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from "../../../common/components/Icon";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import type { RootStackParamList } from "../../../navigation/RootStack";
import DiaryForm, { type DiaryFormData } from "../forms/DiaryForm";
import useDeleteMyDiary from "../queries/useDeleteMyDiary";
import useUpdateMyDiary from "../queries/useUpdateMyDiary";

type DiaryDetailScreenRouteProp = RouteProp<RootStackParamList, "Diary">;

const DiaryDetailScreen = ({
	route,
}: {
	route: DiaryDetailScreenRouteProp;
}) => {
	const { id, title, content, date } = route.params;
	const [isEditMode, setIsEditMode] = useState(false);

	const methods = useForm<DiaryFormData>({
		resolver: zodResolver(DiaryForm.schema),
		defaultValues: {
			title: title,
			content: content,
		},
		mode: "onSubmit",
	});

	const { handleSubmit } = methods;
	const navigation = useAppNavigation();

	const queryClient = useQueryClient();

	const { mutate: _updateMyDiary, isPending: isUpdatePending } =
		useUpdateMyDiary({
			onSuccess: () => {
				showToast("일기가 수정되었습니다 📝", "success");
				queryClient.invalidateQueries({ queryKey: ["myDiaries"] });
				setIsEditMode(false);
			},
			onError: () => {
				showToast("일기 저장에 실패하였습니다.", "error");
			},
		});

	const onSubmit = useCallback(
		(data: DiaryFormData) => {
			_updateMyDiary({
				data: { ...data, date },
				id,
			});
		},
		[_updateMyDiary, date, id],
	);

	const onError = useCallback((errors: FieldErrors<DiaryFormData>) => {
		if (errors.title?.message) {
			showToast(errors.title.message, "error");
		} else if (errors.content?.message) {
			showToast(errors.content.message, "error");
		}
	}, []);

	const { mutate: _deleteMyDiary, isPending: isDeletePending } =
		useDeleteMyDiary({
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: ["myDiaries"] });
				navigation.goBack();
			},
			onError: () => {
				showToast("일기 삭제에 실패하였습니다.", "error");
			},
		});

	const handleDelete = useCallback(() => {
		Alert.alert(
			"일기 삭제",
			"일기를 삭제하면 복구 할 수 없습니다",
			[
				{ text: "취소", style: "cancel" },
				{
					text: "삭제",
					onPress: () => {
						_deleteMyDiary(id);
					},
					style: "destructive",
				},
			],
			{
				cancelable: true,
			},
		);
	}, [_deleteMyDiary, id]);

	const handleChangeEditMode = () => {
		setIsEditMode(true);
	};

	useLayoutEffect(() => {
		navigation.setOptions({
			headerRight: () => (
				<>
					{isEditMode ? (
						<Pressable
							onPress={handleSubmit(onSubmit, onError)}
							disabled={isUpdatePending}
							style={styles.headerButton}
						>
							<Icon size={25} name="check" />
						</Pressable>
					) : (
						<Pressable
							onPress={handleDelete}
							disabled={isDeletePending}
							style={styles.headerButton}
						>
							<Icon name="delete" size={37} />
						</Pressable>
					)}
				</>
			),
		});
	}, [
		handleSubmit,
		isEditMode,
		navigation,
		onError,
		onSubmit,
		handleDelete,
		isDeletePending,
		isUpdatePending,
	]);

	return (
		<SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
			<FormProvider {...methods}>
				<DiaryForm
					isEditMode={isEditMode}
					onEnterEditMode={handleChangeEditMode}
				/>
			</FormProvider>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	headerButton: {
		width: 35,
		height: 35,
		justifyContent: "center",
		alignItems: "center",
	},
});

export default DiaryDetailScreen;
