import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import { type DeleteDiaryResponse, deleteMyDiary } from "../diary.apis";

const useDeleteMyDiary = (
	options?: MutationHookOptions<DeleteDiaryResponse, Error, number>,
) => {
	return useMutation({
		...options,
		mutationFn: deleteMyDiary,
	});
};

export default useDeleteMyDiary;
